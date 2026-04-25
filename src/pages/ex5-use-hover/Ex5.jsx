import {useState, useEffect, useRef} from 'react';
import './styles.css';

// Implement useHover hook here
function useHover() {
  // Your code here:
  // 1. Create ref for the DOM element
  // 2. Create state for isHovered
  // 3. useEffect — subscribe to mouseenter / mouseleave on ref.current
  // 4. Return [ref, isHovered]
  const hoverRef = useRef(null);
  const [isHovered, setIshovered] = useState(false);

  useEffect(() => {
    const eventsList = ['mouseenter', 'mouseleave'];
    const node = hoverRef.current;
    if (!node) return;

    const hoverHandler = (event) => {
      if (event.type === 'mouseenter') setIshovered(true);
      if (event.type === 'mouseleave') setIshovered(false);
    };

    eventsList.forEach((eventName) => {
      node.addEventListener(eventName, hoverHandler);
    });

    return () => {
      eventsList.forEach((eventName) => {
        node.removeEventListener(eventName, hoverHandler);
      });
    };
  }, []);

  return [hoverRef, isHovered];
}

export default function Ex5() {
  const [hoverRef, isHovered] = useHover();

  return (
    <div className="app">
      <h1>useHover Hook</h1>

      <div ref={hoverRef} className={`hover-box ${isHovered ? 'hovered' : ''}`}>
        <p>{isHovered ? '🔥 Hovering!' : 'Наведи курсор'}</p>
      </div>

      <div className="state-display">
        <strong>isHovered:</strong>
        <span className={isHovered ? 'state-true' : 'state-false'}>{String(isHovered)}</span>
      </div>
    </div>
  );
}
