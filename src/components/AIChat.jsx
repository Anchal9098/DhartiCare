import { useState } from "react";
import aiIcon from "../assets/ai-earth.png";

const AIChat = () => {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState([]);
  

  const sendMessage = async () => {
    if (!input.trim()) return;


    try {
      const res = await fetch("http://localhost:5000/api/ai/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ message: input }),
      });

      const data = await res.json();

      setMessages((prev) => [
        ...prev,
        { user: input },
        { bot: data.reply },
      ]);

      setInput("");

    } catch (err) {
      console.log("ERROR:", err);
    }
  };

  return (
    <>
      {/* 🌍 BUTTON */}
      <div className="fixed bottom-6 right-6 z-50">
        <button
          onClick={() => setOpen(!open)}
          className="w-14 h-14 rounded-full shadow-lg overflow-hidden hover:scale-110 transition"
        >
          <img src={aiIcon} alt="AI" className="w-full h-full object-cover" />
        </button>
      </div>

      {/* 💬 CHAT */}
      {open && (
        <div className="fixed bottom-24 right-6 w-80 bg-white rounded-xl shadow-xl p-4 z-50">

          <h2 className="font-semibold mb-2 text-green-700">
            Eco AI 🌿
          </h2>

          {/* Messages */}
          <div className="h-60 overflow-y-auto text-sm mb-2">
            {messages.map((msg, i) => (
              <div key={i}>
                {msg.user && <p>👤 {msg.user}</p>}
                {msg.bot && <p>🤖 {msg.bot}</p>}
              </div>
            ))}
          </div>

          {/* Input */}
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") sendMessage();
            }}
            className="border p-2 w-full rounded"
            placeholder="Ask anything..."
          />

          <button
            onClick={sendMessage}
            className="bg-green-500 text-white w-full mt-2 p-2 rounded"
          >
            Send
          </button>
        </div>
      )}
    </>
  );
};

export default AIChat;