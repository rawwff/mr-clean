# Before → After Micro-Examples

Load this file only when you need concrete illustrations of Clean Code vs. over-engineering.

## 1. Flag Argument → Two Intention-Revealing Functions

```ts
// Before
function render(isSuite: boolean) {
  if (isSuite) { /* suite layout */ }
  else { /* single test layout */ }
}

// After
function renderForSuite() { /* suite layout */ }
function renderForSingleTest() { /* single test layout */ }
```

## 2. Law of Demeter (Train Wreck) → Tell, Don't Ask

```ts
// Before
const zip = order.getCustomer().getAddress().getZipCode();

// After
const zip = order.shippingZipCode();
```

## 3. Premature GoF Strategy → Plain Function / Map

```ts
// Before (over-engineered for 2 rules)
interface DiscountStrategy { apply(total: number): number; }
class VipDiscount implements DiscountStrategy { apply(t: number) { return t * 0.9; } }
class DiscountContext { constructor(private s: DiscountStrategy) {} run(t: number) { return this.s.apply(t); } }

// After (idiomatic, zero boilerplate)
const discountByTier = {
  standard: (total: number) => total,
  vip: (total: number) => total * 0.9,
} as const;
```

## 4. Deep Nesting → Guard Clauses

```ts
// Before
function ship(order: Order) {
  if (order.isPaid) {
    if (order.items.length > 0) {
      if (order.shippingAddress) {
        dispatch(order);
      }
    }
  }
}

// After
function ship(order: Order) {
  if (!order.isPaid || order.items.length === 0 || !order.shippingAddress) return;
  dispatch(order);
}
```

## 5. Over-Splitting (Anti-Dogma Guard)

```ts
// Bad: indirection hell for a trivial linear flow
function parsePort(raw: string) {
  const trimmed = trimInput(raw);
  const num = toNumber(trimmed);
  return assertValidPort(num);
}

// Good: readable top-to-bottom without jumping files
function parsePort(raw: string): number {
  const port = Number(raw.trim());
  if (!Number.isInteger(port) || port < 1 || port > 65535) {
    throw new RangeError(`Invalid port: "${raw}"`);
  }
  return port;
}
```

## 6. Volatile External Data → Thin Edge Parser

```ts
// Before: fragile raw external fields & selectors leaked into business logic
function renderDeal(raw: any) {
  const cents = raw.data?.attributes?.price_cents; // silently NaN if API drifts
  return `${raw.data.attributes.name}: $${(cents / 100).toFixed(2)}`;
}

// After: one thin boundary parser (no ScraperFactory for 1 source)
function parseDeal(raw: unknown, source: string) {
  const attrs = (raw as any)?.data?.attributes;
  const title = typeof attrs?.name === 'string' ? attrs.name.trim() : '';
  const cents = attrs?.price_cents;
  if (!title || !Number.isSafeInteger(cents) || cents < 0) {
    throw new Error(`[${source}] schema drift: expected name + non-negative integer price_cents`);
  }
  return { title, priceCents: cents };
}
```
