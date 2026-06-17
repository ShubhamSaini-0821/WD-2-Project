import React, { useState } from "react";
import quotes from "../data/quotes";
import "../styles/quotes.css";

function Quotes() {
  const [index, setIndex] = useState(0);

  const nextQuote = () => {
    setIndex((prev) => (prev + 1) % quotes.length);
  };

  return (
    <section className="card quotes-card">
      <h2 className="section-title"> Quote of the Moment</h2>
      <p className="quote-text">"{quotes[index].text}"</p>
      <p className="quote-author">— {quotes[index].author}</p>
      <button onClick={nextQuote} className="btn-green quote-btn">
        Next Quote 
      </button>
    </section>
  );
}

export default Quotes;