import {createBrowserRouter} from 'react-router-dom';
import App from './App';
import Home from './pages/Home';
import Ex1UseDebounce from './pages/ex1-use-debounce/Ex1';
import Ex2ControlledVsUncontrolled from './pages/ex2-controlled-vs-uncontrolled/Ex2';
import Ex3DebouncedSearch from './pages/ex3-debounced-search/Ex3';
import Ex4UseToggle from './pages/ex4-use-toggle/Ex4';
import Ex5UseHover from './pages/ex5-use-hover/Ex5';
import Ex6ForwardRef from './pages/ex6-forward-ref/Ex6';
import Ex7Pagination from './pages/ex7-pagination/Ex7';
// import Ex8MultiStepForm from './pages/Task3';
// import Ex9UseFetch from './pages/Task4';
// import Ex10ProductFilter from './pages/ProductFilterApp';

export const router = createBrowserRouter([
  {
    path: '/',
    element: <App />,
    children: [
      {index: true, element: <Home />},
      {path: 'ex1', element: <Ex1UseDebounce />},
      {path: 'ex2', element: <Ex2ControlledVsUncontrolled />},
      {path: 'ex3', element: <Ex3DebouncedSearch />},
      {path: 'ex4', element: <Ex4UseToggle />},
      {path: 'ex5', element: <Ex5UseHover />},
      {path: 'ex6', element: <Ex6ForwardRef />},
      {path: 'ex7', element: <Ex7Pagination />},
      // {path: 'ex8', element: <Ex8MultiStepForm />},
      // {path: 'ex9', element: <Ex9UseFetch />},
      // {path: 'ex10', element: <Ex10ProductFilter />},
      // {path: 'ex11', element: <Ex11Modal />},
      // {path: 'ex12', element: <Ex12Timer />},
      // {path: 'ex13', element: <Ex13EffectVsLayout />},
      // {path: 'ex14', element: <Ex14InfiniteScroll />},
      // {path: 'ex15', element: <Ex15Accordion />},
    ],
  },
]);
