import {useState} from 'react';
import {useFetch} from '../../hooks/use-fetch';
import {useDebounce} from '../../hooks/use-debounce';
import './styles.css';

type Product = {
  id: number;
  title: string;
  price: number;
};

interface SearchResponse {
  products: Product[];
}

const BASE_URL = 'https://dummyjson.com/products/search?q=';

export default function Ex3() {
  const [query, setQuery] = useState('');
  const debouncedQuery = useDebounce(query, 500);

  const url = debouncedQuery ? `${BASE_URL}${debouncedQuery}` : null;
  const {data, status} = useFetch<SearchResponse>(url);

  const results = data?.products ?? [];

  return (
    <div className="app">
      <h1>Debounced Search</h1>

      <input
        type="text"
        placeholder="Search products..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        className="search-input"
      />

      {status === 'loading' && <p className="status">Loading...</p>}
      {status === 'error' && <p className="status error">Something went wrong</p>}
      {status === 'success' && results.length === 0 && <p className="status">Нічого не знайдено</p>}

      <ul>
        {results.map((product) => (
          <li key={product.id}>
            <span>{product.title}</span>
            <span className="price">${product.price}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
