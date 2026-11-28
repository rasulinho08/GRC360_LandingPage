const { chromium } = require('playwright');
const fixtures = require('./fixtures2.js');
const base = 'http://localhost:3100';
const b64 = (o) => Buffer.from(JSON.stringify(o)).toString('base64url');
const jwt = `${b64({ alg: 'none' })}.${b64({ sub: 'u1', tenant_id: 't1', tid: 't1', exp: 9999999999 })}.x`;
const pages = JSON.parse(process.env.PAGES);
(async () => {
  const browser = await chromium.launch();
  for (const theme of ['light', 'dark']) {
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 860 }, deviceScaleFactor: 2 });
  await ctx.addCookies([{ name: 'grc_refresh_present', value: '1', url: base }]);
  await ctx.addInitScript((theme) => {
    localStorage.setItem('grc_user', JSON.stringify({ userId: 'u1', email: 'aysel@example.com', fullName: 'Aysel Mammadova', tenantId: 't1', roles: ['ADMIN'], permissions: [], modules: [] }));
    localStorage.setItem('tenant_id', 't1'); localStorage.setItem('grc360.tour.seen.u1', '1'); localStorage.setItem('grc-theme', theme);
  }, theme);
  await ctx.route('**/api/v1/**', async (route) => {
    const p = new URL(route.request().url()).pathname.replace('/api/v1', '');
    if (p === '/auth/refresh') return route.fulfill({ json: { accessToken: jwt, expiresIn: 3600 } });
    if (p === '/auth/me/permissions') return route.fulfill({ json: { roles: ['ADMIN'], permissions: [], modules: [], orgUserId: 'o1' } });
    if (p === '/onboarding') return route.fulfill({ json: { required: false } });
    if (fixtures[p]) return route.fulfill({ json: fixtures[p] });
    if (/unread-count/.test(p)) return route.fulfill({ json: { count: 2 } });
    if (/count/.test(p)) return route.fulfill({ json: { count: 1 } });
    return route.fulfill({ json: { content: [], totalElements: 0, totalPages: 0, number: 0, size: 10, items: [] } });
  });
  const page = await ctx.newPage();
  for (const [path, name] of pages) {
    await page.goto(base + path, { waitUntil: 'networkidle' }); await page.waitForTimeout(1500);
    await page.screenshot({ path: `${process.env.OUT}/${name}-${theme}.png` });
    console.log(name, theme);
  }
  await ctx.close(); }
  await browser.close();
})();
