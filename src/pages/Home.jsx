
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

import "../styles/home.css";
import { getConversations } from "../utils/storage";
import { getImageHistory } from "../utils/imageStorage";

function Home() {
  const navigate = useNavigate();

  const [conversations, setConversations] = useState([]);
  const [images, setImages] = useState([]);

  useEffect(() => {
    setConversations(getConversations());
    setImages(getImageHistory());
  }, []);

  const totalMessages = conversations.reduce(
    (total, chat) => total + chat.messages.length,
    0
  );

  const recentChats = [...conversations]
    .sort((a, b) => b.id - a.id)
    .slice(0, 3);

  const recentImages = [...images]
    .sort((a, b) => b.id - a.id)
    .slice(0, 3);

  return (
    <div className="dashboard">

      {/* Dashboard Header */}
      <header className="dashboard-header">
        <div>
          <h1>
            Welcome to{" "}
            {localStorage.getItem("omniName") || "OmniAI"} 👋
          </h1>
          <p>Your creative AI workspace starts here.</p>
        </div>
      </header>

      {/* Statistics */}
      <section className="stats-grid">

        <div className="stat-card">
          <span>💬</span>
          <div>
            <h2>{conversations.length}</h2>
            <p>Total Conversations</p>
          </div>
        </div>

        <div className="stat-card">
          <span>🎨</span>
          <div>
            <h2>{images.length}</h2>
            <p>Generated Images</p>
          </div>
        </div>

        <div className="stat-card">
          <span>📝</span>
          <div>
            <h2>{totalMessages}</h2>
            <p>Total Messages</p>
          </div>
        </div>

      </section>

      <section className="usage-section">
  <h2>Usage Overview</h2>

  <div className="usage-grid">
    <div className="usage-card">
      <span>💬</span>
      <h3>{totalMessages}</h3>
      <p>AI Messages</p>
    </div>

    <div className="usage-card">
      <span>🎨</span>
      <h3>{images.length}</h3>
      <p>Images Created</p>
    </div>

    <div className="usage-card">
      <span>📚</span>
      <h3>{conversations.length}</h3>
      <p>Conversations</p>
    </div>
  </div>
</section>

<section className="quick-prompts">
  <h2>Quick Prompts ⚡</h2>
  <p>Start creating with one click.</p>

  <div className="prompt-grid">
    {[
      "Explain a difficult concept in simple terms",
      "Generate a React project idea",
      "Write a professional email",
      "Create a Python coding challenge"
    ].map((prompt, index) => (
      <button
        key={index}
        className="prompt-card"
        onClick={() =>
          navigate("/text-ai", {
            state: { prompt }
          })
        }
      >
        <span>✨</span>
        {prompt}
      </button>
    ))}
  </div>
</section>

      {/* Main Features */}
      <section className="feature-grid">

        <div className="feature-card">
          <h2>💬 Text AI</h2>
          <p>Generate text, ask questions and explore ideas.</p>
          <button onClick={() => navigate("/text-ai")}>
            Open Text AI
          </button>
        </div>

        <div className="feature-card">
          <h2>🎨 Image AI</h2>
          <p>Turn your imagination into beautiful images.</p>
          <button onClick={() => navigate("/image-ai")}>
            Open Image AI
          </button>
        </div>

        <div className="feature-card">
          <h2>📚 History</h2>
          <p>Access your previous AI conversations and creations.</p>
          <button onClick={() => navigate("/history")}>
            View History
          </button>
        </div>

      </section>

      {/* Recent Activity */}
      <section className="recent-section">
        <h2>Recent Activity</h2>

        <div className="recent-activity-grid">

          <div>
            <h3>Recent Conversations</h3>

            {recentChats.length === 0 ? (
              <p>No conversations yet.</p>
            ) : (
              recentChats.map((chat) => (
                <div className="activity-item" key={chat.id}>
                  <span>💬</span>
                  <div>
                    <strong>{chat.title}</strong>
                    <small>{chat.messages.length} messages</small>
                  </div>
                  <button
                    onClick={() =>
                      navigate("/text-ai", {
                        state: { conversationId: chat.id }
                      })
                    }
                  >
                    Open
                  </button>
                </div>
              ))
            )}
          </div>

          <div>
            <h3>Recent Images</h3>

            {recentImages.length === 0 ? (
              <p>No generated images yet.</p>
            ) : (
              recentImages.map((image) => (
                <div className="activity-item" key={image.id}>
                  <span>🎨</span>
                  <div>
                    <strong>{image.prompt}</strong>
                    <small>{image.time}</small>
                  </div>
                  <button onClick={() => navigate("/history")}>
                    View
                  </button>
                </div>
              ))
            )}
          </div>

        </div>
      </section>

    </div>
  );
}

export default Home;
