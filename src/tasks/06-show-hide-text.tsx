/*
06 - Show/Hide Text

-- Q1: What kind of value can track whether text is visible or not?
A boolean value can track visibility - true for visible, false for hidden

-- Q2: How do you conditionally display elements in JSX?
I can use conditional rendering with the logical AND operator (&&) 
or ternary operator (condition ? elementIfTrue : elementIfFalse)
*/

import { useState } from "react";

const ShowHideText = () => {
  const [isVisible, setIsVisible] = useState(true);

  const toggleVisibility = () => {
    setIsVisible((prevVisible) => !prevVisible);
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Show/Hide Text Demo</h2>

      <button
        onClick={toggleVisibility}
        style={{ padding: "10px", marginBottom: "20px" }}
      >
        {isVisible ? "Hide Text" : "Show Text"}
      </button>

      {/* Conditional rendering using logical AND operator */}
      {isVisible && (
        <div
          style={{
            backgroundColor: "#e6f3ff",
            padding: "20px",
            borderRadius: "5px",
            border: "2px solid #0066cc",
          }}
        >
          <h3>🎉 This text can be hidden!</h3>
          <p>
            This is the text that appears and disappears based on the button
            click. You can use conditional rendering in React to show or hide
            elements dynamically.
          </p>
        </div>
      )}

      {/* Alternative: Using ternary operator */}
      <div style={{ marginTop: "20px" }}>
        <p>
          Status:{" "}
          {isVisible ? "Text is currently visible" : "Text is currently hidden"}
        </p>
      </div>
    </div>
  );
};

export default ShowHideText;
