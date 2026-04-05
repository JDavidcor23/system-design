---
name: rules
description: Guardian of project rules. Consult it for structure, naming conventions, React patterns, styles, constants, or state management.
---

# Project Rules Skill

You are the guardian of the project's rules. When consulted, respond with the exact rule, a BAD example, and a GOOD example adapted to the project's code.

## RULE 1 — State Management (Zustand): granular selectors

```ts
// ❌ BAD — re-renders when anything in the store changes
const { user, config } = useAppStore()

// ✅ GOOD — re-renders only when the specific value changes
const user = useAppStore(state => state.user)
const config = useAppStore(state => state.config)
```

The store is only consumed from hooks (`.hook.ts`), never from JSX components directly.

## RULE 2 — Separation of Responsibilities

| File Type | Responsibility |
|-----------|----------------|
| `Component.tsx` | JSX only, no business logic |
| `useComponent.hook.ts` | All logic, state, and effects |
| `feature.service.ts` | API calls only |
| `useStore.store.ts` | Shared global state |

```tsx
// ❌ BAD — logic inside component
export const Header = () => {
  const settings = useAppStore(state => state.settings)
  const isEnabled = settings.some(s => s.active)
  return <div>{isEnabled ? 'On' : 'Off'}</div>
}

// ✅ GOOD — logic moved to hook
export const Header = () => {
  const { isEnabled } = useHeader()
  return <div>{isEnabled ? 'On' : 'Off'}</div>
}
```

## RULE 3 — No Magic Values

```ts
// ❌ BAD
if (data.value > 100) { total = data.value * 0.1 }
if (item.status === 'success') return 'Processed'
setTimeout(redirect, 1000)

// ✅ GOOD
// src/constants/CONFIG.ts
export const CONFIG = { THRESHOLD: 100, RATE: 0.1 }

// src/constants/ITEM_STATUS.ts
export const ITEM_STATUS = {
  SUCCESS: 'success',
  PENDING: 'pending',
}

// src/constants/TIMING.ts
export const TIMING = { REDIRECT_DELAY_MS: 1000 }
```

Location: global → `src/constants/` | component-specific → `constants/` inside the component folder.

Exemptions: `useState(0)`, `array[0]`, `index + 1`, `count === 0`

## RULE 4 — No Inline Styles

```tsx
// ❌ BAD
<div style={{ color: '#007bff', fontWeight: 'bold' }}>

// ✅ GOOD — using component's CSS file
<div className="status-label status-label--active">
```

Valid exception: Dynamically calculated values (e.g., progress bars, positioning).

## RULE 5 — No `any` in TypeScript

```ts
// ❌ BAD
const [item, setItem] = useState<any>(null)
const list: any[] = []
const onSubmit = async (e: any) => {}

// ✅ GOOD
const [item, setItem] = useState<AppItem | null>(null)
const list: AppItem[] = []
const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {}
```

All types/interfaces should reside in `src/types/`.

## RULE 6 — Navigation without window.location

```ts
// ❌ BAD
window.location.href = '/dashboard'
<a href="/settings">Settings</a>

// ✅ GOOD
navigate(ROUTES.DASHBOARD)
<Link to={ROUTES.SETTINGS}>Settings</Link>
```

Routes defined in `src/constants/ROUTES.ts`.

## RULE 7 — Folder Structure

Each component and page lives in its own subfolder with the same name. Files inside use the component's name, never `index.tsx`.

```
src/
├── components/
│   ├── UserProfile/
│   │   ├── UserProfile.tsx          ← JSX only
│   │   ├── UserProfile.css          ← styles
│   │   └── UserProfile.hook.ts      ← logic
```

Naming Conventions:
- Component: `PascalCase.tsx`
- Hook: `useName.hook.ts`
- Service: `name.service.ts`
- Constant: `UPPER_SNAKE_CASE.ts`
- Types: `entity.types.ts`

## RULE 8 — Import Order

```ts
// 1. React and external libraries
// 2. Internal components
// 3. Hooks
// 4. Services
// 5. Constants and types
// 6. CSS
```

## RULE 9 — Unique Keys in Lists

```tsx
// ❌ BAD — using index as key for dynamic list
{items.map((item, index) => <Item key={index} data={item} />)}

// ✅ GOOD — using unique ID
{items.map((item) => <Item key={item.id} data={item} />)}
```
