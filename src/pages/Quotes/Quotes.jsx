import React, { useState } from "react";


const Quotes = () => {
  const categories = {
    Motivational: [
      "Believe in yourself and all that you are.",
      "Your limitation—it’s only your imagination.",
      "Push yourself, because no one else is going to do it for you.",
      "Great things never come from comfort zones.",
      "Dream it. Wish it. Do it."
    ],
    Financial: [
      "Don’t save what’s left after spending, spend what’s left after saving.",
      "An investment in knowledge pays the best interest.",
      "Never depend on a single income. Make investment to create a second source.",
      "Do not save what is left after spending, but spend what is left after saving.",
      "Beware of little expenses; a small leak will sink a great ship."
    ],
    Emotional: [
      "It’s okay to not be okay sometimes.",
      "Feelings are just visitors, let them come and go.",
      "The best way out is always through.",
      "Do not let your emotions overpower your wisdom.",
      "You don’t have to control your thoughts. You just have to stop letting them control you."
    ],
    Career: [
      "Choose a job you love, and you will never have to work a day in your life.",
      "Opportunities don’t happen, you create them.",
      "Don’t watch the clock; do what it does. Keep going.",
      "Strive not to be a success, but rather to be of value.",
      "Hard work beats talent when talent doesn’t work hard."
    ]
  };

  const [selectedCategory, setSelectedCategory] = useState("Motivational");
  const [quote, setQuote] = useState("");

  const getRandomQuote = () => {
    const quotesArray = categories[selectedCategory];
    const random = quotesArray[Math.floor(Math.random() * quotesArray.length)];
    setQuote(random);
  };

  return (
    <div style={{ padding: "20px", textAlign: "center" }}>
      <h2>Quotes Page</h2>

      {/* Category Selector */}
      <div style={{ margin: "20px 0" }}>
        {Object.keys(categories).map((cat) => (
          <button
            key={cat}
            onClick={() => {
              setSelectedCategory(cat);
              setQuote(""); // reset quote on category change
            }}
            style={{
              margin: "5px",
              padding: "8px 15px",
              cursor: "pointer",
              backgroundColor: selectedCategory === cat ? "#4caf50" : "#ddd",
              color: selectedCategory === cat ? "#fff" : "#333",
              border: "none",
              borderRadius: "5px",
              fontWeight: "bold"
            }}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Show Quote */}
      <div style={{ fontSize: "18px", margin: "20px 0", minHeight: "60px" }}>
        {quote && `"${quote}"`}
      </div>

      <button
        onClick={getRandomQuote}
        style={{
          padding: "10px 20px",
          fontSize: "16px",
          cursor: "pointer",
          backgroundColor: "#4caf50",
          color: "#fff",
          border: "none",
          borderRadius: "8px"
        }}
      >
        Get Quote
      </button>
    </div>
  );
};

export default Quotes;
