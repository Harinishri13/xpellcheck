import React, { useState } from "react";
import "./App.css";

const customDictionary = {
  teh: "the",
  wrok: "work",
  fot: "for",
  exampl: "example",
};

function App() {
  const [text, setText] = useState("");
  const [suggestion, setSuggestion] = useState("");

  const handleTextChange = (e) => {
    const inputText = e.target.value;
    setText(inputText);

    // Reset suggestion if text is empty
    if (inputText.trim() === "") {
      setSuggestion("");
      return;
    }

    // Split text into words
    const words = inputText.split(/\s+/);

    // Find the first misspelled word
    for (let i = 0; i < words.length; i++) {
      const word = words[i];
      const lowerCaseWord = word.toLowerCase().replace(/[^\w]/g, "");

      if (customDictionary.hasOwnProperty(lowerCaseWord)) {
        const correctedWord = customDictionary[lowerCaseWord];
        setSuggestion(`Did you mean: ${correctedWord}?`);
        return;
      }
    }

    // If no misspelling found, clear suggestion
    setSuggestion("");
  };

  const handleAutoCorrect = () => {
    if (!suggestion) return;

    // Extract the corrected word from suggestion
    const correctedWord = suggestion.split(": ")[1].replace("?", "");

    // Find and replace the first misspelled word
    const words = text.split(/\s+/);
    let correctedText = text;

    for (let i = 0; i < words.length; i++) {
      const word = words[i];
      const lowerCaseWord = word.toLowerCase().replace(/[^\w]/g, "");

      if (customDictionary.hasOwnProperty(lowerCaseWord)) {
        // Preserve the original case and punctuation
        const originalWord = words[i];
        const isCapitalized = /^[A-Z]/.test(originalWord);
        const hasPunctuation = originalWord.match(/[^\w]$/);

        let finalCorrectedWord = correctedWord;

        // Preserve capitalization
        if (isCapitalized) {
          finalCorrectedWord =
            correctedWord.charAt(0).toUpperCase() + correctedWord.slice(1);
        }

        // Preserve punctuation
        if (hasPunctuation) {
          finalCorrectedWord += originalWord.match(/[^\w]$/)[0];
        }

        // Replace the word in the text
        const wordRegex = new RegExp(
          `\\b${originalWord.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}\\b`,
          "g"
        );
        correctedText = correctedText.replace(wordRegex, finalCorrectedWord);
        break;
      }
    }

    setText(correctedText);
    setSuggestion("");
  };

  return (
    <div className="container">
      <h1>Spell Check and Auto-Correction</h1>

      <textarea
        value={text}
        onChange={handleTextChange}
        placeholder="Enter text..."
        rows="10"
        cols="50"
        className="text-area"
      />

      {suggestion && (
        <div className="suggestion-container">
          <div className="suggestion">{suggestion}</div>
          <button onClick={handleAutoCorrect} className="auto-correct-btn">
            Auto Correct
          </button>
        </div>
      )}
    </div>
  );
}

export default App;
