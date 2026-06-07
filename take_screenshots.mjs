import puppeteer from 'puppeteer';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const BASE_URL  = 'http://localhost:5173';
const sleep = ms => new Promise(r => setTimeout(r, ms));

(async () => {
  const browser = await puppeteer.launch({
    headless: true,
    args: ['--no-sandbox', '--disable-setuid-sandbox', '--disable-gpu'],
  });

  const page = await browser.newPage();
  await page.setViewport({ width: 1280, height: 900 });

  // ── Match Detail Page — navigate directly to match m1 ────
  console.log('📸 Retaking Match Detail screenshot...');
  await page.goto(`${BASE_URL}/match/m1`, { waitUntil: 'networkidle2', timeout: 30000 });
  await sleep(4000); // wait for all animations and data to load

  await page.screenshot({
    path: path.join(__dirname, 'report_img_matchdetail.png'),
    fullPage: true,
  });
  console.log('✅ report_img_matchdetail.png saved');

  await browser.close();
  console.log('🎉 Done!');
})();
