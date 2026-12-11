// Uploads every file in dist/ to the bunny.net storage zone "plain-privacy".
import { readdir, readFile } from "node:fs/promises";
import { join, relative, sep, extname } from "node:path";

const ZONE = "plain-privacy";
const ENDPOINT = "https://uk.storage.bunnycdn.com";
const DIST = "dist";
const PASSWORD = process.env.BUNNY_STORAGE_PASSWORD;

if (!PASSWORD) {
  console.error("BUNNY_STORAGE_PASSWORD is not set.");
  process.exit(1);
}

const TYPES = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".json": "application/json",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".ico": "image/x-icon",
  ".woff2": "font/woff2",
  ".xml": "application/xml",
  ".txt": "text/plain; charset=utf-8",
  ".webmanifest": "application/manifest+json",
};

async function listFiles(dir) {
  const entries = await readdir(dir, { withFileTypes: true });
  const files = [];
  for (const entry of entries) {
    const full = join(dir, entry.name);
    if (entry.isDirectory()) files.push(...(await listFiles(full)));
    else files.push(full);
  }
  return files;
}

// bunny ignores Cloudflare-style _headers files, so skip it.
const files = (await listFiles(DIST)).filter((f) => !f.endsWith(`${sep}_headers`));

let failed = 0;
for (const file of files) {
  const remotePath = relative(DIST, file).split(sep).map(encodeURIComponent).join("/");
  const res = await fetch(`${ENDPOINT}/${ZONE}/${remotePath}`, {
    method: "PUT",
    headers: {
      AccessKey: PASSWORD,
      "Content-Type": TYPES[extname(file)] ?? "application/octet-stream",
    },
    body: await readFile(file),
  });
  if (res.ok) {
    console.log(`uploaded ${remotePath}`);
  } else {
    failed++;
    console.error(`FAILED ${remotePath}: HTTP ${res.status}`);
  }
}

if (failed) {
  console.error(`${failed} upload(s) failed.`);
  process.exit(1);
}
console.log(`Uploaded ${files.length} files to ${ZONE}.`);
