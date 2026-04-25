import {useRef, useState} from 'react';

import './styles.css';

export default function Ex2() {
  // Your code here:
  // 1. Create state for controlled input
  // 2. Create ref for uncontrolled input
  // 3. Implement click handler
  const [stateValue, setStateValue] = useState('');
  const refValue = useRef(null);

  const onClickButton = (e) => {
    e.preventDefault();
    console.log('controlled: ', stateValue /* insert value1 */);
    console.log('uncontrolled: ', refValue.current.value /* insert value2 */);
  };

  return (
    <div className="app">
      <h1>Controlled vs Uncontrolled</h1>
      <form>
        <input
          placeholder="controlled"
          name="controlled"
          type="text"
          value={stateValue}
          onChange={(e) => setStateValue(e.target.value)}
        />
        <input placeholder="uncontrolled" name="uncontrolled" type="text" ref={refValue} />
        <button onClick={onClickButton}>Log to Console</button>
      </form>
    </div>
  );
}

// ─── TypeScript version ───────────────────────────────────────────────────────
//
// import { useRef, useState } from 'react';
//
// export default function Ex2(): JSX.Element {
//   const [stateValue, setStateValue] = useState<string>('');
//   const refValue = useRef<HTMLInputElement>(null);
//
//   const onClickButton = (e: React.MouseEvent<HTMLButtonElement>): void => {
//     e.preventDefault();
//     console.log('controlled: ', stateValue);
//     console.log('uncontrolled: ', refValue.current?.value);
//   };
//   ...
// }
//
// Різниця:
//   useState<string>('')         — явний тип стейту
//   useRef<HTMLInputElement>(null) — типізований DOM-реф (null обов'язковий)
//   refValue.current?.value      — optional chaining, бо current може бути null
//   (e: React.MouseEvent<HTMLButtonElement>) — типізована подія
