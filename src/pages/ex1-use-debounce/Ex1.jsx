import {useState, useEffect} from 'react';
import './styles.css';

// Implement useDebounce hook here
function useDebounce(value, delay) {
  // Your code here
  const [debouncedValue, setDebouncedValue] = useState(value);

  useEffect(() => {
    const timeout = setTimeout(() => {
      setDebouncedValue(value);
    }, delay);

    return () => clearTimeout(timeout);
  }, [value, delay]);
  return debouncedValue; // Replace with debounced value
}

export default function Ex1() {
  const [searchTerm, setSearchTerm] = useState('');
  const debouncedSearchTerm = useDebounce(searchTerm, 500);

  return (
    <div className="app">
      <h1>useDebounce Hook</h1>

      <div className="search-container">
        <input
          type="text"
          placeholder="Type to search..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="search-input"
        />
      </div>

      <div className="values">
        <div className="value-box">
          <strong>Input Value:</strong>
          <span>{searchTerm || '(empty)'}</span>
        </div>
        <div className="value-box">
          <strong>Debounced Value:</strong>
          <span>{debouncedSearchTerm || '(empty)'}</span>
        </div>
      </div>
    </div>
  );
}
