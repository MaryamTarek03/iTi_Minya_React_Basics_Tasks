import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";
import Logo from "./components/logo";
import TaskContainer from "./components/TaskContainer";
import Greet from "./tasks/01-greet";
import Counter from "./tasks/02-counter";
import ColorChanger from "./tasks/03-color-changer";
import LiveTyping from "./tasks/04-live-typing";
import TodoList from "./tasks/05-todo-list";
import ShowHideText from "./tasks/06-show-hide-text";
import DynamicListRendering from "./tasks/07-dynamic-list-rendering";

function App() {
  return (
    <>
      <div>
        <Logo href="https://vite.dev" src={viteLogo} alt="Vite logo" />
        <Logo
          href="https://react.dev"
          src={reactLogo}
          alt="React logo"
          classes="react"
        />
      </div>

      <h1 style={{ textAlign: "center", color: "#2c5aa0", margin: "30px 0" }}>
        React Basics Exercises
      </h1>

      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: "40px",
          maxWidth: "800px",
          margin: "0 auto",
          padding: "20px",
        }}
      >
        {/* Task 1: Hello Your Name */}
        <TaskContainer title="Task 1: Hello, Your Name">
          <Greet name="Maryam" />
        </TaskContainer>

        {/* Task 2: Counter App */}
        <TaskContainer title="Task 2: Counter App">
          <Counter />
        </TaskContainer>

        {/* Task 3: Color Changer */}
        <TaskContainer title="Task 3: Color Changer">
          <ColorChanger />
        </TaskContainer>

        {/* Task 4: Live Typing */}
        <TaskContainer title="Task 4: Live Typing">
          <LiveTyping />
        </TaskContainer>

        {/* Task 5: To-Do List */}
        <TaskContainer title="Task 5: To-Do List">
          <TodoList />
        </TaskContainer>

        {/* Task 6: Show/Hide Text */}
        <TaskContainer title="Task 6: Show/Hide Text">
          <ShowHideText />
        </TaskContainer>

        {/* Task 7: Dynamic List Rendering */}
        <TaskContainer title="Task 7: Dynamic List Rendering">
          <DynamicListRendering />
        </TaskContainer>
      </div>

      <p
        style={{ textAlign: "center", marginTop: "40px" }}
        className="read-the-docs"
      >
        Click on the Vite and React logos to learn more
      </p>
    </>
  );
}

export default App;
