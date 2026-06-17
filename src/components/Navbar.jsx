import React from "react";
import "../styles/navbar.css";

function Navbar({ theme, toggleTheme }) {
  return (
    <nav className="navbar">
      <div className="navbar-logo"> StudyRoom</div>
      <div className="navbar-links">
        <a href="#timer">Timer</a>
        <a href="#todo">Tasks</a>
        <a href="#music">Music</a>
      </div>
      <button className="theme-btn" onClick={toggleTheme}>
        {theme === "dark" ? " Light" : " Dark"}
      </button>
    </nav>
  );
}

export default Navbar;