import React, { useState, useEffect } from "react";
import GenerateQuizTab from "./tabs/GenerateQuizTab.jsx";
import HistoryTab from "./tabs/HistoryTab.jsx";
import "./App.css";

export default function App() {
  const [tab, setTab] = useState("generate");
  const [refreshHistory, setRefreshHistory] = useState(false);

  function handleQuizGenerated() {
    setRefreshHistory((prev) => !prev);
  }

  useEffect(() => {
    const createBubble = (x, y) => {
      const bubble = document.createElement("div");
      bubble.className = "cursor-bubble";

      const colors = [
        ["#ff6b6b", "#ff2e63"],
        ["#6bffb3", "#21e6c1"],
        ["#6b8bff", "#3b28cc"],
        ["#ffd36b", "#ff9f1c"],
        ["#ff6bcb", "#d90368"],
        ["#7bffea", "#00c2ba"]
      ];

      const pair = colors[Math.floor(Math.random() * colors.length)];
      bubble.style.setProperty("--c1", pair[0]);
      bubble.style.setProperty("--c2", pair[1]);

      const driftX = (Math.random() * 40 - 20) + "px";
      const rotate = Math.random() * 360 + "deg";
      const scale = 0.8 + Math.random() * 1.5;

      bubble.style.left = x + "px";
      bubble.style.top = y + "px";
      bubble.style.setProperty("--drift-x", driftX);
      bubble.style.setProperty("--rotate", rotate);
      bubble.style.setProperty("--scale", scale);

      document.body.appendChild(bubble);

      setTimeout(() => bubble.remove(), 1200);
    };

    const handleMove = (e) => {
      const tag = e.target.tagName.toLowerCase();

      if (tag === "textarea" || tag === "input") {
        return;
      }

      createBubble(e.clientX, e.clientY);
    };

    window.addEventListener("mousemove", handleMove);
    return () => window.removeEventListener("mousemove", handleMove);
  }, []);

  return (
    <div className="app">
      <header className="app-header">
        <h1 className="app-title">Welcome to the MCQ Generator</h1>
        <p className="app-subtitle">AI-Powered Wikipedia Quiz Generator</p>
      </header>

      <div className="tab-buttons">
        <button
          className={`tab-button ${tab === "generate" ? "active" : ""}`}
          onClick={() => setTab("generate")}
        >
          Generate Quiz
        </button>
        <button
          className={`tab-button ${tab === "history" ? "active" : ""}`}
          onClick={() => setTab("history")}
        >
          Past Quizzes
        </button>
      </div>

      <main className="tab-content">
        {tab === "generate" ? (
          <GenerateQuizTab onQuizGenerated={handleQuizGenerated} />
        ) : (
          <HistoryTab refreshTrigger={refreshHistory} />
        )}
      </main>

      <footer className="app-footer">
        <p>© {new Date().getFullYear()} MCQ Generator. All rights reserved.</p>
        <hr />
        <p className="footer">Made with ❤ by Nitish Yadav</p>
      </footer>
    </div>
  );
}
