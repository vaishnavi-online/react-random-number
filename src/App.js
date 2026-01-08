import React, { useState } from "react";
import "./App.css";

function App() {
  // State to store random number
  const [randomNumber, setRandomNumber] = useState(null);

  // Generate random number between 1 and 100
  const generateNumber = () => {
    const number = Math.floor(Math.random() * 100) + 1;
    setRandomNumber(number);
  };

  return (
    <div className="page">
      <div className="card">
        <h1>Random Number Generator</h1>

        {/* Conditional Rendering */}
        {randomNumber === null ? (
          <p className="placeholder">No number generated yet</p>
        ) : (
          <div className="number">{randomNumber}</div>
        )}

        <button onClick={generateNumber}>
          Generate Random Number
        </button>
      </div>
    </div>
  );
}

export default App;
