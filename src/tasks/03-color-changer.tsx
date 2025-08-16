/*
03 - Color Changer

-- Q1: How can you store the current color?
I can use useState hook to store the current color as a string

-- Q2: How do you select a random color from an array?
I can create an array of colors and use Math.random() with Math.floor() 
to get a random index from the array
*/

import { useState } from "react";

const ColorChanger = () => {
  const colors = [
    "red",
    "blue",
    "green",
    "yellow",
    "purple",
    "orange",
    "pink",
    "cyan",
  ];
  const [backgroundColor, setBackgroundColor] = useState("white");

  const changeColor = () => {
    const randomIndex = Math.floor(Math.random() * colors.length);
    const randomColor = colors[randomIndex];
    setBackgroundColor(randomColor);
  };

  return (
    <div
      style={{
        backgroundColor: backgroundColor,
        padding: "20px",
        minHeight: "200px",
        textAlign: "center",
      }}
    >
      <h2>Current color: {backgroundColor}</h2>
      <button onClick={changeColor}>Change Background Color</button>
    </div>
  );
};

export default ColorChanger;
