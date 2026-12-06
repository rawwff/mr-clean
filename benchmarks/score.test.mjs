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
