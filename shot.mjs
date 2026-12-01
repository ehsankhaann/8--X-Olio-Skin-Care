import { chromium } from 'playwright';

const browser = await chromium.launch({ args: ['--no-sandbox'] });
const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
const base = 'http://localhost:4173/';
const shots = [
  ['home-top', '#/', 0],
  ['home-featured', '#/', 900],
  ['home-story', '#/', 1750],
  ['home-ingredients', '#/', 2700],
  ['home-quote', '#/', 3600],
  ['home-testimonials', '#/', 4300],
  ['home-end', '#/', 5200],
  ['shop-top', '#/shop', 0],
  ['shop-grid', '#/shop', 800],
  ['product-top', '#/product/the-radiance-elixir', 0],
  ['product-info', '#/product/the-radiance-elixir', 700],
  ['story-top', '#/our-story', 0],
  ['ingredients-top', '#/ingredients', 0],
  ['journal-top', '#/journal', 0],
  ['contact-top', '#/contact', 0],
];
await page.goto(base, { waitUntil: 'networkidle' });
await page.waitForTimeout(1200);
for (const [name, hash, scroll] of shots) {
  await page.goto(base + hash, { waitUntil: 'domcontentloaded' });
  await page.waitForTimeout(900);
  await page.evaluate((y) => window.scrollTo(0, y), scroll);
  await page.waitForTimeout(900);
  await page.screenshot({ path: `/tmp/${name}.jpg`, type: 'jpeg', quality: 72 });
}
const mobile = await browser.newPage({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true, deviceScaleFactor: 1 });
for (const [name, hash, scroll] of [['m-home', '#/', 0], ['m-home-2', '#/', 800], ['m-shop', '#/shop', 0], ['m-product', '#/product/the-radiance-elixir', 0], ['m-story', '#/our-story', 0], ['m-contact', '#/contact', 0]]) {
  await mobile.goto(base + hash, { waitUntil: 'domcontentloaded' });
  await mobile.waitForTimeout(900);
  await mobile.evaluate((y) => window.scrollTo(0, y), scroll);
  await mobile.waitForTimeout(700);
  await mobile.screenshot({ path: `/tmp/${name}.jpg`, type: 'jpeg', quality: 72 });
}
await browser.close();
console.log('done');
