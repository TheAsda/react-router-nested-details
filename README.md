# React Router Nested Drawers

A showcase of **infinitely nestable, URL-driven detail drawers** built with React Router v8's [descendant routes](https://reactrouter.com/start/framework/routing#descendant-routes).

Any entity drawer (product, order) is fully self-contained — it can be opened at the top level, nested inside another entity's tabs, or chained N levels deep. The URL always reflects the full drawer stack, so every view is deep-linkable and shareable.

```
/product/1/orders/order/ORD-001/general-info/order/ORD-002/items
└─ product drawer ──────────────────────────────────────────────┘
                           └─ order drawer ────────────────────┘
                                                  └─ order drawer ┘
```

## The Problem

Nested drawers are easy to get wrong. Common approaches break down:

| Approach | Problem |
|---|---|
| Local state (`openDrawerId`) | Not shareable, lost on refresh, no back button |
| `navigate(-1)` to close | Breaks when the user opened the link directly (deep-link) |
| Flat route config for all nesting combos | Combinatorial explosion — can't enumerate every possible nesting |
| Relative links (`./../order`) | Fragile — the right relative path depends on current depth |

## The Approach: Descendant Routes + Path Accumulation

Each entity drawer renders its **own** `<Routes>` and is mounted via a wildcard (`/*`) route from its host. This means nesting is recursive by nature — no central route config needs to know every possible combination.

Three mechanisms make it work:

### 1. Two React Contexts Track Nesting

```tsx
// DrawerContext — where am I in the URL tree?
{ depth: number, basePath: string }

// CloseUrlContext — where do I go when I close?
string  // the URL to navigate back to
```

- `basePath` accumulates as drawers nest. Each drawer prepends its own segment (`/product/1`), so children always build absolute paths from it.
- `depth` increments per level, driving the visual cascade offset.
- `CloseUrlContext` is set by the **host** (the tab or page that opened the drawer) to its own path. Closing always navigates to a concrete URL — never `navigate(-1)`.

### 2. Param Shadowing

All nesting levels use the same param names (`:productId`, `:orderNumber`). React Router's descendant routes give each `<Routes>` its own param scope, so `useParams()` inside a drawer always returns **that drawer's** entity ID — regardless of how many drawers of the same type are stacked above it.

### 3. Absolute Paths Only

Every `to`/`navigate` call builds from the accumulated `basePath`:

```tsx
const myBasePath = `${drawerCtx.basePath}/product/${productId}`
// tabs:
<Tabs items={[{ to: `${myBasePath}/general-info`, ... }]} />
// child entity:
navigate(`${myPath}/order/${orderNumber}`)
```

No `./` or `../` — those break when depth changes.

#### Why not `../`?

React Router supports relative paths (`to="../orders"`, `to="./general-info"`), and they work fine in standard nested-route layouts. But they break here because **parent drawers stay mounted while the URL grows arbitrarily deep.**

Consider the product drawer's tabs. They always need to navigate to `/product/1/general-info` — a fixed depth. But the current URL depends on how many drawers are stacked beneath:

| Current URL | Same tab target |
|---|---|
| `/product/1/general-info` | `/product/1/general-info` |
| `/product/1/orders` | `/product/1/general-info` |
| `/product/1/orders/order/ORD-001/general-info/order/ORD-002/items` | `/product/1/general-info` |

No relative expression hits `/product/1/general-info` in all three cases:

- **`to="general-info"`** — appends to the current URL. Works in row 1, produces `…/ORD-002/items/general-info` in row 3.
- **`to="../general-info"`** — pops one matched route level. Overshoots in row 1 (jumps past the product drawer), barely moves in row 3.
- **`to="../../../../../../general-info"`** — depth-dependent. The correct `../` count changes every time a drawer opens or closes.

The root cause: relative paths resolve against the **live URL** (or the matched-route hierarchy), but tab targets live at a **fixed position** in the URL tree regardless of nesting depth. `basePath` bridges this gap — it's a stable anchor that doesn't shift as drawers stack.

## Normalized Entity Paths

Every entity has a singular path segment, used consistently wherever it appears:

| Entity | Path segment |
|---|---|
| Product | `product/:productId` |
| Order | `order/:orderNumber` |

A product inside an order's items tab uses the same `/product/:productId` segment as a top-level product. This means the route component doesn't need to know where it's mounted — it always builds the same path shape.

## Tech Stack

- React 19 + React Router v8 (declarative mode)
- TypeScript (strict, `verbatimModuleSyntax`, `erasableSyntaxOnly`)
- Vite + React Compiler
- Native `<dialog>` (no modal library)

## Getting Started

```bash
bun install
bun run dev
```

Open the app, click a product, click its Orders tab, click an order, click its associated order — watch the URL grow and the drawers cascade. Copy the URL and paste it in a new tab: the full drawer stack restores.
