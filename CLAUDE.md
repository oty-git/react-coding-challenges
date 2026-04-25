# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm run dev       # Start Vite dev server with HMR
npm run build     # Type-check (tsc -b) then build optimized bundle
npm run lint      # ESLint across all TypeScript files
npm run preview   # Preview production build locally
```

No test framework is configured — there are no test scripts.

## Project Purpose

Тренувальний майданчик для підготовки до live coding співбесіди на Senior Frontend Developer (Fiverr).
Формат: ~20 хв на задачу, кандидат пише з нуля. Claude — інтерв'юер: мовчить під час роботи, дає фідбек після.

## Architecture

**Stack**: React 18 + TypeScript + Vite 5 + React Router DOM 7  
**Entry**: `index.html` → `src/main.tsx` → `<RouterProvider>` → `<App />` (root layout)

`App.tsx` — вертикальний `<nav>` зліва + `<Outlet>`. `NavItem` використовує `useMatch` для green background на всю `<li>`.

## Current Route Structure

| Route | Component | Status |
|-------|-----------|--------|
| `/` | `Home` | заглушка |
| `/ex1` | `Ex1UseDebounce` | реалізовано |
| `/ex2` | `Ex2ControlledVsUncontrolled` | реалізовано |
| `/ex3` | `Ex3DebouncedSearch` | реалізовано |
| `/ex4` | `Ex4UseToggle` | реалізовано |
| `/ex5` | `Ex5UseHover` | реалізовано |
| `/ex6` | `Ex6ForwardRef` | реалізовано |
| `/ex7` | `Ex7Pagination` | заглушка |
| `/ex8` | `Ex8MultiStepForm` | заглушка |
| `/ex9` | `Ex9UseFetch` | заглушка |
| `/ex10` | `Ex10ProductFilter` | заглушка |

## Exercise Format

Кожна вправа живе в `src/pages/ex{N}-{slug}/`:
```
ex1-use-debounce/
  Ex1.jsx       — скелет з TODO-коментарями + рішення
  TASK.md       — опис задачі, вимоги, критерії прийомки (українською)
  styles.css    — стилі компонента
```
- `.jsx` для Ex1–Ex2, Ex4–Ex6; `.tsx` для Ex3
- TODO-коментарі позначають що треба реалізувати; рішення є у тому ж файлі

## Implemented Exercises

### Ex1 — useDebounce Hook (`/ex1`)
- `useDebounce(value, delay)` реалізований локально у файлі
- UI: інпут + "Input Value" / "Debounced Value" для порівняння

### Ex2 — Controlled vs Uncontrolled (`/ex2`)
- `useState` для controlled, `useRef` для uncontrolled
- TypeScript-версія в коментарях внизу файлу

### Ex3 — Debounced Search (`/ex3`, TypeScript)
- Використовує спільні хуки `useFetch` + `useDebounce`
- `url: null` коли query порожній → `idle` стан
- Всі 4 стани: `idle | loading | error | success`
- API: `https://dummyjson.com/products/search?q=<query>`

### Ex4 — useToggle Hook (`/ex4`)
- `useToggle(initialValue)` → `[value, toggle]`
- `toggle` обгорнутий у `useCallback` для стабільної референції

### Ex5 — useHover Hook (`/ex5`)
- `useHover()` → `[ref, isHovered]`
- `useRef` (не `createRef`), слухачі на `ref.current` (не `window`)
- Cleanup: `removeEventListener` в return useEffect

### Ex6 — forwardRef + useImperativeHandle (`/ex6`)
- `CustomInput` обгорнутий у `forwardRef`
- `useImperativeHandle` відкриває тільки `{ focus, clear, selectAll }`
- `selectAll`: `focus()` + `select()` через внутрішній `inputRef`
- Батько не має прямого доступу до DOM-вузла

## Shared Hooks (`src/hooks/`)

```ts
// use-debounce.ts
export const useDebounce = <T>(value: T, delay: number = 500): T

// use-fetch.ts
type FetchStatus = 'idle' | 'loading' | 'error' | 'success'
export function useFetch<T>(url: string | null): { data: T | null, status: FetchStatus }
// AbortController в useEffect; AbortError ігнорується; url: null → idle
```

## Pending Tasks (заглушки)

| Route | Task | Key Concepts |
|-------|------|-------------|
| `/ex7` | Pagination / Load More | `useReducer`, append items, async state |
| `/ex8` | Multi-step Form | TypeScript union types, controlled form, validation |
| `/ex9` | Custom `useFetch` Hook | Generic hook, `AbortController`, error handling |
| `/ex10` | Product Filter App | `useMemo`, filter + search + sort, component architecture |
| `/ex11` | Modal Component | `createPortal`, click-outside, Escape key |
| `/ex12` | Timer with Controls | `useRef` for `setInterval`, `clearInterval` cleanup |
| `/ex13` | useEffect vs useLayoutEffect | lifecycle order, paint timing, DOM reads |
| `/ex14` | Infinite Scroll with API | `IntersectionObserver`, pagination, `AbortController` |
| `/ex15` | Accordion Component | compound components, `useContext`, `useId` |

Suggested next exercises: **Ex7 — useContext + useReducer**, **Ex8 — useMemo + useCallback**, **Ex9 — Compound Components**.

## TypeScript Configuration

Strict mode is on with additional linting rules: `noUnusedLocals`, `noUnusedParameters`, `noFallthroughCasesInSwitch`, `noUncheckedSideEffectImports`. ESLint enforces `react-hooks/recommended` and `react-refresh` rules. Fix type and lint errors before considering a task complete.

## Notes

- `index.css` має темну тему (`background: #242424`); styles.css вправ — під світлу тему (можливий конфлікт кольорів)
- Ex1, Ex2, Ex4–Ex6 — `.jsx`; Ex3 — `.tsx`
