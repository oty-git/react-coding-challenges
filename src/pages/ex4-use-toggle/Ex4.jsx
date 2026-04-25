import {useCallback, useState} from 'react';
import './styles.css';

// Implement useToggle hook here
function useToggle(initialValue = false) {
  // Your code here
  const [value, setValue] = useState(initialValue);
  const toggle = useCallback(() => {
    setValue((prev) => !prev);
  }, []);
  return [value, toggle];
}

export default function Ex4() {
  const [isVisible, toggle] = useToggle(false);

  return (
    <div className="app">
      <h1>useToggle Hook</h1>

      <button onClick={toggle} className="toggle-btn">
        {isVisible ? 'Сховати' : 'Показати'} контент
      </button>

      {isVisible && (
        <div className="content-box">
          <p>Цей блок перемикається через useToggle!</p>
        </div>
      )}

      <div className="state-display">
        <strong>Поточний стан:</strong>
        <span className={isVisible ? 'state-true' : 'state-false'}>{String(isVisible)}</span>
      </div>
    </div>
  );
}
