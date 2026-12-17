import { execFileSync } from 'node:child_process';
import { mkdtempSync, readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';

const root = resolve(import.meta.dirname, '..');
const blog = join(root, 'src/content/blog');
const temp = mkdtempSync(join(tmpdir(), 'og-'));
const font = pathToFileURL(join(root, 'node_modules/@fontsource/alfa-slab-one/files/alfa-slab-one-latin-400-normal.woff2'));
const logo = readFileSync(join(root, 'src/layouts/Logo.astro'), 'utf8');
const escape = (text) => text.replace(/&/g, '&amp;').replace(/</g, '&lt;');

const page = (title) => `<!doctype html><meta charset="utf-8"><style>
@font-face { font-family: Slab; src: url('${font}'); }
* { box-sizing: border-box; margin: 0; }
body { --bg: #111; width: 1200px; height: 630px; padding: 70px 80px; background: #111; color: #fff; font-family: Slab;
  display: flex; flex-direction: column; justify-content: space-between; }
.brand { display: flex; align-items: center; gap: 24px; font-size: 40px; }
.logo { width: 84px; height: 84px; }
h1 { font-size: ${title ? 92 : 150}px; font-weight: 400; line-height: 1.08; text-wrap: balance; }
</style><div class="brand">${logo}${title ? 'Prompt Fiction' : ''}</div><h1>${escape(title ?? 'Prompt Fiction')}</h1>`;

const render = (name, title) => {
  const html = join(temp, `${name}.html`);
  writeFileSync(html, page(title));
  execFileSync('google-chrome', ['--headless=new', '--hide-scrollbars', '--allow-file-access-from-files', `--user-data-dir=${join(temp, 'chrome')}`,
    '--window-size=1200,630', '--virtual-time-budget=2000', `--screenshot=${join(root, 'public/og', `${name}.png`)}`, pathToFileURL(html).href], { stdio: 'ignore' });
  console.log(`public/og/${name}.png`);
};

render('default');
for (const file of readdirSync(blog).filter((name) => name.endsWith('.md'))) {
  const title = readFileSync(join(blog, file), 'utf8').match(/^title: "(.*)"$/m)?.[1];
  if (!title) throw new Error(`Title not found in "${file}".`);
  render(file.replace(/\.md$/, ''), title);
}
rmSync(temp, { recursive: true, force: true });
