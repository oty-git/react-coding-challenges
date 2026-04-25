# Interview Prep — Senior FE Live Coding

Тренувальний майданчик для підготовки до live coding співбесіди на позицію Senior Frontend Developer.

Формат: годинна сесія на StackBlitz — задачі з React/JS та побудова застосунку.  
Кожен роут — окрема задача (~20 хв), яку кандидат пише з нуля самостійно.

## Стек

- React 18 + TypeScript
- Vite 5
- React Router DOM 7

## Запуск

```bash
npm install
npm run dev
```

## Задачі

| Роут | Задача | Ключові концепції |
|------|--------|-------------------|
| `/ex1` | useDebounce Hook | `useEffect`, `setTimeout`, cleanup |
| `/ex2` | Controlled vs Uncontrolled | `useState`, `useRef`, DOM refs |
| `/ex3` | Debounced Search | `useFetch`, `AbortController`, async states |
| `/ex4` | useToggle Hook | `useCallback`, generic hook |
| `/ex5` | useHover Hook | `useRef`, `useEffect`, DOM event listeners |
| `/ex6` | forwardRef + useImperativeHandle | `forwardRef`, ref API encapsulation |
| `/ex7` | Pagination / Load More | `useReducer`, async state |
| `/ex8` | Multi-step Form | TypeScript union types, validation |
| `/ex9` | Custom useFetch Hook | Generic hook, `AbortController` |
| `/ex10` | Product Filter App | `useMemo`, filter + search + sort |
| `/ex11` | Modal Component | `createPortal`, click-outside, Escape key |
| `/ex12` | Timer with Controls | `useRef` for `setInterval`, cleanup |
| `/ex13` | useEffect vs useLayoutEffect | lifecycle order, paint timing |
| `/ex14` | Infinite Scroll with API | `IntersectionObserver`, pagination |
| `/ex15` | Accordion Component | compound components, `useContext` |
