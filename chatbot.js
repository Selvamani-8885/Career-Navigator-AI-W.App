import React, { useState } from "react";
import axios from "axios";

const Chatbot = () => {
  const [message, setMessage] = useState("");
  const [response, setResponse] = useState("");

  const sendMessage = async () => {
    const res = await axios.post("http://127.0.0.1:5001/chat", { message });
    setResponse(res.data.response);
  };

  return (
    <div className="chat-container">
      <h2>🤖 AI Career Mentor</h2>
      <input type="text" placeholder="Ask about careers..." onChange={(e) => setMessage(e.target.value)} />
      <button onClick={sendMessage}>Ask AI</button>
      <p>{response}</p>
    </div>
  );
};

export default Chatbot;