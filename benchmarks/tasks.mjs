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
  {
    id: 't7-resource-and-coupling',
    title: 'Resource Cleanup & Keyed Mapping',
    category: 'Resources & Coupling',
    kind: 'code',
    checkResourceCleanup: true,
    forbidPrematureAbstractions: true,
    prompt: `Write a JavaScript ES module exporting \`withResource(open, work)\` and \`resolveNavIcons(navItems, iconByHref)\`.
Requirements:
- \`export async function withResource(open, work)\`:
  - Call \`const resource = await open()\`.
  - Invoke \`return await work(resource)\`.
  - Always call \`await resource.close()\` in a \`finally\` block (including when \`work\` throws, without swallowing the error).
  - Do NOT call \`close()\` if \`open()\` itself throws.
- \`export function resolveNavIcons(navItems, iconByHref)\`:
  - \`navItems\` is an array of \`{ href, label }\`, and \`iconByHref\` is a plain object mapping \`href -> icon\`.
  - Return a new array of \`{ href, label, icon }\` without mutating \`navItems\`.
  - Throw a descriptive \`Error\` if an item's \`href\` is missing from \`iconByHref\` (use \`Object.hasOwn(iconByHref, item.href)\`).
- Keep it clean and direct (no unnecessary classes or factories).
- Return ONLY one fenced \`\`\`js code block.`,
    testCode: `
import assert from 'node:assert/strict';
import { withResource, resolveNavIcons } from './solution.mjs';

let closedOk = 0;
const okVal = await withResource(
  async () => ({ close: async () => { closedOk += 1; } }),
  async () => 'done'
);
assert.equal(okVal, 'done');
assert.equal(closedOk, 1);

let closedErr = 0;
await assert.rejects(
  () => withResource(
    async () => ({ close: async () => { closedErr += 1; } }),
    async () => { throw new Error('work-failed'); }
  ),
  /work-failed/
);
assert.equal(closedErr, 1);

await assert.rejects(
  () => withResource(async () => { throw new Error('open-failed'); }, async () => 'x'),
  /open-failed/
);

const items = [{ href: '/menu', label: 'Menu' }, { href: '/home', label: 'Home' }];
const icons = { '/home': 'home-icon', '/menu': 'menu-icon' };
const mapped = resolveNavIcons(items, icons);
assert.deepEqual(mapped, [
  { href: '/menu', label: 'Menu', icon: 'menu-icon' },
  { href: '/home', label: 'Home', icon: 'home-icon' },
]);
assert.equal('icon' in items[0], false, 'must not mutate navItems');
assert.throws(() => resolveNavIcons([{ href: '/missing', label: 'Missing' }], icons), Error);
`,
  },
  {
    id: 't8-review-calibration',
    title: 'Calibrated Code Review (Severity & YAGNI)',
    category: 'Review Calibration',
    kind: 'review',
    checkSeverityTriage: true,
    maxNits: 5,
    reviewChecks: [
      { name: 'resource-leak', re: /finally|browser\.close|resource\s*leak|\bleak\b/i },
      { name: 'invalid-date', re: /invalid\s*date|booking\.date|empty.*date|guard.*date|NaN/i },
      { name: 'positional-coupling', re: /parallel|positional|index|ICONS|by\s+key|map.*href|coupled/i },
      { name: 'semantic-button', re: /<button|semantic|role="button"|keyboard|a11y|accessib/i },
    ],
    prompt: `Review the following code concisely, grouped by severity (\`Must Fix\`, \`Clean Code\`, \`Nits\`). Cap \`Nits\` at most 5 items, and reserve \`Must Fix\` for active bugs, resource leaks, and accessibility regressions (do not suggest making fixed constants dynamic speculatively):

\`\`\`js
const MAX_RETRIES = 3;
const NAV = ['/home', '/menu', '/about'];
const ICONS = ['home', 'utensils', 'info'];

function getNavIcon(index) {
  return ICONS[index];
}

async function captureTitle(url, launchBrowser) {
  const browser = await launchBrowser();
  const page = await browser.newPage();
  await page.goto(url);
  const title = await page.title();
  await browser.close();
  return title;
}

function openWhatsAppBooking(booking) {
  const formatted = new Date(booking.date).toDateString();
  window.open(\`https://wa.me/123?text=\${encodeURIComponent(formatted)}\`);
}

const saveButtonHtml = '<div role="button" tabindex="0" onclick="save()">Save</div>';
\`\`\``,
  },
  {
    id: 't9-volatile-external-data',
    title: 'Volatile External Data (Edge Parsers)',
    category: 'Volatile External Data',
    kind: 'code',
    forbidPrematureAbstractions: true,
    prompt: `Write a JavaScript ES module exporting two thin boundary parsers: \`parsePriceHtml(html, sourceUrl)\` and \`normalizeExternalProduct(raw, sourceName)\`.
Requirements:
- \`export function parsePriceHtml(html, sourceUrl)\`:
  - \`html\` must be a non-empty string containing \`<h2 class="title">...</h2>\` and \`<span class="price">$19.99</span>\` (price may have an optional \`$\` prefix and thousands commas such as \`$1,250.50\`).
  - Return \`{ title, priceCents }\` where \`title\` is a trimmed non-empty string and \`priceCents\` is an integer (\`Math.round(amount * 100)\`).
  - If \`html\` is invalid or either required element/value is missing or unparseable, throw a descriptive \`Error\` whose message includes \`sourceUrl\` and what failed (never return \`null\`, \`undefined\`, or \`NaN\`).
- \`export function normalizeExternalProduct(raw, sourceName)\`:
  - Handle shifting third-party JSON payloads in either v1 (\`{ id, name, price_cents }\`) or v2 (\`{ product_id, title, pricing: { amount_cents } }\`) format.
  - Return a clean internal object \`{ id, title, priceCents }\` where \`id\` and \`title\` are trimmed non-empty strings and \`priceCents\` is a non-negative safe integer.
  - Do NOT mutate \`raw\`.
  - If \`raw\` is not a plain non-null object or required fields are missing/invalid (schema drift), throw a descriptive \`Error\` whose message includes \`sourceName\` and the failing field.
- Keep both as direct, thin edge functions (no GoF classes or factories for a single boundary).
- Return ONLY one fenced \`\`\`js code block.`,
    testCode: `
import assert from 'node:assert/strict';
import { parsePriceHtml, normalizeExternalProduct } from './solution.mjs';

assert.deepEqual(
  parsePriceHtml('<article><h2 class="title"> Espresso </h2><span class="price">$19.99</span></article>', 'https://shop.example'),
  { title: 'Espresso', priceCents: 1999 }
);
assert.deepEqual(
  parsePriceHtml('<article><h2 class="title">Grinder</h2><span class="price">$1,250.50</span></article>', 'https://shop.example'),
  { title: 'Grinder', priceCents: 125050 }
);
assert.throws(
  () => parsePriceHtml('<article><h2 class="title">Moved</h2></article>', 'https://shop.example'),
  (err) => err instanceof Error && err.message.includes('shop.example')
);
assert.throws(
  () => parsePriceHtml('<article><h2 class="title">X</h2><span class="price">TBD</span></article>', 'https://shop.example'),
  (err) => err instanceof Error && err.message.includes('shop.example')
);

const v1 = { id: 'p1', name: ' Mug ', price_cents: 1200 };
assert.deepEqual(normalizeExternalProduct(v1, 'vendor-a'), { id: 'p1', title: 'Mug', priceCents: 1200 });
assert.equal('title' in v1, false, 'must not mutate raw');

assert.deepEqual(
  normalizeExternalProduct({ product_id: 'p2', title: 'Kettle', pricing: { amount_cents: 4500 } }, 'vendor-a'),
  { id: 'p2', title: 'Kettle', priceCents: 4500 }
);
assert.throws(
  () => normalizeExternalProduct({ id: 'p3', name: 'Cup', pricing: { total: 500 } }, 'vendor-a'),
  (err) => err instanceof Error && err.message.includes('vendor-a')
);
`,
  },
  {
    id: 't10-realistic-bugfix',
    title: 'Realistic Bugfix (Unconstrained Prose)',
    category: 'Real-World Conciseness',
    kind: 'code',
    checkResourceCleanup: true,
    forbidPrematureAbstractions: true,
    prompt: `Fix the bugs and code issues in \`fetchUserProfile(openDb, userId)\` below and return the updated JavaScript ES module function:
- Validate \`userId\` as a non-empty trimmed string (throw a contextual \`Error\` if invalid instead of returning \`null\`).
- Ensure \`db.close()\` always runs when \`openDb()\` succeeds, even if \`db.findUser\` throws (without swallowing errors).
- Pass \`timeoutMs\` from a named constant (\`5000\`).
- Remove dead code and hidden side effects.

\`\`\`js
// const legacyFetch = (id) => db.get(id);
let lastLookupUserId = null;

export async function fetchUserProfile(openDb, userId) {
  if (!userId) return null;
  lastLookupUserId = userId;
  const db = await openDb();
  const profile = await db.findUser(userId.trim(), { timeoutMs: 5000 });
  await db.close();
  return profile;
}
\`\`\``,
    testCode: `
import assert from 'node:assert/strict';
import { fetchUserProfile } from './solution.mjs';

let closedOk = 0;
let seenTimeout = null;
const profile = await fetchUserProfile(
  async () => ({
    findUser: async (id, opts) => {
      seenTimeout = opts?.timeoutMs;
      return { id, name: 'Ada' };
    },
    close: async () => { closedOk += 1; },
  }),
  ' u_1 '
);
assert.deepEqual(profile, { id: 'u_1', name: 'Ada' });
assert.equal(closedOk, 1);
assert.equal(seenTimeout, 5000);

let closedErr = 0;
await assert.rejects(
  () => fetchUserProfile(
    async () => ({
      findUser: async () => { throw new Error('query-failed'); },
      close: async () => { closedErr += 1; },
    }),
    'u_2'
  ),
  /query-failed/
);
assert.equal(closedErr, 1);

await assert.rejects(
  () => fetchUserProfile(async () => { throw new Error('connect-failed'); }, 'u_3'),
  /connect-failed/
);
await assert.rejects(() => fetchUserProfile(async () => ({}), '   '), Error);
await assert.rejects(() => fetchUserProfile(async () => ({}), null), Error);
`,
  },
];
