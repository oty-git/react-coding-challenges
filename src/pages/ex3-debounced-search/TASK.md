# Debounced Search (з API + TypeScript)

Розширена версія Ex1. Реалізуйте пошук продуктів з debounce, fetch та обробкою станів.

## Вимоги

- Визначити тип `Product` (id, title, price)
- Реалізувати хук `useDebounce<T>(value, delay)` з generic
- Fetch до `https://dummyjson.com/products/search?q=<query>` з `AbortController`
- Обробляти стани: `idle | loading | error | success`
- Відображати список продуктів (назва + ціна)
- Fetch запускається лише коли `debouncedQuery` не порожній

## Критерії прийомки

- `useDebounce` generic — приймає `<T>`, повертає `T`
- `AbortController` — cleanup в `useEffect` через `controller.abort()`
- `AbortError` ігнорується у catch
- Стан `loading` показується під час запиту
- Стан `error` показується при помилці мережі
- Порожній результат показує повідомлення "Нічого не знайдено"
- API повертає `{ products: Product[] }`
