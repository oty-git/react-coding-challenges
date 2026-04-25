import {useReducer, useEffect, useCallback} from 'react';
import './styles.css';

const LIMIT = 6;

const ACTIONS = {
  FETCH_START: 'FETCH_START',
  FETCH_SUCCESS: 'FETCH_SUCCESS',
  FETCH_ERROR: 'FETCH_ERROR',
} as const;

// TODO: визначити типи State, Action та ApiResponse
type Status = 'idle' | 'loading' | 'error' | 'success';

interface Product {
  id: number;
  title: string;
  price: number;
  thumbnail: string;
}

interface ApiResponse {
  products: Product[];
  total: number;
}

interface State {
  items: Product[];
  status: Status;
  skip: number;
  hasMore: boolean;
}

type Action =
  | {type: typeof ACTIONS.FETCH_START}
  | {type: typeof ACTIONS.FETCH_SUCCESS; payload: ApiResponse}
  | {type: typeof ACTIONS.FETCH_ERROR};

// TODO: визначити initialState
const initialState: State = {
  items: [],
  status: 'idle',
  skip: 0,
  hasMore: true,
};

// TODO: реалізувати reducer з екшенами FETCH_START, FETCH_SUCCESS, FETCH_ERROR
// FETCH_SUCCESS: дописати нові items до існуючих, оновити skip та hasMore
function reducer(state: State, action: Action): State {
  switch (action.type) {
    case ACTIONS.FETCH_START:
      return {...state, status: 'loading'};
    case ACTIONS.FETCH_SUCCESS: {
      const newItems = action.payload.products;
      const allItems = [...state.items, ...newItems];
      return {
        ...state,
        items: allItems,
        status: 'success',
        skip: state.skip + newItems.length,
        hasMore: allItems.length < action.payload.total,
      };
    }
    case ACTIONS.FETCH_ERROR:
      return {...state, status: 'error'};
    default:
      return state;
  }
}

export default function Ex7() {
  // TODO: ініціалізувати useReducer(reducer, initialState)

  // TODO: реалізувати fetchMore:
  // 1. dispatch FETCH_START
  // 2. fetch з поточним skip та LIMIT — https://dummyjson.com/products?limit=6&skip=0
  // 3. dispatch FETCH_SUCCESS або FETCH_ERROR
  // 4. обгорнути у useCallback([skip])

  // TODO: викликати fetchMore один раз при першому рендері через useEffect

  const [state, dispatch] = useReducer(reducer, initialState);

  const fetchMore = useCallback(async (signal?: AbortSignal) => {
    dispatch({type: ACTIONS.FETCH_START});
    try {
      const res = await fetch(`https://dummyjson.com/products?limit=${LIMIT}&skip=${state.skip}`, {signal});

      if (!res.ok) {
        throw new Error('Can not fetch products');
      }

      const products = await res.json();
      dispatch({type: ACTIONS.FETCH_SUCCESS, payload: products});
    } catch (error: unknown) {
      if (error instanceof DOMException && error.name === 'AbortError') return;
      console.error(error instanceof Error ? error.message : 'Unknown error');
      dispatch({type: ACTIONS.FETCH_ERROR});
    }
  }, [state.skip]);

  useEffect(() => {
    const controller = new AbortController();
    fetchMore(controller.signal);
    return () => controller.abort();
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <div className="app">
      <h1>Pagination — Load More</h1>

      <div className="grid">
        {state.items.map((item) => (
          <ProductCard key={item.id} {...item} />
        ))}
      </div>

      {state.status === 'loading' && <p className="status">Loading...</p>}
      {state.status === 'error' && <p className="status error">Something went wrong.</p>}

      {state.hasMore && state.status !== 'loading' && (
        <button className="btn-load-more" onClick={() => fetchMore()}>Load More</button>
      )}
      {!state.hasMore && <p className="status">No more items.</p>}
    </div>
  );
}

function ProductCard({title, price, thumbnail}: Product) {
  return (
    <div className="card">
      <img src={thumbnail} alt={title} />
      <div className="card-body">
        <h3>{title}</h3>
        <p>${price}</p>
      </div>
    </div>
  );
}
