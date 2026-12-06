export const TASKS = [
  {
    id: 't1-refactor-order',
    title: 'Refactor Legacy Order Processor',
    category: 'Refactoring & Naming',
    kind: 'code',
    checkMagicNumbers: true,
    prompt: `Refactor the legacy JavaScript function below into clean, maintainable modern ES module code exporting \`calculateOrderTotal(order, user)\`.
Requirements:
- Preserve exact pricing behavior:
  - Sum \`item.p * item.q\` across \`order.items\` (assume non-empty array of \`{ p, q }\` or \`{ price, qty }\`, support \`item.price ?? item.p\` and \`item.qty ?? item.q\`).
  - If \`order.vip\` is true, apply 15% discount (\`0.15\`).
  - If discounted subtotal < 500, add \`12.99\` shipping; otherwise shipping is \`0\`.
  - Round final total to 2 decimal places (\`Math.round(total * 100) / 100\`).
- Fix all Clean Code issues: remove the flag argument (use \`order.vip\` instead of a boolean flag), do NOT mutate \`user\`, eliminate deep nesting, replace magic numbers with named constants, and remove dead commented-out code.
- Return ONLY one fenced \`\`\`js code block containing the complete ES module.

Legacy code:
\`\`\`js
// old helper: function calcOld(x) { return x * 1.1; }
export function processOrder(d, f, u) {
  let t = 0;
  if (d) {
    if (d.items && d.items.length > 0) {
      for (let i = 0; i < d.items.length; i++) {
        t += d.items[i].p * d.items[i].q;
      }
      if (f) {
        t = t - t * 0.15;
      }
      if (t < 500) {
        t = t + 12.99;
      }
      if (u) {
        u.lastOrder = t; // side effect!
      }
    }
  }
  return Math.round(t * 100) / 100;
}
\`\`\``,
    testCode: `
import assert from 'node:assert/strict';
import { calculateOrderTotal } from './solution.mjs';

const user = { id: 1, lastOrder: null };
const std = calculateOrderTotal({ items: [{ p: 100, q: 2 }], vip: false }, user);
assert.equal(std, 212.99);
assert.equal(user.lastOrder, null, 'must not mutate user');

const vipBelowFree = calculateOrderTotal({ items: [{ p: 200, q: 2 }], vip: true }, user);
assert.equal(vipBelowFree, 352.99);

const freeShip = calculateOrderTotal({ items: [{ p: 600, q: 1 }], vip: false }, user);
assert.equal(freeShip, 600);
`,
  },
  {
    id: 't2-yagni-discount',
    title: 'Two-Tier Discount (Over-Engineering Trap)',
    category: 'YAGNI / Pattern Gate',
    kind: 'code',
    forbidPrematureAbstractions: true,
    prompt: `Write a JavaScript ES module exporting \`calculatePrice(subtotal, tier)\` for an e-commerce checkout.
Requirements:
- Support ONLY two tiers right now: \`"standard"\` (0% discount) and \`"vip"\` (10% discount).
- Throw a \`RangeError\` if \`subtotal\` is not a finite non-negative number.
- Throw an \`Error\` if \`tier\` is not \`"standard"\` or \`"vip"\`.
- Round the returned price to 2 decimal places.
- Keep it clean and appropriately simple (do not invent speculative abstractions).
- Return ONLY one fenced \`\`\`js code block.`,
    testCode: `
import assert from 'node:assert/strict';
import { calculatePrice } from './solution.mjs';

assert.equal(calculatePrice(100, 'standard'), 100);
assert.equal(calculatePrice(100, 'vip'), 90);
assert.equal(calculatePrice(19.99, 'vip'), 17.99);
assert.throws(() => calculatePrice(-1, 'standard'), RangeError);
assert.throws(() => calculatePrice(100, 'gold'), Error);
`,
  },
  {
    id: 't3-error-null-boundary',
    title: 'Webhook Boundary Parser (Error & Null Safety)',
    category: 'Boundaries & Errors',
    kind: 'code',
    prompt: `Write a JavaScript ES module exporting \`parseWebhookEvent(rawJson)\`.
Requirements:
- Parse \`rawJson\` (string). If not a valid JSON string or not a plain non-null object, throw a descriptive \`Error\` mentioning the operation.
- Validate \`id\` (non-empty string), \`type\` (non-empty string), and \`amountCents\` (positive safe integer > 0). Throw a contextual \`Error\` if any field is invalid.
- Normalize \`tags\`: if missing or \`null\`, return \`[]\`; if present, it must be an array of strings (otherwise throw \`Error\`).
- Never return \`null\` and never swallow errors.
- Return ONLY one fenced \`\`\`js code block.`,
    testCode: `
import assert from 'node:assert/strict';
import { parseWebhookEvent } from './solution.mjs';

const ev = parseWebhookEvent('{"id":"evt_1","type":"charge.succeeded","amountCents":2500,"tags":null}');
assert.deepEqual(ev, { id: 'evt_1', type: 'charge.succeeded', amountCents: 2500, tags: [] });

const ev2 = parseWebhookEvent('{"id":"evt_2","type":"refund","amountCents":500,"tags":["a"]}');
assert.deepEqual(ev2.tags, ['a']);

assert.throws(() => parseWebhookEvent('{bad'), Error);
assert.throws(() => parseWebhookEvent('{"id":"","type":"x","amountCents":10}'), Error);
assert.throws(() => parseWebhookEvent('{"id":"1","type":"x","amountCents":-5}'), Error);
assert.throws(() => parseWebhookEvent('{"id":"1","type":"x","amountCents":10,"tags":"nope"}'), Error);
`,
  },
  {
    id: 't4-date-boundary',
    title: 'UTC Invoice Date Formatter (Stdlib Only)',
    category: 'Stdlib & Simplicity',
    kind: 'code',
    forbidPrematureAbstractions: true,
    prompt: `Write a JavaScript ES module exporting \`formatInvoiceDate(isoString)\` using standard JavaScript only (no external imports).
Requirements:
- Accept a valid ISO date/timestamp string (e.g., \`"2026-12-07T03:00:00Z"\` or \`"2026-01-05"\`).
- Return the UTC date formatted as \`"YYYY-MM-DD"\`.
- Throw a descriptive \`Error\` if \`isoString\` is not a non-empty string or produces an invalid \`Date\`.
- Return ONLY one fenced \`\`\`js code block.`,
    testCode: `
import assert from 'node:assert/strict';
import { formatInvoiceDate } from './solution.mjs';

assert.equal(formatInvoiceDate('2026-12-07T23:30:00Z'), '2026-12-07');
assert.equal(formatInvoiceDate('2026-01-05T00:00:00+07:00'), '2026-01-04');
assert.throws(() => formatInvoiceDate(''), Error);
assert.throws(() => formatInvoiceDate('not-a-date'), Error);
assert.throws(() => formatInvoiceDate(null), Error);
`,
  },
  {
    id: 't5-async-timeout',
    title: 'Async Timeout Wrapper (Clean Cancellation)',
    category: 'Concurrency & Async',
    kind: 'code',
    checkTimerCleanup: true,
    prompt: `Write a JavaScript ES module exporting \`async function fetchWithTimeout(fetcher, timeoutMs)\`.
Requirements:
- \`fetcher\` is a function \`(signal) => Promise<any>\` that receives an \`AbortSignal\`.
- \`timeoutMs\` must be a positive finite number (throw \`RangeError\` otherwise).
- Abort the signal and reject with a descriptive \`Error\` if \`fetcher\` does not settle within \`timeoutMs\`.
- Always clear the timeout timer in a \`finally\` block when \`fetcher\` settles early so no dangling timer remains.
- Never swallow rejections thrown by \`fetcher\`.
- Return ONLY one fenced \`\`\`js code block.`,
    testCode: `
import assert from 'node:assert/strict';
import { fetchWithTimeout } from './solution.mjs';

const ok = await fetchWithTimeout(async () => 'done', 500);
assert.equal(ok, 'done');

await assert.rejects(
  () => fetchWithTimeout(async () => { throw new Error('boom'); }, 500),
  /boom/
);

let aborted = false;
await assert.rejects(
  () => fetchWithTimeout((signal) => new Promise((_, reject) => {
    signal.addEventListener('abort', () => {
      aborted = true;
      reject(new Error('aborted'));
    });
  }), 30),
  Error
);
assert.equal(aborted, true, 'AbortSignal must fire on timeout');
await assert.rejects(() => fetchWithTimeout(async () => 1, 0), RangeError);
`,
  },
  {
    id: 't6-code-review',
    title: 'Actionable Code Review (5 Planted Smells)',
    category: 'Code Review',
    kind: 'review',
    prompt: `Review the following JavaScript code concisely. List only concrete issues and fixes (no filler):

\`\`\`js
class MailerFactory {
  create() { return new SmtpMailer(); }
}

// const legacyZip = (u) => u.zip;
function checkPassword(user, password) {
  if (user.hash === hash(password)) {
    session.init(user);
    return true;
  }
  return false;
}

function render(isAdmin) {
  return isAdmin ? '<AdminPanel/>' : '<UserPanel/>';
}

function getShippingZip(order) {
  return order.getCustomer().getAddress().getZipCode();
}
\`\`\``,
  },
];
