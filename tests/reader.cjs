// Optional local QA: node tests/reader.cjs (requires playwright-core and Chromium).
'use strict';
const assert = require('node:assert/strict');
const path = require('node:path');
const { pathToFileURL } = require('node:url');
const { chromium } = require('playwright-core');
const url = pathToFileURL(path.resolve(__dirname, '../docs/index.html')).href;

async function check(browser, width) {
  const touch = width < 760;
  const page = await browser.newPage({
    viewport: { width, height: 844 }, locale: 'zh-CN', offline: true,
    hasTouch: touch, isMobile: touch, reducedMotion: 'reduce'
  });
  const errors = [];
  page.on('pageerror', e => errors.push(e.message));
  page.on('request', r => { if (!r.url().startsWith('file:')) errors.push(r.url()); });
  page.setDefaultTimeout(3500);
  const q = s => page.locator(s);
  const click = s => touch ? q(s).tap() : q(s).click();
  const pick = n => click('[data-bit="' + n + '"]');
  const mode = n => click('[data-mode="' + n + '"]');
  const jump = async n => { await click('#jump'); await click('[data-idx="' + n + '"]'); };
  const anonymous = async () => {
    assert.equal(await q('.version, .versions, .picked, dialog[open] .stat').count(), 0);
    assert.ok(await q('#report').isHidden());
    assert.doesNotMatch(await q('body').innerText(), /试用稿|未加载技能|公开版/);
    assert.doesNotMatch(await q('#live').textContent(), /试用稿|未加载技能|公开版/);
    assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1));
  };
  const stats = async expected => {
    await click('#stats');
    const counts = await q('.stat b').allTextContents();
    assert.deepEqual(counts.map(s => parseInt(s, 10)), expected);
    await click('#close');
  };
  await page.goto(url);
  await click('#prefs'); await click('#original'); await click('#ready');
  assert.ok(await q('[data-batch="1"]').isDisabled());
  await click('#prefs'); await click('#original'); await click('#ready');
  if (touch) await click('[data-batch="1"]');
  else await q('[data-batch="1"]').press('Enter');
  await click('#prefs');
  assert.ok(await q('#original').isDisabled());
  await click('[data-sizepick="3"]'); await click('#ready');
  await jump(7); await click('#early');
  await pick(1); await pick(8);
  assert.equal(await q('.choice[aria-pressed=true]').count(), 1);
  assert.ok(await q('[data-batch="0"]').isDisabled());
  await click('#reveal');
  assert.match(await q('#jump').innerText(), /窗台/);
  await click('#early'); await pick(1); await pick(2); await pick(4);
  const order = await q('.answer .copy').allTextContents();
  await mode(1); await anonymous(); await mode(0);
  assert.deepEqual(await q('.answer .copy').allTextContents(), order);
  assert.equal(await q('.choice[aria-pressed=true]').count(), 3);
  await click('#stats'); await anonymous(); await click('#again');
  for (let n = 1; n < 7; n++) {
    await click('[data-turn="2"]'); await pick(8); await anonymous();
    if (n < 6) await click('#reveal');
  }
  await click('#reveal'); await anonymous(); await click('#review');
  await pick(8);
  assert.ok(await q('#reveal').isDisabled());
  await mode(2); await anonymous();
  assert.equal(await q('#cont').count(), 0);
  await click('#stay'); await pick(8);
  await click('#stats'); await anonymous(); await click('#again'); await click('#submitBatch');
  assert.equal(await q('.version').count(), 3);
  await stats([1,1,1,7]);
  await jump(0);
  assert.equal(await q('.version').count(), 9);
  assert.equal(await q('.choice').count(), 0);
  await mode(2); assert.ok(await q('#report').isHidden()); await click('#stay');
  assert.match(await q('#heading').innerText(), /第三句/);
  for (let n = 0; n < 14; n++) {
    await click('[data-turn="2"]');
    if (!n) { await pick(8); await pick(2); }
    await pick(1); await anonymous();
    assert.equal(await q('.choice[aria-pressed=true]').count(), 1);
    if (n === 12) {
      await click('#stats'); await anonymous(); await click('#close');
      await mode(2); await anonymous(); await click('#close');
      await page.emulateMedia({media:'print'}); assert.ok(await q('#report').isHidden());
      await page.emulateMedia({media:'screen'});
    }
    await click('#reveal');
  }
  await anonymous(); await click('#submitBatch'); await stats([7,7,0]);
  await mode(2); assert.ok(await q('#report').isVisible());
  await click('[data-open="1,10"]');
  assert.equal(await q('.version').count(), 6);
  await stats([7,7,0]);
  await page.reload();
  await mode(2); await click('#cont'); await mode(0);
  assert.ok(await q('[data-batch="1"]').isDisabled());
  await page.reload();
  await click('#early'); await pick(8); await click('#reveal');
  assert.equal(await q('.version').count(), 9);
  await stats([0,0,0,1]);
  assert.deepEqual(errors, []);
  await page.close();
  console.log('PASS', width, touch ? 'touch' : 'desktop');
}

(async () => {
  const browser = await chromium.launch({ headless: true });
  try {
    for (const width of [1280,390,320]) await check(browser, width);
  } finally {
    await browser.close();
  }
})().catch(error => { console.error(error); process.exitCode = 1; });
