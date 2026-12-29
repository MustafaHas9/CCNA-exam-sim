// Browser smoke test with Playwright (a global install is fine). Screenshots go to the folder given as the first argument.
const path = require('path');
const fs = require('fs');
const assert = require('assert');
const { pathToFileURL } = require('url');
const pw = require('playwright');
const url = pathToFileURL(path.join(__dirname, '..', 'dist', 'ccna-practice-exams.html')).href;
const shots = process.argv[2];

async function run(name, type, options) {
  const browser = await type.launch(options);
  const page = await browser.newPage({ viewport: { width: 1295, height: 727 } });
  const problems = [];
  page.on('pageerror', (e) => problems.push(e.message));
  page.on('console', (m) => { if (m.type() === 'error') problems.push(m.text()); });
  page.on('request', (r) => { if (!/^(file|blob|data):/.test(r.url())) problems.push('network request ' + r.url()); });
  const shot = async (file) => { if (shots && name === 'chromium') await page.screenshot({ path: path.join(shots, file + '.png') }); };
  const click = (text) => page.getByRole('button', { name: text, exact: true }).click();
  const strip = () => page.locator('.strip').innerText();

  await page.goto(url);
  await shot('01-start');
  await click('Start');
  await shot('02-question');
  assert.match(await strip(), /Question 1 of 10/);
  for (let i = 0; i < 10; i++) {
    assert.ok(!(await page.locator('.pane').innerText()).includes('`'), 'raw backtick on screen');
    if (i < 9) await click('Next');
  }
  for (let i = 0; i < 9; i++) await click('Previous');
  await page.keyboard.press('a');
  await click('Show Answer');
  await page.locator('.verdict').waitFor();
  assert.ok(await page.locator('.opt.answer').count() >= 1);
  await shot('03-answer');
  const picked = await page.locator('.opt input:checked').count();
  await page.locator('.opt input').nth(1).click({ force: true });
  assert.strictEqual(await page.locator('.opt input:checked').count(), picked, 'a locked answer changed');
  await click('Notes');
  await page.locator('dialog textarea').fill('smoke note');
  await click('Save');
  await page.locator('#mark').check();
  await click('Next');
  await click('Previous');
  assert.match(await strip(), /Question 1 of 10/);
  await page.reload();
  await click('Resume');
  assert.strictEqual(await page.locator('#mark').isChecked(), true);
  await click('Question Review');
  await shot('04-review');
  for (let i = 0; i < 10; i++) {
    await page.locator('.grid button').nth(i).click();
    if (await page.locator('svg.exhibit').count()) await shot('05-exhibit');
    await click('Question Review');
  }
  await click('End and Grade');
  await page.locator('dialog').getByRole('button', { name: 'End and Grade' }).click();
  assert.match(await page.locator('.pane').innerText(), /Study results/);
  await shot('06-results');
  await page.locator('td .link').first().click();
  await page.locator('.verdict').waitFor();
  await click('Back to results');
  await click('Results');
  await click('Performance');
  await shot('07-performance');

  await click('File');
  await click('New session');
  await page.getByLabel('Exam: forward only, graded at the end').check();
  await page.getByLabel('Countdown, 72 seconds per question').check();
  await click('Start');
  assert.match(await strip(), /Time left/);
  assert.doesNotMatch(await strip(), /% correct/);
  assert.strictEqual(await page.locator('#tb-show').isDisabled(), true);
  await click('Next');
  await click('Continue');
  assert.strictEqual(await page.locator('#tb-prev').isDisabled(), true);
  await shot('08-exam');
  await click('View');
  await click('Light or dark');
  await shot('09-dark');
  await page.setViewportSize({ width: 390, height: 780 });
  await shot('10-phone');
  const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
  assert.ok(overflow <= 0, 'page scrolls sideways on a phone by ' + overflow);

  await browser.close();
  assert.deepStrictEqual(problems, []);
  console.log(name + ' passed');
}

(async () => {
  if (shots) fs.mkdirSync(shots, { recursive: true });
  await run('chromium', pw.chromium);
  await run('firefox', pw.firefox);
  await run('edge', pw.chromium, { channel: 'msedge' });
})().catch((e) => { console.error(e); process.exit(1); });
