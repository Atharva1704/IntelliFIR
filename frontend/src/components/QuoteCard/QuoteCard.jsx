import React from "react";
import "./QuoteCard.css";

const QuoteCard = () => {
  return (
    <div className="glass-container">
      <p className="quote">
        <em className="text-gray-900">
          “Injustice anywhere is a threat to justice everywhere.”
        </em>
      </p>
      <p className="author text-gray-900">— Martin Luther King Jr.</p>
    </div>
  );
};

export default QuoteCard;
