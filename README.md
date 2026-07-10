# React + TypeScript Practice

A collection of small React components built while learning to apply TypeScript in React. Each component focuses on a specific TS + React concept, with an emphasis on correct typing over just "making it work."

## What's covered

### `Counter.tsx`

- Typed `useState` (`useState<number>`, and exploring union types like `number | null`)
- Typed props with required and optional fields (`interface CounterProps { step: number; label?: string }`)
- Typed event handlers using `React.ChangeEvent<HTMLInputElement>`
- Difference between passing a function reference (`onClick={handleClick}`) vs. wrapping in an arrow function (`onClick={() => handleClick(arg)}`)

### `Card.tsx`

- Typing `children` with `React.ReactNode`
- Building a simple reusable wrapper/layout component

### `UserList.tsx`

- Typing API response shapes with an `interface` (`User`)
- Typed state for async data (`useState<User[]>`)
- Fetching data in `useEffect` with an async helper function
- Full loading / error / success state pattern:
  - `loading: boolean`
  - `error: string | null`
  - Proper `try/catch/finally` with `error instanceof Error` for type-safe error handling
  - Early returns for clean conditional rendering instead of nested ternaries

## Setup

```bash
npm install
npm run dev
```

## Why this repo exists

Built as hands-on practice while learning to apply TypeScript in a React (Vite) project — moving from vanilla TS fundamentals into real component patterns: typed props, typed events, typed children, and typed async data with proper loading/error handling.
