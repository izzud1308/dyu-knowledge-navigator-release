// Visits every route in both languages at 1280 × 720, 820 × 1180 and 390 × 844 and reports untranslated keys, horizontal overflow,
// empty pages and page errors. Usage: node scripts/route-check.mjs [--url http://localhost:4173/]
import fs from 'node:fs';
import { chromium } from 'playwright-core';
const args = process.argv.slice(2);
const BASE = args.indexOf('--url') >= 0 ? args[args.indexOf('--url') + 1] : 'http://localhost:4173/';
const missingPage = Object.fromEntries(['zh', 'en'].map((ui) => [
  ui, JSON.parse(fs.readFileSync(new URL(`../src/i18n/${ui === 'zh' ? 'zh-TW' : 'en'}.json`, import.meta.url), 'utf8'))['app.notFound'],
]));
const exe = process.env.CHROME || (fs.existsSync('/usr/bin/google-chrome') ? '/usr/bin/google-chrome' : undefined);
const routes = ['#/', '#/search', '#/search?q=%E7%85%A7%E7%89%87%E5%A4%AA%E6%9A%97', '#/r/R37?p=8', '#/r/R31?p=4', '#/r/R14', '#/r/R27', '#/concept/K-HISTEQ', '#/concept/K-MOSFET', '#/course/MDC-DIP', '#/course/EE-ELEC1',
  '#/explore', '#/explore/COL-MGT/U-AIM', '#/explore/COL-INT', '#/contribute/1', '#/review', '#/me/collections/C-FINAL', '#/me/history', '#/me/submissions', '#/insights', '#/settings', '#/about', '#/nope'];
const persona = (r) => (r.includes('review') ? 'P-REV' : r.includes('insights') ? 'P-COORD' : r.includes('R14') ? 'P-LIN' : 'P-CHEN');
const b = await chromium.launch({ executablePath: exe, channel: exe ? undefined : 'chrome', headless: true });
const problems = []; let n = 0;
// Overflow is measured against the requested width: with phone emulation Chrome widens window.innerWidth to the
// content, so scrollWidth − innerWidth can never show it (found by the audit, D-76).
for (const ui of ['zh', 'en']) for (const [w, h] of [[1280, 720], [820, 1180], [390, 844]]) for (const r of routes) {
  const ctx = await b.newContext({ viewport: { width: w, height: h }, isMobile: w < 500, hasTouch: w < 500 });
  await ctx.addInitScript(([u, p]) => localStorage.setItem('dyu-nav-settings', JSON.stringify({ state: { ui: u, persona: p, lexicalOnly: true, reduceMotion: false, semanticConsent: false }, version: 1 })), [ui, persona(r)]);
  const page = await ctx.newPage(); const errs = [];
  page.on('pageerror', (e) => errs.push(e.message.slice(0, 120)));
  await page.goto(BASE + r); await page.waitForTimeout(900);
  const res = await page.evaluate((w) => {
    const txt = document.body.innerText;
    const keys = [...new Set(txt.match(/\b[a-z]+(?:\.[a-zA-Z]+){1,3}\b/g) || [])].filter((k) => !/\.(com|tw|org|io|py|pdf|md|txt|json|png|onnx)$|^(e\.g|i\.e)$|dyu\.edu|^np\.|^cv2\.|^img\.|^hsv\.|^pd\.|^df\./.test(k));
    return { keys, overflow: Math.max(document.documentElement.scrollWidth, document.body.scrollWidth) - w, len: txt.length };
  }, w);
  // The intentionally short 404 must show the correct localized message and a way home.
  const notFound = await page.getByText(missingPage[ui], { exact: true }).isVisible();
  const wrongPage = r === '#/nope'
    ? !notFound || !(await page.locator('main a[href="#/"]').isVisible())
    : notFound || res.len < 80;
  if (r === '#/about') {
    await page.keyboard.press('Tab');
    const visibleSkip = await page.evaluate(() => {
      const link = document.activeElement;
      return link?.getAttribute('href') === '#main' && link.getBoundingClientRect().width > 1 && getComputedStyle(link).clip === 'auto';
    });
    if (!visibleSkip) errs.push('First Tab did not reveal the skip link');
    await page.keyboard.press('Enter');
    if (!await page.evaluate(() => location.hash === '#/about' && document.activeElement?.id === 'main')) {
      errs.push('Skip link failed to focus main on the same route');
    }
  }
  n++;
  if (res.keys.length || res.overflow > 0 || wrongPage || errs.length) problems.push({ ui, w, r, ...res, wrongPage, errs });
  await ctx.close();
}
await b.close();
console.log(`${n} page views; ${problems.length} with problems`);
for (const p of problems) console.log(JSON.stringify(p));
if (problems.length) process.exitCode = 1;
