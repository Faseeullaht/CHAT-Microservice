import { useEffect, useRef, useState } from "react";
import { io } from "socket.io-client";
import "../styles/chat.css";

export default function Chat({ token }) {
  const [socket, setSocket] = useState(null);
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState([]);
  const bottomRef = useRef(null);

  useEffect(() => {
    const s = io("http://localhost:3002", {
      auth: { token },
    });

    s.on("message", (msg) => {
      setMessages((prev) => [...prev, msg]);
    });

    setSocket(s);
    return () => s.disconnect();
  }, [token]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const sendMessage = () => {
    if (!message.trim()) return;
    socket.emit("message", message);
    setMessage("");
  };

  const logout = () => window.location.reload();

  return (
    <div className="chat-container">
      {/* Header */}
      <div className="chat-header">
        <h3>WhatsApp Chat</h3>
        <button onClick={logout}>Logout</button>
      </div>

      {/* Messages */}
      <div className="chat-body">
        {messages.map((m, i) => (
          <div key={i} className={`message ${m.userId ? "received" : "sent"}`}>
            {m.message}
            <div className="message-time">
              {new Date(m.createdAt || Date.now()).toLocaleTimeString([], {
                hour: "2-digit",
                minute: "2-digit",
              })}
            </div>
          </div>
        ))}
        <div ref={bottomRef} />
      </div>

      {/* Input */}
      <div className="chat-footer">
        <input
          placeholder="Type a message"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && sendMessage()}
        />
        <button onClick={sendMessage}>Send</button>
      </div>
    </div>
  );
}
