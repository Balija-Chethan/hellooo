import React, { useState } from 'react';
import ReactDOM from 'react-dom/client';

// Functional component
function Greeting() {
  // State hook for managing the counter
  const [count, setCount] = useState(0);

  // Event handler for incrementing the counter
  const incrementCount = () => {
    setCount(count + 1);
  };

  return (
    <div>
      <h1>Hello from a React Component!</h1>
      <p>This is a simple example.</p>
      <p>You clicked the button {count} times.</p>
      <button onClick={incrementCount}>Click me!</button>
    </div>
  );
}

// Render the component to the DOM
const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<Greeting />);
