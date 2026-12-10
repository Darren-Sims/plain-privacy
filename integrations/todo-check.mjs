// @ts-check
/**
 * Stops a build that still has visible TODO notes on any page.
 *
 * Off by default, so preview builds can show unfinished pages. Turn it on for
 * the production build only, by setting FAIL_ON_TODO=1 as a Production
 * variable in Cloudflare Pages (not Preview), once the content is ready.
 */
import { readdir, readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

/** @param {string} dir @returns {Promise<string[]>} */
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

/** @returns {import('astro').AstroIntegration} */
export default function todoCheck() {
  return {
    name: 'plain-privacy-todo-check',
    hooks: {
      'astro:build:done': async ({ dir, logger }) => {
        const outDir = fileURLToPath(dir);
        const found = [];
        for (const file of await htmlFiles(outDir)) {
          const html = await readFile(file, 'utf8');
          const count = (html.match(/class="[^"]*\btodo_component\b/g) ?? []).length;
          if (count) found.push(`${file.slice(outDir.length)}: ${count}`);
        }
        if (!found.length) return;
        const message = `Unfinished TODO notes on ${found.length} page(s):\n  ${found.join('\n  ')}`;
        if (process.env.FAIL_ON_TODO) throw new Error(`${message}\nFinish them, or unset FAIL_ON_TODO.`);
        logger.warn(`${message}\n(Not stopping the build. Set FAIL_ON_TODO=1 to make this an error.)`);
      },
    },
  };
}
