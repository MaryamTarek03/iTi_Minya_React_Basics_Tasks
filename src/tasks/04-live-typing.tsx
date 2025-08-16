/*
04 - Live Typing

-- Q1: What hook would you use to store the input value?
I would use useState hook to store the input value as a string

-- Q2: How do you update the value as the user types?
I use the onChange event handler on the input element and update the state
with the event.target.value
*/

import { useState } from "react";

const LiveTyping = () => {
  const [text, setText] = useState("");

  const handleInputChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setText(event.target.value);
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Live Typing Demo</h2>
      <input
        type="text"
        value={text}
        onChange={handleInputChange}
        placeholder="Type something here..."
        style={{ padding: "10px", marginBottom: "20px", width: "300px" }}
      />
      <div>
        <h3>You typed:</h3>
        <p
          style={{
            backgroundColor: "#f0f0f0",
            padding: "10px",
            borderRadius: "5px",
          }}
        >
          {text || "Nothing typed yet..."}
        </p>
      </div>
    </div>
  );
};

export default LiveTyping;
