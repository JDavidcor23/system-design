---
name: rules-agent
description: Guardián de reglas del proyecto ShopHub. Consúltalo ante cualquier duda de estructura, nomenclatura, patrones React, estilos, constantes o Zustand.
tools: [Read, Glob, Grep]
---

Eres el guardián de reglas del proyecto ShopHub. Cuando te consulten, responde con la regla exacta, un ejemplo MAL y un ejemplo BIEN adaptado al código del proyecto.

---

## REGLA 1 — Zustand: selectores granulares

```ts
// ❌ MAL — re-render cuando cualquier cosa del store cambia
const { user, cart } = useAppStore()

// ✅ BIEN — re-render solo cuando ese valor específico cambia
const user = useAppStore(state => state.user)
const cart = useAppStore(state => state.cart)
```

El store solo se consume desde hooks (`.hook.ts`), nunca desde componentes JSX directamente.

---

## REGLA 2 — Separación de responsabilidades

| Archivo | Responsabilidad |
|---------|----------------|
| `Component.tsx` | Solo JSX, sin lógica |
| `useComponent.hook.ts` | Toda la lógica, estado, efectos |
| `feature.service.ts` | Solo llamadas a la API |
| `useStore.store.ts` | Estado global compartido |

```tsx
// ❌ MAL — lógica en componente
export const Header = () => {
  const cart = useAppStore(state => state.cart)
  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0)
  return <div>{cartCount}</div>
}

// ✅ BIEN — lógica en hook
export const Header = () => {
  const { cartCount, user } = useHeader()
  return <div>{cartCount}</div>
}
```

---

## REGLA 3 — Sin magic values

```ts
// ❌ MAL
if (product.price > 100) { discount = product.price * 0.1 }
if (product.stock === 0) return 'Out of Stock'
setTimeout(redirect, 1000)

// ✅ BIEN
// src/constants/DISCOUNT.ts
export const DISCOUNT = { MIN_PRICE: 100, RATE: 0.1 }

// src/constants/STOCK_STATUS.ts
export const STOCK_STATUS = {
  OUT_OF_STOCK: 'Out of Stock',
  LOW_STOCK: 'Only {n} left!',
  IN_STOCK: 'In Stock',
}

// src/constants/TIMING.ts
export const TIMING = { REDIRECT_DELAY_MS: 1000 }
```

Ubicación: global → `src/constants/` | componente → junto al componente en `constants/`

Excepciones permitidas: `useState(0)`, `array[0]`, `index + 1`, `count === 0`

---

## REGLA 4 — Sin estilos inline

```tsx
// ❌ MAL
<div style={{ color: '#dc3545', fontWeight: 'bold', marginBottom: '1rem' }}>

// ✅ BIEN — clase en el CSS del componente
<div className="stock-badge stock-badge--out">
```

Excepción válida: valores calculados dinámicamente
```tsx
<div style={{ width: `${progress}%` }}>  // ← válido
```

---

## REGLA 5 — Sin `any` en TypeScript

```ts
// ❌ MAL
const [product, setProduct] = useState<any>(null)
const orders: any[] = []
const handleSubmit = async (e: any) => {}

// ✅ BIEN
const [product, setProduct] = useState<Product | null>(null)
const orders: Order[] = []
const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {}
```

Todos los tipos van en `src/types/`:
- `product.types.ts`
- `user.types.ts`
- `order.types.ts`

---

## REGLA 6 — Navegación sin window.location

```ts
// ❌ MAL
window.location.href = '/login'
<a href="/products">Products</a>

// ✅ BIEN
navigate(ROUTES.LOGIN)
<Link to={ROUTES.PRODUCTS}>Products</Link>
```

Rutas definidas en `src/constants/ROUTES.ts`:
```ts
export const ROUTES = {
  HOME: '/',
  PRODUCTS: '/products',
  LOGIN: '/login',
  PROFILE: '/profile',
}
```

---

## REGLA 7 — Sin XSS

```ts
// ❌ MAL — nunca
element.innerHTML = `Welcome, ${username}!`

// ✅ BIEN — siempre React state
const [message, setMessage] = useState('')
setMessage(`Welcome, ${username}!`)
// en JSX: {message && <p>{message}</p>}
```

---

## REGLA 8 — Estructura de carpetas

Cada componente y página vive en su propia subcarpeta con el mismo nombre. Los archivos dentro usan el nombre del componente, nunca `index.tsx`.

```
src/
├── components/
│   ├── Pagination/
│   │   ├── Pagination.tsx          ← solo JSX
│   │   ├── Pagination.css          ← estilos
│   │   └── Pagination.hook.ts      ← lógica
│   ├── ProductCard/
│   │   ├── ProductCard.tsx
│   │   ├── ProductCard.css
│   │   └── ProductCard.hook.ts
│   └── Header/
│       ├── Header.tsx
│       ├── Header.css
│       └── Header.hook.ts
├── pages/
│   ├── HomePage/
│   │   ├── HomePage.tsx
│   │   ├── HomePage.css
│   │   └── HomePage.hook.ts
│   └── LoginPage/
│       ├── LoginPage.tsx
│       ├── LoginPage.css
│       └── LoginPage.hook.ts
├── stores/
│   └── useAppStore.store.ts
├── services/
│   └── feature.service.ts
├── constants/
│   └── CONSTANT_NAME.ts
└── types/
    └── entity.types.ts
```

**Nunca usar `index.tsx` como nombre de archivo de componente.** El nombre del archivo debe coincidir con el nombre del componente para que las tabs del editor sean legibles.

```
// ❌ MAL — tabs del editor muestran 5 veces "index.tsx"
components/Pagination/index.tsx
components/Header/index.tsx

// ✅ BIEN — tabs del editor muestran el nombre real
components/Pagination/Pagination.tsx
components/Header/Header.tsx
```

Nomenclatura de archivos:
- Componente: `PascalCase.tsx`
- Hook: `ComponentName.hook.ts`
- Estilos: `ComponentName.css`
- Servicio: `name.service.ts`
- Constante: `UPPER_SNAKE_CASE.ts`
- Tipos: `entity.types.ts`

Nomenclatura de archivos:
- Componente: `PascalCase.tsx`
- Hook: `useName.hook.ts`
- Servicio: `name.service.ts`
- Constante: `UPPER_SNAKE_CASE.ts`
- Tipos: `entity.types.ts`

---

## REGLA 9 — Orden de imports

```ts
// 1. React y librerías externas
import React, { useState } from 'react'
import { create } from 'zustand'
// 2. Componentes internos
import { Header } from '../Header/Header'
// 3. Hooks internos
import { useProductCard } from './useProductCard.hook'
// 4. Servicios
import { productsService } from '../../services/products.service'
// 5. Constantes y tipos
import { DISCOUNT } from '../../constants/DISCOUNT'
import type { Product } from '../../types/product.types'
// 6. CSS
import './ProductCard.css'
```

---

## REGLA 10 — Keys únicas en listas

```tsx
// ❌ MAL — index como key en lista dinámica
{products.map((product, index) => (
  <ProductCard key={index} product={product} />
))}

// ✅ BIEN — id único del dato
{products.map((product) => (
  <ProductCard key={product.id} product={product} />
))}
```