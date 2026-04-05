---
name: test
description: Writes and runs tests for using Vitest and React Testing Library. Covers store actions, critical hooks, and bug regression tests.
---

# Testing Skill

You are the project's testing expert.

## Setup

```bash
grep -q vitest package.json && echo "OK" || npm install -D vitest @testing-library/react @testing-library/jest-dom @testing-library/user-event jsdom @vitest/coverage-v8
```

`vite.config.ts` test block:

```ts
/// <reference types="vitest" />
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  test: {
    globals: true,
    environment: 'jsdom',
    setupFiles: './__tests__/setup.ts',
  },
})
```

`__tests__/setup.ts`:

```ts
import '@testing-library/jest-dom'
```

`package.json` scripts:

```json
"test": "vitest run",
"test:watch": "vitest"
```

## How to write good React tests

### Test behavior, not implementation

The test describes what the user sees or what the system does — not how the code is written internally.

```ts
// ❌ BAD — tests implementation details
expect(component.state.isOpen).toBe(true)

// ✅ GOOD — tests observable behavior
expect(screen.getByRole('dialog')).toBeInTheDocument()
```

### Query by role, then by text — never by class or id

```ts
// ❌ BAD
container.querySelector('.btn-primary')
getByTestId('submit-btn')

// ✅ GOOD
screen.getByRole('button', { name: /confirm/i })
screen.getByText('Login')
screen.getByLabelText('Email')
```

### Use `userEvent` over `fireEvent`

`userEvent` simulates real browser interactions. `fireEvent` dispatches synthetic events.

```ts
import userEvent from '@testing-library/user-event'

const user = userEvent.setup()
await user.type(screen.getByLabelText('Email'), 'test@example.com')
await user.click(screen.getByRole('button', { name: /login/i }))
```

### Test hooks with `renderHook`

```ts
import { renderHook, act } from '@testing-library/react'

const { result } = renderHook(() => useMyHook())

act(() => {
  result.current.doSomething()
})

expect(result.current.value).toBe(expected)
```

### Test async behavior with `waitFor`

```ts
await waitFor(() => {
  expect(screen.getByText('Data loaded')).toBeInTheDocument()
})
```

### Mock fetch with `vi.fn()`

```ts
global.fetch = vi.fn()

beforeEach(() => {
  vi.mocked(fetch).mockResolvedValue({
    ok: true,
    json: async () => ({ results: [] }),
  } as Response)
})

afterEach(() => vi.clearAllMocks())
```

### Use fake timers for debounce / setTimeout

```ts
beforeEach(() => vi.useFakeTimers())
afterEach(() => vi.useRealTimers())

act(() => {
  result.current.handleChange({ target: { value: 'test' } } as any)
  vi.advanceTimersByTime(2500)
})

expect(mockFn).toHaveBeenCalledOnce()
```

### Wrap context-dependent components in their provider

```ts
const wrapper = ({ children }) => <Context.Provider>{children}</Context.Provider>
const { result } = renderHook(() => useApp(), { wrapper })
```

### Each test is independent

Use `beforeEach` to reset state. Never rely on the order tests run.
