import { useState } from "react";

function BrokenCounter() {
  const [count, setCount] = useState(0);

  function increase() {
    setCount(count + 1);
  }

  return (
    <div className="bug-box">
      <h4>BrokenCounter.jsx</h4>
      <p>Count: {count}</p>
      {/* BUG: Calling increase() immediately during render! */}
      <button className="action-btn" onClick={increase()}>
        Increase
      </button>
    </div>
  );
}

export default BrokenCounter;
