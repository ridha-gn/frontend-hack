import React, { useState, useEffect, useRef } from "react";
import axios from "axios";

const API_URL = "http://localhost:5000/api";

interface Message {
  role: "user" | "assistant";
  message: string;
  timestamp: string;
}

const ChatInterface: React.FC = () => {
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputMessage, setInputMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    loadChatHistory();
  }, []);

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  const loadChatHistory = async () => {
    try {
      const response = await axios.get(`${API_URL}/chat-history/demo123`);
      setMessages(response.data.messages);
    } catch (error) {
      console.error("Error loading chat history:", error);
      setMessages([
        {
          role: "assistant",
          message: "Hello! I'm here to support you. How are you feeling today?",
          timestamp: new Date().toISOString(),
        },
      ]);
    }
  };

  const sendMessage = async () => {
    if (!inputMessage.trim()) return;

    const userMessage: Message = {
      role: "user",
      message: inputMessage,
      timestamp: new Date().toISOString(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInputMessage("");
    setLoading(true);

    try {
      const response = await axios.post(`${API_URL}/chat`, {
        user_id: "demo123",
        message: inputMessage,
      });

      const aiMessage: Message = {
        role: "assistant",
        message: response.data.reply,
        timestamp: new Date().toISOString(),
      };

      setMessages((prev) => [...prev, aiMessage]);
    } catch (error) {
      console.error("Error sending message:", error);
      const mockResponse: Message = {
        role: "assistant",
        message:
          "I hear you. It sounds like you're going through a lot right now. Remember, these feelings are valid and you're not alone. What would help you feel supported today?",
        timestamp: new Date().toISOString(),
      };
      setMessages((prev) => [...prev, mockResponse]);
    } finally {
      setLoading(false);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  return (
    <div className="chat-interface">
      <h2>AI Support Chat</h2>
      <p className="chat-description">
        Share how you're feeling. I'm here to listen and support you.
      </p>

      <div className="chat-container">
        <div className="messages-container">
          {messages.map((msg, index) => (
            <div key={index} className={`message ${msg.role}`}>
              <div className="message-content">
                <p>{msg.message}</p>
                <span className="timestamp">
                  {new Date(msg.timestamp).toLocaleTimeString()}
                </span>
              </div>
            </div>
          ))}
          {loading && (
            <div className="message assistant">
              <div className="message-content">
                <p className="typing">Typing...</p>
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        <div className="input-container">
          <textarea
            value={inputMessage}
            onChange={(e) => setInputMessage(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder="Type your message here..."
            disabled={loading}
            rows={3}
          />
          <button
            onClick={sendMessage}
            disabled={loading || !inputMessage.trim()}
          >
            Send
          </button>
        </div>
      </div>

      <div className="chat-info">
        <p>
          <strong>Remember:</strong> This is a supportive space, not medical
          advice. In crisis, please contact emergency services or a crisis
          hotline.
        </p>
      </div>
    </div>
  );
};

export default ChatInterface;
