import React, { useState, useEffect } from "react";
import "../styles/todo.css";

function Todo() {
  const [tasks, setTasks] = useState(() => {
    const saved = localStorage.getItem("tasks");
    return saved ? JSON.parse(saved) : [];
  });
  const [input, setInput] = useState("");

  // Save to localStorage whenever tasks change
  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  const addTask = () => {
    if (!input.trim()) return;
    const newTask = { id: Date.now(), text: input, completed: false };
    setTasks([...tasks, newTask]);
    setInput("");
  };

  const toggleTask = (id) => {
    setTasks(tasks.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t)));
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter((t) => t.id !== id));
  };

  return (
    <section id="todo" className="card">
      <h2 className="section-title"> Task List</h2>

      <div className="todo-input-row">
        <input
          type="text"
          placeholder="Add a new task..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && addTask()}
          className="todo-input"
        />
        <button onClick={addTask} className="btn-green">Add</button>
      </div>

      <ul className="task-list">
        {tasks.length === 0 && <p className="empty-msg">No tasks yet. Add one! ✨</p>}
        {tasks.map((task) => (
          <li key={task.id} className={`task-item ${task.completed ? "done" : ""}`}>
            <span onClick={() => toggleTask(task.id)} className="task-text">
              {task.completed ? "✅" : "⬜"} {task.text}
            </span>
            <button onClick={() => deleteTask(task.id)} className="delete-btn">🗑</button>
          </li>
        ))}
      </ul>
    </section>
  );
}

export default Todo;