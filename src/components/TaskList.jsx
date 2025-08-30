// TaskList.jsx
import React from "react";

const TaskList = ({ tasks }) => {
  return (
    <div
      style={{
        maxWidth: "400px",
        margin: "20px auto",
        padding: "20px",
        border: "2px solid #6c757d",
        borderRadius: "12px",
        backgroundColor: "#f8f9fa",
      }}
    >
      <h2 style={{ textAlign: "center", marginBottom: "15px" }}>Task List</h2>
      <ul style={{ listStyleType: "disc", paddingLeft: "20px" }}>
        {tasks.map((task, index) => (
          <li key={index} style={{ marginBottom: "8px" }}>
            {task}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default TaskList;
