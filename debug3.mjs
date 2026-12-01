import { chromium } from 'playwright';
const browser = await chromium.launch({ args: ['--no-sandbox'] });
const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
await page.goto('http://localhost:4173/#/shop', { waitUntil: 'networkidle' });
await page.waitForTimeout(600);
await page.getByRole('button', { name: /^add to bag/i }).first().click();
await page.waitForTimeout(900);
const data = await page.evaluate(() => {
  const aside = document.querySelector('aside');
  const path = [];
  let el = aside;
  while (el) { path.push(el.tagName + ' aria-hidden=' + el.getAttribute('aria-hidden') + ' inert=' + el.hasAttribute('inert') + ' display=' + getComputedStyle(el).display + ' opacity=' + getComputedStyle(el).opacity); el = el.parentElement; }
  const inc = [...document.querySelectorAll('aside button')].find(b => (b.getAttribute('aria-label')||'').startsWith('Increase'));
  const r = inc?.getBoundingClientRect();
  return { path, rect: r, label: inc?.getAttribute('aria-label'), outer: aside?.parentElement?.className };
});
console.log(JSON.stringify(data, null, 1));
console.log('role buttons count:', await page.locator('button').count());
await browser.close();
