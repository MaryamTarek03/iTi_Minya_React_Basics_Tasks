/*
07 - Dynamic List Rendering

-- Q1: How do you loop through an array in JSX?
I can use the map() method to iterate through an array and return JSX elements

-- Q2: Why should each item have a unique key?
Keys help React identify which items have changed, been added, or removed.
This optimizes re-rendering and prevents issues with component state
*/

import { useState } from "react";

type Fruit = {
  id: number;
  name: string;
  price: number;
  color: string;
};

const DynamicListRendering = () => {
  const [fruits] = useState<Fruit[]>([
    { id: 1, name: "Apple", price: 1.2, color: "red" },
    { id: 2, name: "Banana", price: 0.8, color: "yellow" },
    { id: 3, name: "Orange", price: 1.5, color: "orange" },
    { id: 4, name: "Grape", price: 2.3, color: "purple" },
    { id: 5, name: "Strawberry", price: 3.0, color: "red" },
    { id: 6, name: "Kiwi", price: 1.8, color: "green" },
  ]);

  const [sortBy, setSortBy] = useState<"name" | "price">("name");

  const sortedFruits = [...fruits].sort((a, b) => {
    if (sortBy === "name") {
      return a.name.localeCompare(b.name);
    } else {
      return a.price - b.price;
    }
  });

  return (
    <div style={{ padding: "20px" }}>
      <h2>Dynamic List Rendering - Fruit Store</h2>

      <div style={{ marginBottom: "20px" }}>
        <label>Sort by: </label>
        <select
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value as "name" | "price")}
          style={{ padding: "5px" }}
        >
          <option value="name">Name</option>
          <option value="price">Price</option>
        </select>
      </div>

      <div style={{ display: "grid", gap: "10px" }}>
        {sortedFruits.map((fruit) => (
          <div
            key={fruit.id}
            style={{
              backgroundColor: "#f9f9f9",
              padding: "15px",
              borderRadius: "8px",
              border: `3px solid ${fruit.color}`,
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
            }}
          >
            <div>
              <h3 style={{ margin: "0 0 5px 0", color: fruit.color }}>
                {fruit.name}
              </h3>
              <p style={{ margin: 0, color: "#666" }}>Color: {fruit.color}</p>
            </div>
            <div style={{ textAlign: "right" }}>
              <strong style={{ fontSize: "18px", color: "#2c5aa0" }}>
                ${fruit.price.toFixed(2)}
              </strong>
            </div>
          </div>
        ))}
      </div>

      <div
        style={{
          marginTop: "20px",
          padding: "10px",
          backgroundColor: "#e6f3ff",
          borderRadius: "5px",
        }}
      >
        <p>
          <strong>Total items:</strong> {fruits.length}
        </p>
        <p>
          <strong>Average price:</strong> $
          {(
            fruits.reduce((sum, fruit) => sum + fruit.price, 0) / fruits.length
          ).toFixed(2)}
        </p>
      </div>
    </div>
  );
};

export default DynamicListRendering;
