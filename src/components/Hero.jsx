import React, { useState, useEffect } from "react";
import "../styles/hero.css";

function Hero() {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const hours = time.getHours();
  const greeting =
    hours < 12 ? "Good Morning" : hours < 18 ? "Good Afternoon" : "Good Evening";

  return (
    <section className="hero">
      <h1 className="hero-heading">Focus today. Win tomorrow. 🌿</h1>
      <p className="hero-greeting">{greeting}, Scholar!</p>
      <p className="hero-time">
        {time.toLocaleDateString("en-US", {
          weekday: "long",
          month: "long",
          day: "numeric",
        })}{" "}
        — {time.toLocaleTimeString()}
      </p>
    </section>
  );
}

export default Hero;