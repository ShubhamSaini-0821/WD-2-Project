import React, { useState, useRef } from "react";
import "../styles/music.css";

const tracks = [
  { name: "🎵 Lo-fi Beats", src: "/sounds/lofi.mp3" },
  { name: "🌧 Rain Sounds", src: "/sounds/rain.mp3" },
  { name: "☕ Cafe Ambience", src: "/sounds/cafe.mp3" },
];

function MusicPlayer() {
  const [current, setCurrent] = useState(0);
  const [playing, setPlaying] = useState(false);
  const audioRef = useRef(null);

  const play = (index) => {
    setCurrent(index);
    setPlaying(true);
    setTimeout(() => audioRef.current?.play(), 100);
  };

  const togglePlay = () => {
    if (playing) {
      audioRef.current?.pause();
      setPlaying(false);
    } else {
      audioRef.current?.play();
      setPlaying(true);
    }
  };

  return (
    <section id="music" className="card">
      <h2 className="section-title">🎧 Study Music</h2>

      <div className="track-list">
        {tracks.map((track, i) => (
          <button
            key={i}
            onClick={() => play(i)}
            className={`track-btn ${current === i ? "active-track" : ""}`}
          >
            {track.name}
          </button>
        ))}
      </div>

      <audio ref={audioRef} src={tracks[current].src} loop />

      <div className="play-controls">
        <p className="now-playing">Now: {tracks[current].name}</p>
        <button onClick={togglePlay} className="btn-green">
          {playing ? "⏸ Pause" : "▶ Play"}
        </button>
      </div>
    </section>
  );
}

export default MusicPlayer;