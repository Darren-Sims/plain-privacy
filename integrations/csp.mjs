// @ts-check
/**
 * Content Security Policy, built after Astro writes the pages.
 *
 * 1. Finds every inline <script> in the built HTML and hashes it (SHA-256).
 * 2. Writes one policy into dist/_headers (for Cloudflare Pages) and into the
 *    <meta http-equiv="Content-Security-Policy"> tag on every page (for local
 *    preview and as a second layer).
 * 3. Stops the build if a page has an inline style, a style attribute, or
 *    loads anything from another domain, as these would break the policy or
 *    the site's privacy promise.
 */
import { createHash } from 'node:crypto';
import { readdir, readFile, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const META_PLACEHOLDER = '__CSP_META__';
const HEADER_PLACEHOLDER = '__CSP_HEADER__';

/** @param {string} dir */
async function htmlFiles(dir) {
  /** @type {string[]} */
  const files = [];
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const path = join(dir, entry.name);
    if (entry.isDirectory()) files.push(...(await htmlFiles(path)));
    else if (entry.name.endsWith('.html')) files.push(path);
  }
  return files;
}

/** @param {string[]} scriptHashes @param {boolean} forHeader */
function buildPolicy(scriptHashes, forHeader) {
  const directives = [
    "default-src 'self'",
    `script-src 'self'${scriptHashes.map((h) => ` '${h}'`).join('')}`,
    "style-src 'self'",
    "img-src 'self'",
    "font-src 'self'",
    "connect-src 'self'",
    "object-src 'none'",
    "base-uri 'self'",
    "form-action 'self'",
    "manifest-src 'self'",
    "worker-src 'self'",
  ];
  // These two only work in a header, not in a <meta> tag.
  if (forHeader) directives.push("frame-ancestors 'none'", 'upgrade-insecure-requests');
  return directives.join('; ');
}

/** @returns {import('astro').AstroIntegration} */
export default function csp() {
  return {
    name: 'plain-privacy-csp',
    hooks: {
      'astro:build:done': async ({ dir, logger }) => {
        const outDir = fileURLToPath(dir);
        const files = await htmlFiles(outDir);
        const pages = await Promise.all(files.map(async (file) => ({ file, html: await readFile(file, 'utf8') })));
        const problems = [];
        const hashes = new Set();

        for (const { file, html } of pages) {
          const name = file.slice(outDir.length);
          for (const match of html.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/gi)) {
            const [, attributes, body] = match;
            if (/\bsrc\s*=/.test(attributes)) continue;
            hashes.add(`sha256-${createHash('sha256').update(body, 'utf8').digest('base64')}`);
          }
          if (/<style\b/i.test(html)) problems.push(`${name}: inline <style> element`);
          if (/\sstyle\s*=\s*["']/i.test(html)) problems.push(`${name}: style="..." attribute`);
          if (/\son[a-z]+\s*=\s*["']/i.test(html)) problems.push(`${name}: inline event handler (onclick and similar)`);
          for (const m of html.matchAll(/<(script|link|img|iframe|source|video|audio|embed|object)\b[^>]*\s(?:src|href|data)\s*=\s*["']((?:https?:)?\/\/[^"']+)["'][^>]*>/gi)) {
            const tag = m[0];
            if (/<link\b/i.test(tag) && /rel\s*=\s*["']canonical["']/i.test(tag)) continue;
            problems.push(`${name}: loads from another address: ${m[2]}`);
          }
          if (!html.includes(META_PLACEHOLDER)) problems.push(`${name}: missing the CSP meta tag`);
        }

        if (problems.length) {
          throw new Error(`Content Security Policy check failed:\n  ${problems.join('\n  ')}`);
        }

        const sorted = [...hashes].sort();
        const metaPolicy = buildPolicy(sorted, false);
        const headerPolicy = buildPolicy(sorted, true);

        await Promise.all(pages.map(({ file, html }) => writeFile(file, html.replaceAll(META_PLACEHOLDER, metaPolicy))));

        const headersPath = join(outDir, '_headers');
        const headers = await readFile(headersPath, 'utf8');
        if (!headers.includes(HEADER_PLACEHOLDER)) throw new Error('dist/_headers has no __CSP_HEADER__ placeholder');
        await writeFile(headersPath, headers.replaceAll(HEADER_PLACEHOLDER, headerPolicy));

        logger.info(`CSP written to ${pages.length} pages and _headers, with ${sorted.length} script hash(es).`);
      },
    },
  };
}
