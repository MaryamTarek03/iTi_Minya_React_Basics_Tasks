/*
05 - To-Do List

-- Q1: How do you store multiple tasks?
I can use useState with an array to store multiple tasks

-- Q2: How can you add a new task without overwriting the existing ones?
I can use the spread operator (...) to create a new array that includes
all existing tasks plus the new one
*/

import { useState } from "react";

type Task = {
  id: number;
  text: string;
};

const TodoList = () => {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [inputValue, setInputValue] = useState("");

  const addTask = () => {
    if (inputValue.trim() !== "") {
      const newTask: Task = {
        id: Date.now(), // Simple ID 
        text: inputValue,
      };
      setTasks((prevTasks) => [...prevTasks, newTask]);
      setInputValue(""); // Clear input after adding
    }
  };

  const handleInputChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setInputValue(event.target.value);
  };

  const handleKeyPress = (event: React.KeyboardEvent<HTMLInputElement>) => {
    if (event.key === "Enter") {
      addTask();
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>To-Do List</h2>
      <div style={{ marginBottom: "20px" }}>
        <input
          type="text"
          value={inputValue}
          onChange={handleInputChange}
          onKeyUp={handleKeyPress}
          placeholder="Enter a new task..."
          style={{ padding: "10px", marginRight: "10px", width: "250px" }}
        />
        <button onClick={addTask} style={{ padding: "10px" }}>
          Add Task
        </button>
      </div>

      <div>
        <h3>Tasks ({tasks.length}):</h3>
        {tasks.length === 0 ? (
          <p>No tasks yet. Add one above!</p>
        ) : (
          <ul style={{ listStyle: "none", padding: 0 }}>
            {tasks.map((task) => (
              <li
                key={task.id}
                style={{
                  backgroundColor: "#f0f0f0",
                  padding: "10px",
                  margin: "5px 0",
                  borderRadius: "5px",
                }}
              >
                {task.text}
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
};

export default TodoList;
