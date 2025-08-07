import React, { useState, useEffect } from 'react';
import { store } from '../store/store.js';

export function ReactCounter() {
  const [count, setCount] = useState(store.getState().count);

  useEffect(() => {
    const unsubscribe = store.subscribe(state => setCount(state.count));
    return unsubscribe;
  }, []);

  return (
    <div style={{ border: '2px solid #61dafb', padding: '20px', margin: '10px' }}>
      <h2>⚛️ React Component</h2>
      <p>Count: {count}</p>
      <button onClick={() => store.increment()}>
        Increment from React
      </button>
    </div>
  );
}
