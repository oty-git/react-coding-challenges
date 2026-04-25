# useHover Hook

Створіть custom hook `useHover` для відстеження наведення курсора на елемент.

## Вимоги

- Реалізувати хук `useHover()`, який повертає `[ref, isHovered]`
- `ref` прикріплюється до DOM-елемента
- `isHovered` — `true` коли курсор знаходиться над елементом
- Підписка на події відбувається через `useEffect`
- Продемонструвати роботу: елемент змінює вигляд при hover

## Критерії прийомки

- `useHover` повертає `[RefObject, boolean]`
- Використовується `useRef` для DOM-посилання
- Використовується `useEffect` для підписки на `mouseenter` і `mouseleave`
- Cleanup функція видаляє event listeners при розмонтуванні
- `isHovered` коректно відображає поточний стан hover
