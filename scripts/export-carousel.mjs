import { chromium } from 'playwright';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { execSync } from 'node:child_process';
import fs from 'node:fs';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const root = path.resolve(__dirname, '..');

function arg(name, fallback = undefined) {
  const i = process.argv.indexOf(name);
  if (i === -1 || i + 1 >= process.argv.length) return fallback;
  return process.argv[i + 1];
}

const input = arg('--input', 'templates/carousel-template.html');
const name = arg('--name', 'carousel');
const hdWidth = Number(arg('--hd-width', '2160'));
const hdHeight = Number(arg('--hd-height', '2700'));
const igWidth = Number(arg('--ig-width', '1080'));
const igHeight = Number(arg('--ig-height', '1350'));

const inputAbs = path.resolve(root, input);
if (!fs.existsSync(inputAbs)) {
  console.error(`Input HTML non trovato: ${inputAbs}`);
  process.exit(1);
}

const outHd = path.join(root, 'output', 'hd');
const outIg = path.join(root, 'output', 'ig1080');
fs.mkdirSync(outHd, { recursive: true });
fs.mkdirSync(outIg, { recursive: true });

const htmlUrl = 'file://' + inputAbs;

const browser = await chromium.launch({ headless: true });
const context = await browser.newContext({
  viewport: { width: 420, height: 525 },
  deviceScaleFactor: hdWidth / 420,
});
const page = await context.newPage();
await page.goto(htmlUrl, { waitUntil: 'networkidle' });
await page.waitForTimeout(350);

const total = await page.locator('.slide').count();
const viewport = page.locator('#viewport');

for (let i = 0; i < total; i++) {
  await page.evaluate((idx) => {
    if (typeof window.goTo === 'function') window.goTo(idx);
  }, i);
  await page.waitForTimeout(220);

  const hdPath = path.join(outHd, `${name}-slide-${String(i + 1).padStart(2, '0')}-${hdWidth}x${hdHeight}.png`);
  await viewport.screenshot({ path: hdPath });

  const igPath = path.join(outIg, `${name}-slide-${String(i + 1).padStart(2, '0')}-${igWidth}x${igHeight}.png`);
  execSync(`sips -z ${igHeight} ${igWidth} "${hdPath}" --out "${igPath}" >/dev/null`);
}

await browser.close();

console.log(`Export completato: ${total} slide`);
console.log(`HD -> ${outHd}`);
console.log(`IG -> ${outIg}`);
