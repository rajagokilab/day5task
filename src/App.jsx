// App.jsx
import React from "react";
import TaskList from "./components/TaskList";

const App = () => {
  const tasks = [
    "Learn React Basics",
    "Build a To-Do App",
    "Read a React Tutorial",
    "Practice JSX and Props",
  ];

  return (
    <div>
      <TaskList tasks={tasks} />
    </div>
  );
};

export default App;
