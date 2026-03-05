import { useState, useRef, useEffect } from "react";
import "./App.css";
import ReactMarkdown from "react-markdown";

function App() {

  const [message, setMessage] = useState("");
  const [chat, setChat] = useState([]);
  const [loading, setLoading] = useState(false);

  const chatEndRef = useRef(null);

  const scrollToBottom = () => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [chat]);

  const sendMessage = async () => {
    if (!message.trim()) return;

    const userMessage = { text: message, sender: "user" };

    setChat((prev) => [...prev, userMessage]);
    setMessage("");
    setLoading(true);

    try {
      const res = await fetch("http://localhost:5000/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ message })
      });

      const data = await res.json();

      const botReply = {
        text: data.reply,
        sender: "bot"
      };

      setChat((prev) => [...prev, botReply]);

    } catch (error) {
      console.error(error);

      setChat((prev) => [
        ...prev,
        { text: "Error getting Gemini response", sender: "bot" }
      ]);
    }

    setLoading(false);
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter") {
      sendMessage();
    }
  };

  return (
    <div className="app">

      <div className="header">
        Gemini Clone
      </div>

      <div className="chatBox">

        {chat.map((msg, index) => (
          <div key={index} className={msg.sender === "user" ? "userBubble" : "botBubble"}>
            <ReactMarkdown>{msg.text}</ReactMarkdown>
          </div>
        ))}

        {loading && (
          <div className="botBubble">
            Gemini is typing...
          </div>
        )}

        <div ref={chatEndRef}></div>

      </div>

      <div className="inputArea">

        <input
          type="text"
          placeholder="Ask Gemini something..."
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          onKeyDown={handleKeyPress}
        />

        <button onClick={sendMessage}>
          Send
        </button>

      </div>

    </div>
  );
}

export default App;