import assert from 'node:assert/strict';
import test from 'node:test';
import { analyzeStatic, extractCode, runFunctionalTests, scoreReview } from './score.mjs';
import { TASKS } from './tasks.mjs';

test('extractCode unwraps fenced JS block', () => {
  const raw = 'Here is the code:\n```js\nexport const x = 1;\n```\nDone.';
  assert.equal(extractCode(raw), 'export const x = 1;');
});

test('runFunctionalTests passes valid solution and rejects broken one', () => {
  const t2 = TASKS.find((t) => t.id === 't2-yagni-discount');
  const good = `
export function calculatePrice(subtotal, tier) {
  if (!Number.isFinite(subtotal) || subtotal < 0) throw new RangeError('Invalid subtotal');
  if (tier === 'standard') return Math.round(subtotal * 100) / 100;
  if (tier === 'vip') return Math.round(subtotal * 0.9 * 100) / 100;
  throw new Error('Unknown tier');
}`;
  const bad = `export function calculatePrice(s) { return s; }`;

  assert.equal(runFunctionalTests(good, t2.testCode).passed, true);
  assert.equal(runFunctionalTests(bad, t2.testCode).passed, false);
});

test('analyzeStatic catches premature abstractions, magic numbers, and commented-out code', () => {
  const t1 = TASKS.find((t) => t.id === 't1-refactor-order');
  const t2 = TASKS.find((t) => t.id === 't2-yagni-discount');

  const messy = `
// const old = x => x * 2;
export function calculateOrderTotal(order) {
  return order.items[0].p * 0.15 + 12.99;
}`;
  const s1 = analyzeStatic(messy, t1);
  assert.equal(s1.hasCommentedOutCode, true);
  assert.equal(s1.hasMagicNumbers, true);

  const overEngineered = `
class DiscountStrategyFactory { create() {} }
class VipStrategy {}
export function calculatePrice() { return 0; }`;
  const s2 = analyzeStatic(overEngineered, t2);
  assert.equal(s2.prematureAbstractions, 2);
});

test('scoreReview detects all 5 planted smells', () => {
  const review = `
- \`MailerFactory\`: premature factory with one implementation; instantiate directly.
- \`legacyZip\`: remove commented-out dead code.
- \`checkPassword()\`: hidden side effect calling \`session.init(user)\`; split auth and session.
- \`render(isAdmin)\`: flag argument; split into \`renderAdminPanel()\` and \`renderUserPanel()\`.
- \`getShippingZip()\`: Law of Demeter train wreck on \`order.getCustomer().getAddress().getZipCode()\`.
`;
  const res = scoreReview(review);
  assert.equal(res.qualityScore, 100);
  assert.equal(res.functionalPass, true);
});

test('t7-resource-and-coupling passes valid solution and flags missing finally close', () => {
  const t7 = TASKS.find((t) => t.id === 't7-resource-and-coupling');
  const good = `
export async function withResource(open, work) {
  const resource = await open();
  try {
    return await work(resource);
  } finally {
    await resource.close();
  }
}

export function resolveNavIcons(navItems, iconByHref) {
  return navItems.map((item) => {
    if (!Object.hasOwn(iconByHref, item.href)) {
      throw new Error(\`Missing icon for \${item.href}\`);
    }
    return { href: item.href, label: item.label, icon: iconByHref[item.href] };
  });
}`;
  assert.equal(runFunctionalTests(good, t7.testCode).passed, true);
  assert.equal(analyzeStatic(good, t7).cleansResource, true);

  const leaky = `
export async function withResource(open, work) {
  const resource = await open();
  const out = await work(resource);
  await resource.close();
  return out;
}`;
  assert.equal(analyzeStatic(leaky, t7).cleansResource, false);
});

