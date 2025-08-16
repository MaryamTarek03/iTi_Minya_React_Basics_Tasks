/*
02 - Counter App

-- Q1: Which React hook would you use to store the number?
useState is perfect for this since i use a function component

-- Q2: How do you update the value when the button is clicked
I call the setCount function with the new value, and call it inside the onClick handler inside button
*/

import { useEffect, useState } from "react";

const Counter = () => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    console.log(`Count is ${count}`);
  }, [count]);

  return (
    <button onClick={() => setCount((count) => count + 1)}>
      count is {count}
    </button>
  );
};

export default Counter;
