import React, { useState } from "react";

const Counter = () => {
  const [count, setCount] = useState(1);

  const increment = () => setCount(count + 1);
  const decrement = () => {
    if (count > 1) setCount(count - 1);
  };

  return (
    <div className="flex items-center border rounded-full w-25 mt-1 justify-between px-3">
     
      <button
        onClick={decrement}
        className="text-xl font-bold text-gray-700 hover:text-black"
      >
        −
      </button>

      
      <span className="text-lg font-medium">{count}</span>

     
      <button
        onClick={increment}
        className="text-xl font-bold text-gray-700 hover:text-black"
      >
        +
      </button>
    </div>
  );
};

export default Counter;
