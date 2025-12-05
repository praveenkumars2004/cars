import React, { useState } from 'react';

function CounterApp() {
  const [count, setCount] = useState(0);
  const [isResetPressed, setIsResetPressed] = useState(false);

  const increment = () => setCount(count + 1);
  const decrement = () => setCount(count - 1);
  const reset = () => setCount(0);

  return (
    <div style={{ textAlign: 'center', marginTop: '50px' }}>
      <h1>Count: {count}</h1>

      <div style={{ marginBottom: '20px' }}>
        <button
          onClick={increment}
          style={buttonStyle('#28a745')}
        >
           Increment
        </button>

        <button
          onClick={decrement}
          style={buttonStyle('#dc3545')}
        >
           Decrement
        </button>

        <button
          onClick={reset}
          onMouseDown={() => setIsResetPressed(true)}
          onMouseUp={() => setIsResetPressed(false)}
          onTouchStart={() => setIsResetPressed(true)}
          onTouchEnd={() => setIsResetPressed(false)}
          style={buttonStyle(isResetPressed ? '#ffc107' : '#007bff')}
        >
           Reset
        </button>
      </div>
    </div>
  );
}

const buttonStyle = (bgColor) => ({
  padding: '10px 20px',
  margin: '0 10px',
  backgroundColor: bgColor,
  color: '#fff',
  border: 'none',
  borderRadius: '8px',
  cursor: 'pointer',
  fontSize: '16px',
  transition: 'background-color 0.2s ease'
});

export default CounterApp;