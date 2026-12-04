#!/usr/bin/env node
// Scaffolds a new project: copies _TEMPLATE.js to src/content/projects/<slug>.js
// and creates public/projects/<slug>/ for screenshots.
//
//   npm run new-project
//   npm run new-project -- my-cool-app "My Cool App"

import { readFile, writeFile, mkdir, access } from 'node:fs/promises';
import { createInterface } from 'node:readline/promises';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const dir = path.join(root, 'src/content/projects');

const toSlug = (s) => s.toLowerCase().trim().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

let [, , slugArg, titleArg] = process.argv;
if (!slugArg || !titleArg) {
  const rl = createInterface({ input: process.stdin, output: process.stdout });
  titleArg ||= await rl.question('Project title: ');
  slugArg ||= (await rl.question(`URL slug [${toSlug(titleArg)}]: `)) || toSlug(titleArg);
  rl.close();
}
const slug = toSlug(slugArg);
const title = titleArg.trim();
if (!slug || !title) {
  console.error('A title and slug are required.');
  process.exit(1);
}

const file = path.join(dir, `${slug}.js`);
try {
  await access(file);
  console.error(`✖ ${path.relative(root, file)} already exists.`);
  process.exit(1);
} catch { /* doesn't exist yet: good */ }

const template = await readFile(path.join(dir, '_TEMPLATE.js'), 'utf8');
const body = template
  .replace(/^\/\/[^\n]*\n(\/\/[^\n]*\n)*\n?/, '') // drop the header comment
  .replaceAll('__SLUG__', slug)
  .replaceAll('__TITLE__', title.replace(/'/g, "\\'"));

await writeFile(file, body);
await mkdir(path.join(root, 'public/projects', slug), { recursive: true });

console.log(`✔ Created ${path.relative(root, file)}`);
console.log(`✔ Created public/projects/${slug}/  (drop screenshots here)`);
console.log(`\nNext: fill in the fields, then preview at  http://localhost:5173/#/projects/${slug}`);
