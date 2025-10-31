import React, { useState } from "react";
import ReactDOM from "react-dom/client";
import "./Chatbot.css"; // ✅ Import CSS

const Chatbot = () => {
  const [userInput, setUserInput] = useState("");
  const [chatResponse, setChatResponse] = useState("");
  const [loading, setLoading] = useState(false);

  const getAdvice = async () => {
    if (!userInput) return;
    setLoading(true);

    setTimeout(() => {
      const adviceList = [
        "Take a deep breath and think clearly.",
        "Trust yourself, you are capable.",
        "Sometimes the best action is to wait and observe.",
        "Remember to balance work and rest.",
        "Listen carefully before making decisions."
      ];
      const randomAdvice = adviceList[Math.floor(Math.random() * adviceList.length)];
      setChatResponse(`Advice about "${userInput}": ${randomAdvice}`);
      setLoading(false);
    }, 1000);
  };

  return (
    <div className="chatbot-container">
      <h4>💬 AI Advice Chatbot</h4>
      <input
        type="text"
        placeholder="Ask advice..."
        value={userInput}
        onChange={(e) => setUserInput(e.target.value)}
      />
      <button onClick={getAdvice} disabled={loading}>
        {loading ? "Thinking..." : "Ask"}
      </button>
      {chatResponse && (
        <div className="chatbot-response">
          <strong>AI’s Advice:</strong>
          <p>{chatResponse}</p>
        </div>
      )}
    </div>
  );
};

// Inject chatbot into page
const chatbotContainer = document.createElement("div");
document.body.appendChild(chatbotContainer);
const root = ReactDOM.createRoot(chatbotContainer);
root.render(<Chatbot />);

export default Chatbot;
