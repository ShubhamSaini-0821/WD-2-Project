import React, { useState, useEffect } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Timer from "./components/Timer";
import Todo from "./components/Todo";
import MusicPlayer from "./components/MusicPlayer";
import Quotes from "./components/Quotes";
import Progress from "./components/Progress";
import Footer from "./components/Footer";

function App() {
  const [theme, setTheme] = useState("dark");

  // Apply theme class to body
  useEffect(() => {
    document.body.className = theme;
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === "dark" ? "light" : "dark"));
  };

  return (
    <div>
      <Navbar theme={theme} toggleTheme={toggleTheme} />
      <Hero />
      <Timer />
      <Todo />
      <MusicPlayer />
      <Quotes />
      <Progress />
      <Footer />
    </div>
  );
}

export default App;