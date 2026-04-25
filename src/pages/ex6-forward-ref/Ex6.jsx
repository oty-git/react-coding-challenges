import {forwardRef, useImperativeHandle, useRef} from 'react';
// TODO: import forwardRef, useImperativeHandle, useRef
import './styles.css';

// TODO: wrap in forwardRef so parent can pass a ref
// TODO: inside — create internal inputRef
// TODO: useImperativeHandle to expose only { focus, clear }
const CustomInput = forwardRef((props, ref) => {
  const inputRef = useRef(null);

  useImperativeHandle(ref, () => ({
    focus: () => inputRef.current?.focus(),
    clear: () => {
      inputRef.current.value = '';
    },
    // TODO: додати кастомний метод selectAll — focus + select всього тексту
    selectAll: () => {
      inputRef.current?.focus();
      inputRef.current?.select();
    },
  }));

  return <input ref={inputRef} className="custom-input" {...props} />;
});

CustomInput.displayName = 'CustomInput';

export default function Ex6() {
  // TODO: create inputRef and attach to CustomInput
  const inputRef = useRef(null);

  return (
    <div className="app">
      <h1>forwardRef + useImperativeHandle</h1>

      <div className="input-wrapper">
        <CustomInput ref={inputRef} placeholder="Керований через ref..." />
      </div>

      <div className="controls">
        {/* TODO: Focus button — викликає inputRef.current.focus() */}
        <button onClick={() => inputRef.current?.focus()} className="btn btn-focus">
          Focus
        </button>
        {/* TODO: Clear button — викликає inputRef.current.clear() */}
        <button onClick={() => inputRef.current?.clear()} className="btn btn-clear">
          Clear
        </button>
        {/* TODO: Select All button — викликає кастомний метод inputRef.current.selectAll() */}
        <button onClick={() => inputRef.current?.selectAll()} className="btn btn-focus">
          Select All
        </button>
      </div>
    </div>
  );
}