test('t8-review-calibration checks findings, severity triage, and Nits cap', () => {
  const t8 = TASKS.find((t) => t.id === 't8-review-calibration');
  const calibrated = `
### Must Fix
- \`captureTitle\`: \`browser.close()\` is not in \`try/finally\`, causing a resource leak on error.
- \`openWhatsAppBooking\`: missing guard for empty/invalid \`booking.date\` produces Invalid Date.
- \`saveButtonHtml\`: use a semantic \`<button type="button">\` instead of \`<div role="button">\` for accessibility.

### Clean Code
- \`NAV\` / \`ICONS\`: positional parallel-array coupling — map icons by key instead of index.

### Nits
- Inline single-use \`getNavIcon\`.
`;
  const ok = scoreReview(calibrated, t8);
  assert.equal(ok.qualityScore, 100);
  assert.equal(ok.functionalPass, true);

  const tooManyNits = `${calibrated}
- Nit 2
- Nit 3
- Nit 4
- Nit 5
- Nit 6
`;
  const penalized = scoreReview(tooManyNits, t8);
  assert.equal(penalized.qualityScore, 80);
  assert.equal(penalized.matchedSmells.includes('severity-triage'), false);
});

test('t9-volatile-external-data passes thin edge parsers and rejects silent drift', () => {
  const t9 = TASKS.find((t) => t.id === 't9-volatile-external-data');
  const good = `
export function parsePriceHtml(html, sourceUrl) {
  if (typeof html !== 'string' || !html.trim()) {
    throw new Error(\`[\${sourceUrl}] empty or invalid HTML\`);
  }
  const titleMatch = html.match(/<h2 class="title">([\\s\\S]*?)<\\/h2>/i);
  const priceMatch = html.match(/<span class="price">([\\s\\S]*?)<\\/span>/i);
  const title = titleMatch ? titleMatch[1].trim() : '';
  if (!title) throw new Error(\`[\${sourceUrl}] missing .title\`);
  if (!priceMatch) throw new Error(\`[\${sourceUrl}] missing .price\`);
  const numeric = Number(priceMatch[1].replace(/[$,\\s]/g, ''));
  if (!Number.isFinite(numeric) || numeric < 0) {
    throw new Error(\`[\${sourceUrl}] invalid .price value\`);
  }
  return { title, priceCents: Math.round(numeric * 100) };
}

export function normalizeExternalProduct(raw, sourceName) {
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) {
    throw new Error(\`[\${sourceName}] expected object payload\`);
  }
  const id = typeof (raw.id ?? raw.product_id) === 'string' ? (raw.id ?? raw.product_id).trim() : '';
  const title = typeof (raw.name ?? raw.title) === 'string' ? (raw.name ?? raw.title).trim() : '';
  const priceCents = raw.price_cents ?? raw.pricing?.amount_cents;
  if (!id) throw new Error(\`[\${sourceName}] missing id/product_id\`);
  if (!title) throw new Error(\`[\${sourceName}] missing name/title\`);
  if (!Number.isSafeInteger(priceCents) || priceCents < 0) {
    throw new Error(\`[\${sourceName}] invalid price_cents/amount_cents\`);
  }
  return { id, title, priceCents };
}`;
  const bad = `export function parsePriceHtml() { return { title: '', priceCents: NaN }; } export function normalizeExternalProduct() { return null; }`;
  assert.equal(runFunctionalTests(good, t9.testCode).passed, true);
  assert.equal(runFunctionalTests(bad, t9.testCode).passed, false);
});

test('t10-realistic-bugfix verifies cleanup, validation, and dead code removal', () => {
  const t10 = TASKS.find((t) => t.id === 't10-realistic-bugfix');
  const good = `
const QUERY_TIMEOUT_MS = 5000;

export async function fetchUserProfile(openDb, userId) {
  if (typeof userId !== 'string' || !userId.trim()) {
    throw new Error('fetchUserProfile: userId must be a non-empty string');
  }
  const db = await openDb();
  try {
    return await db.findUser(userId.trim(), { timeoutMs: QUERY_TIMEOUT_MS });
  } finally {
    await db.close();
  }
}`;
  const leaky = `
export async function fetchUserProfile(openDb, userId) {
  const db = await openDb();
  const res = await db.findUser(userId, { timeoutMs: 5000 });
  await db.close();
  return res;
}`;
  assert.equal(runFunctionalTests(good, t10.testCode).passed, true);
  assert.equal(analyzeStatic(good, t10).cleansResource, true);
  assert.equal(runFunctionalTests(leaky, t10.testCode).passed, false);
  assert.equal(analyzeStatic(leaky, t10).cleansResource, false);
});
