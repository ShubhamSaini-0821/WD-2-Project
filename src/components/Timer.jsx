import React, { useState, useEffect } from "react";
import "../styles/timer.css";

function Timer() {
  const [minutes, setMinutes] = useState(25);
  const [seconds, setSeconds] = useState(0);
  const [isRunning, setIsRunning] = useState(false);
  const [isBreak, setIsBreak] = useState(false);

  useEffect(() => {
    if (!isRunning) return;

    const interval = setInterval(() => {
      if (seconds > 0) {
        setSeconds((s) => s - 1);
      } else if (minutes > 0) {
        setMinutes((m) => m - 1);
        setSeconds(59);
      } else {
        // Timer finished
        setIsRunning(false);
        const nextBreak = !isBreak;
        setIsBreak(nextBreak);
        setMinutes(nextBreak ? 5 : 25);
        setSeconds(0);
        alert(nextBreak ? "Break time!" : "Back to work!");
      }
    }, 1000);

    return () => clearInterval(interval);
  }, [isRunning, minutes, seconds, isBreak]);

  const reset = () => {
    setIsRunning(false);
    setIsBreak(false);
    setMinutes(25);
    setSeconds(0);
  };

  const pad = (n) => String(n).padStart(2, "0");

  // Circle progress calculation
  const total = isBreak ? 5 * 60 : 25 * 60;
  const current = minutes * 60 + seconds;
  const percent = ((total - current) / total) * 100;
  const circumference = 2 * Math.PI * 54; // radius = 54
  const offset = circumference - (percent / 100) * circumference;

  return (
    <section id="timer" className="card">
      <h2 className="section-title">{isBreak ? "Break Time" : "Pomodoro Timer"}</h2>

      <div className="timer-circle-wrap">
        <svg width="130" height="130">
          <circle cx="65" cy="65" r="54" className="circle-bg" />
          <circle
            cx="65"
            cy="65"
            r="54"
            className="circle-progress"
            strokeDasharray={circumference}
            strokeDashoffset={offset}
          />
        </svg>
        <div className="timer-display">
          {pad(minutes)}:{pad(seconds)}
        </div>
      </div>

      <div className="timer-buttons">
        <button onClick={() => setIsRunning(true)} className="btn-green">Start</button>
        <button onClick={() => setIsRunning(false)} className="btn-yellow">Pause</button>
        <button onClick={reset} className="btn-red">Reset</button>
      </div>
    </section>
  );
}

export default Timer;