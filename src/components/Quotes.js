import React from "react";

function Quotes() {

  const quotes = [
    "There is no limit to what we, as women, can accomplish.",
    "A strong woman stands up for herself.",
    "Empowered women empower the world.",
    "Women are the real architects of society.",
    "A Queen will always turn pain into power.",
    "She never cared for the crown.She preferred a sword",
    "Men should be glad women just want equality and not revenge",
    "Feminism isn't about making women stronger. Women are already strong.It's about changing the way the world perceives that strength.",
    
    
  ];

  return (
    <div className="quotes">

      <h2>Inspirational Quotes</h2>

      {quotes.map((q, index) => (
        <div className="quote-card" key={index}>
          {q}
        </div>
      ))}

    </div>
  );
}

export default Quotes;