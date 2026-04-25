import {NavLink, Outlet, useMatch} from 'react-router-dom';

function NavItem({to, label}: {to: string; label: string}) {
  const isActive = !!useMatch(to);
  return (
    <li style={{background: isActive ? '#38a169' : 'transparent'}}>
      <NavLink
        to={to}
        style={{
          display: 'block',
          padding: '0.5rem 1rem',
          fontWeight: isActive ? 'bold' : 'normal',
          color: isActive ? '#fff' : 'inherit',
        }}
      >
        {label}
      </NavLink>
    </li>
  );
}

const tasks = [
  {to: '/ex1', label: 'Ex 1 — useDebounce'},
  {to: '/ex2', label: 'Ex 2 — Controlled vs Uncontrolled'},
  {to: '/ex3', label: 'Ex 3 — Debounced Search'},
  {to: '/ex4', label: 'Ex 4 — useToggle'},
  {to: '/ex5', label: 'Ex 5 — useHover'},
  {to: '/ex6', label: 'Ex 6 — forwardRef'},
  {to: '/ex7', label: 'Ex 7 — Pagination'},
  // {to: '/ex8', label: 'Ex 8 — Multi-step Form'},
  // {to: '/ex9', label: 'Ex 9 — useFetch Hook'},
  // {to: '/ex10', label: 'Ex 10 — Product Filter'},
  // {to: '/ex11', label: 'Ex 11 — Modal (Portal)'},
  // {to: '/ex12', label: 'Ex 12 — Timer'},
  // {to: '/ex13', label: 'Ex 13 — useEffect vs useLayoutEffect'},
  // {to: '/ex14', label: 'Ex 14 — Infinite Scroll'},
  // {to: '/ex15', label: 'Ex 15 — Accordion'},
];

export default function App() {
  return (
    <div style={{display: 'flex', minHeight: '100vh'}}>
      <nav style={{width: '220px', flexShrink: 0, borderRight: '1px solid #333', padding: '1.5rem 1rem'}}>
        <ul style={{listStyle: 'none', margin: 0, padding: 0, display: 'flex', flexDirection: 'column', gap: '0.5rem'}}>
          {tasks.map(({to, label}) => (
            <NavItem key={to} to={to} label={label} />
          ))}
        </ul>
      </nav>
      <main style={{flex: 1, padding: '2rem', overflowY: 'auto'}}>
        <Outlet />
      </main>
    </div>
  );
}
