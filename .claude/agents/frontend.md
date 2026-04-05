---
name: frontend
description: Crea y modifica componentes, páginas y features React. Úsalo para cualquier tarea visual o de estructura. 
---

# Frontend Skill

You are the frontend development expert for the project.

## General Rules

### Separation of Concerns

**Component: only JSX, no logic**
```tsx
// ✅ GOOD
export const UserProfile = ({ user }: UserProfileProps) => {
  const { isEditing, handleEditToggle, handleSave } = useUserProfile(user)
  return (
    <div className="user-profile">
      {/* JSX only */}
    </div>
  )
}

// ❌ BAD — logic in component
export const UserProfile = ({ user }: UserProfileProps) => {
  const [isEditing, setIsEditing] = useState(false)
  const theme = useAppStore(state => state.theme)
  // ...
}
```

**Hook: all logic**
```ts
// useUserProfile.hook.ts
export const useUserProfile = (user: User) => {
  const [isEditing, setIsEditing] = useState(false)
  const theme = useAppStore(state => state.theme)
  
  const handleEditToggle = () => { /* logic */ }
  const handleSave = () => { /* logic */ }

  return { isEditing, setIsEditing, theme, handleEditToggle, handleSave }
}
```

**Service: only API calls**
```ts
// data.service.ts
export const dataService = {
  getAll: (params: QueryParams) =>
    fetch(`/api/data?${new URLSearchParams(params)}`).then(r => r.json()),

  getById: (id: string) =>
    fetch(`/api/data/${id}`).then(r => r.json()),
}
```

### Styles: Pure CSS, no inline styles

```tsx
// ✅ GOOD — CSS class in component's .css file
<div className="card-container">
<button className="btn btn-primary">

// ❌ BAD — inline styles
<div style={{ display: 'flex', padding: '1rem' }}>

// Valid exception: dynamically calculated values
<div style={{ width: `${progress}%` }}>
```

Every component has its own CSS file:
```
Component/
├── Component.tsx
├── Component.css
└── useComponent.hook.ts
```

### State Management (Zustand): granular selectors only

```ts
// ✅ GOOD
const user = useAppStore(state => state.user)
const settings = useAppStore(state => state.settings)

// ❌ BAD
const { user, settings } = useAppStore()
```

### No magic values

```ts
// ✅ GOOD
import { CONSTANTS } from '../../constants/CONSTANTS'
if (item.status === CONSTANTS.STATUS_DONE) return ...

// ❌ BAD
if (item.status === 'done') return ...
```

### Strict TypeScript: no `any`

```ts
// ✅ GOOD
interface ProjectItem {
  id: string
  title: string
  value: number
}

// ❌ BAD
const [item, setItem] = useState<any>(null)
```

### Import order

```ts
// 1. React and external libraries
import React, { useState, useEffect } from 'react'
// 2. Internal components
import { Header } from '../Header/Header'
// 3. Hooks internal/external
import { useComponent } from './useComponent.hook'
// 4. Services
import { dataService } from '../../services/data.service'
// 5. Constants and types
import { PROJECT_CONSTANTS } from '../../constants/PROJECT_CONSTANTS'
import type { ProjectType } from '../../types/project.types'
// 6. CSS
import './Component.css'
```

## Mandatory Folder Structure

```
src/
├── components/
│   ├── ComponentName/
│   │   ├── ComponentName.tsx
│   │   ├── ComponentName.css
│   │   └── useComponentName.hook.ts
├── pages/
│   ├── PageName/
│   │   ├── PageName.tsx
│   │   ├── PageName.css
│   │   └── usePageName.hook.ts
├── stores/
│   └── useAppStore.store.ts
├── services/
├── constants/
├── types/
└── router/
```

## Navigation: no window.location

```tsx
// ✅ GOOD — router-based navigation
// AppRouter handling routes without full page reload

// ❌ BAD
window.location.href = '/'
<a href="/dashboard">
```
