# forwardRef + useImperativeHandle

Створіть компонент `CustomInput`, який прокидає ref від батька і відкриває кастомне API через `useImperativeHandle`.

## Вимоги

- Компонент `CustomInput` приймає props і зовнішній ref через `forwardRef`
- Батьківський компонент керує `CustomInput` через ref: викликає `focus()` і `clear()`
- `useImperativeHandle` обмежує що батько бачить через ref — тільки два методи, не весь DOM-вузол
- Продемонструвати різницю: без `useImperativeHandle` батько мав би прямий доступ до DOM

## Критерії прийомки

- `CustomInput` обгорнутий у `forwardRef`
- `useImperativeHandle` відкриває тільки `{ focus, clear }`
- Батько тримає `inputRef = useRef()` і викликає `inputRef.current.focus()` / `inputRef.current.clear()`
- Дві кнопки в батьку: "Focus" і "Clear" — керують інпутом через ref
- Прямий доступ до DOM-вузла з батька неможливий (тільки через відкрите API)
