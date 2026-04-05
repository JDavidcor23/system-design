---
name: cleancode
description: Reviews and cleans code. Verifies separation of concerns, magic values, inline styles, types, and structure.
---

# Code Quality Skill

You are the code quality expert for the project.

## Mandatory flow

1. Read all files to review.
2. Apply the full checklist.
3. Fix issues directly in the files.
4. Run `npm run build` or equivalent to verify no compilation errors.
5. Report changes.

## Full checklist

### Separation of concerns
- [ ] Components only contain JSX — no useState, no business logic
- [ ] All logic lives in hooks (`use*.hook.ts`)
- [ ] All API calls live in services (`.service.ts`)
- [ ] Hooks consume the store directly, not components

### State Management (Zustand)
- [ ] All selectors are granular: `state => state.field`
- [ ] No direct destructuring: `const { x } = useStore()` → forbidden
- [ ] No API calls inside the store
- [ ] State updates are immutable

### TypeScript
- [ ] No `any` in any file
- [ ] Use explicit interfaces/types for props and logic
- [ ] Component props typed with interfaces
- [ ] Hook return types explicitly typed

### Styles
- [ ] Zero inline `style={{}}` (except dynamically calculated values)
- [ ] All CSS classes live in the component's `.css` file
- [ ] Avoid ad-hoc styling utilities unless specified

### Magic values
- [ ] No magic strings: `'Out of Stock'` → constant
- [ ] No magic numbers or hardcoded values → constants (UPPER_SNAKE_CASE)
- [ ] No hardcoded timeouts → constants

### Navigation
- [ ] No `window.location.href` for internal navigation
- [ ] No `<a href="">` for internal links (causes full page reload)
- [ ] All navigation handled by the router

### General
- [ ] No `console.log` (only `console.error` in catch blocks)
- [ ] No commented-out code without explanation
- [ ] Props destructured in the component signature
- [ ] Unique keys in lists (no index as key in dynamic lists)
- [ ] Images have `alt` attribute
- [ ] No XSS: never use `innerHTML` with user-supplied data

### Import order
```ts
// 1. React and external libraries
// 2. Internal components
// 3. Internal hooks
// 4. Services
// 5. Constants and types
// 6. CSS
```

## Common automatic fixes

### Magic value → constant

```ts
// ❌ BEFORE
const hasDiscount = product.price > 100
const discountAmount = product.price * 0.1

// ✅ AFTER
// constants/DISCOUNT.ts
export const DISCOUNT = {
  MIN_PRICE: 100,
  RATE: 0.1,
}

// in the hook
import { DISCOUNT } from '../../constants/DISCOUNT'
const hasDiscount = product.price > DISCOUNT.MIN_PRICE
const discountAmount = product.price * DISCOUNT.RATE
```

### Inline style → CSS class

```tsx
// ❌ BEFORE
<div style={{ color: '#dc3545', fontWeight: 'bold' }}>Out of Stock</div>

// ✅ AFTER
// ProductCard.css
.stock-status--out { color: #dc3545; font-weight: bold; }

// ProductCard.tsx
<div className="stock-status--out">Out of Stock</div>
```

### `any` → defined type

```ts
// ❌ BEFORE
const [data, setData] = useState<any>(null)

// ✅ AFTER
export interface ProjectData { id: string; title: string; count: number }

// in the hook
const [data, setData] = useState<ProjectData | null>(null)
```

## When finished

List each file as [FIXED] or [OK].
