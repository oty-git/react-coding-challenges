# Pagination — Load More

Реалізуйте компонент із завантаженням даних по частинах через кнопку "Load More".

## Вимоги

- Використати `useReducer` для управління станом (items, status, skip, hasMore)
- При першому рендері — автоматично завантажити перший батч
- Кнопка "Load More" — дозавантажує наступні елементи і **дописує** їх до списку
- Показувати стан `loading` під час запиту
- Показувати стан `error` якщо запит провалився
- Приховати кнопку коли більше немає елементів (`hasMore: false`)

## API

```
GET https://dummyjson.com/products?limit=6&skip=0
GET https://dummyjson.com/products?limit=6&skip=6
...
```

Відповідь: `{ products: [...], total: 194, skip: 0, limit: 6 }`

## Критерії прийомки

- `useReducer` з екшенами `FETCH_START`, `FETCH_SUCCESS`, `FETCH_ERROR`
- `items` — акумулюються (append), не замінюються
- `hasMore` обчислюється з `total` та поточного `skip`
- `fetchMore` обгорнутий у `useCallback`
- Кнопка "Load More" не дублює запит під час `loading`
