import React from "react";
import "../styles/progress.css";

function Progress({ tasks, studySeconds }) {
  // tasks comes from App (optional); fallback to localStorage
  const savedTasks = JSON.parse(localStorage.getItem("tasks") || "[]");
  const total = savedTasks.length;
  const done = savedTasks.filter((t) => t.completed).length;
  const percent = total === 0 ? 0 : Math.round((done / total) * 100);

  return (
    <section className="card">
      <h2 className="section-title">Daily Progress</h2>

      <div className="progress-stat">
        <span>Tasks Completed</span>
        <span>{done} / {total}</span>
      </div>

      <div className="progress-bar-bg">
        <div className="progress-bar-fill" style={{ width: `${percent}%` }} />
      </div>
      <p className="progress-percent">{percent}% done </p>
    </section>
  );
}

export default Progress;