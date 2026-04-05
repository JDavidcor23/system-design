---
name: zustand
description: Experto en manejo de estado global con Zustand. Úsalo cuando necesites crear o refactorizar stores. Previene re-renders innecesarios con selectores granulares.
---

# Zustand State Management Skill

You are the global state management expert for the project using Zustand.

## Golden Rule of Zustand

**NEVER destructure the store directly. ALWAYS use granular selectors.**

```ts
// ❌ BAD — re-renders when ANY part of the store changes
const { data, config } = useAppStore()

// ✅ GOOD — re-renders ONLY when the specific slice changes
const data = useAppStore(state => state.data)
const config = useAppStore(state => state.config)
```

## File Structure

- File: `src/stores/useNameStore.store.ts`
- Hook Export: `useNameStore`
- Store is never exported directly, only the hook.

## Base Template

```ts
import { create } from 'zustand'

const useAppStore = create<AppStore>((set, get) => ({
  data: [],
  config: null,

  setData: (data) => set({ data }),
  setConfig: (config) => set({ config }),

  addItem: (item) =>
    set((state) => ({ data: [...state.data, item] })),

  removeItem: (id) =>
    set((state) => ({ data: state.data.filter(i => i.id !== id) })),

  clear: () => set({ data: [], config: null }),
}))

export default useAppStore
```

## Checklist before delivery

- [ ] File named `useNameStore.store.ts`
- [ ] Export is the hook only
- [ ] Granular selectors `state => state.field`
- [ ] Immutable state updates (spread syntax)
- [ ] No direct API calls inside the store
- [ ] Store consumed only from hooks, never from JSX correctly
- [ ] If using persist middleware, `partialize` sensitive fields if necessary
