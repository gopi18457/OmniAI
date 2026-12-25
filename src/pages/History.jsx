import { useState } from "react";
import EmptyState from "../components/common/EmptyState";
import { useNavigate } from "react-router-dom";

import {
  getImageHistory,
  deleteImageHistory,
  clearImageHistory
} from "../utils/imageStorage";

import {
  getConversations,
  deleteConversation
} from "../utils/storage";

function History() {
  const [imageHistory, setImageHistory] = useState(getImageHistory);
  const [conversations, setConversations] = useState(getConversations);
  const navigate = useNavigate();

  // Delete image
  function handleDeleteImage(id) {
    const updatedHistory = deleteImageHistory(id);
    setImageHistory(updatedHistory);
  }

  // Clear image history
  function handleClearImages() {
    const confirmDelete = window.confirm(
      "Delete all image history?"
    );

    if (confirmDelete) {
      clearImageHistory();
      setImageHistory([]);
    }
  }

  // Delete conversation
  function handleDeleteConversation(id) {
    const updatedConversations = deleteConversation(id);
    setConversations(updatedConversations);
  }

  return (
    <div className="history-page">

      <h1>My History</h1>

      {/* TEXT HISTORY */}

      <section className="history-section">

        <h2>Text History</h2>

        {conversations.length === 0 ? (
          <EmptyState
            title="No conversations yet"
            description="Your previous conversations will appear here."
          />
        ) : (

          <div className="text-history-grid">

            {conversations.map((chat) => {

              const lastMessage =
                chat.messages?.[chat.messages.length - 1];

              return (
                <div className="text-history-card" key={chat.id}>

                  <h3>{chat.title}</h3>

                  <p>
                    {lastMessage
                      ? lastMessage.text.slice(0, 100)
                      : "No messages yet"}
                  </p>

                  <small>{chat.createdAt}</small>

                  <button
  className="open-chat-btn"
  onClick={() =>
    navigate("/text-ai", {
      state: { conversationId: chat.id }
    })
  }
>
  Open Chat
</button>

                  <button
                    className="delete-btn"
                    onClick={() =>
                      handleDeleteConversation(chat.id)
                    }
                  >
                    Delete
                  </button>

                </div>
              );
            })}

          </div>
        )}

      </section>


      {/* IMAGE HISTORY */}

      <section className="history-section">

        <h2>Image History</h2>

        {imageHistory.length > 0 && (
          <button
            className="clear-all-btn"
            onClick={handleClearImages}
          >
            Clear All Images
          </button>
        )}

        {imageHistory.length === 0 ? (
          <EmptyState
            title="No images yet"
            description="Your generated images will appear here."
          />
        ) : (

          <div className="image-history-grid">

            {imageHistory.map((item) => (

              <div className="history-card" key={item.id}>

                <img src={item.image} alt={item.prompt} />

                <h3>{item.prompt}</h3>

                <small>{item.time}</small>

                <button
                  className="delete-btn"
                  onClick={() => handleDeleteImage(item.id)}
                >
                  Delete
                </button>

              </div>

            ))}

          </div>
        )}

      </section>

    </div>
  );
}

export default History;