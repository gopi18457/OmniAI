import { useState, useEffect, useRef } from "react";
import "../styles/chat.css";
import ChatMessage from "../components/chat/ChatMessage";
import { getConversations, saveConversations } from "../utils/storage";
import Loader from "../components/common/Loader";
import { useLocation } from "react-router-dom";
import ConversationSidebar from "../components/chat/ConversationSidebar";

// Preserve existing messages when upgrading storage
function loadConversations() {
  const conversations = getConversations();

  if (conversations.length > 0) {
    return conversations;
  }

  const oldMessages = JSON.parse(localStorage.getItem("messages")) || [];

  if (oldMessages.length > 0) {
    const oldConversation = {
      id: Date.now(),
      title: oldMessages.find((msg) => msg.sender === "user")?.text.slice(0, 35) || "Old Conversation",
      messages: oldMessages,
      createdAt: new Date().toLocaleString()
    };

    return [oldConversation];
  }

  return [];
}

function TextAI() {
  const [conversations, setConversations] = useState(loadConversations);

  const [activeConversationId, setActiveConversationId] = useState(
    () => conversations.length > 0 ? conversations[conversations.length - 1].id : null
  );

  const [message, setMessage] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const bottomRef = useRef(null);

  const activeConversation = conversations.find(
    (conversation) => conversation.id === activeConversationId
  );

  const messages = activeConversation?.messages || [];

  const location = useLocation();

  // Receive quick prompt from Home dashboard
useEffect(() => {
  if (location.state?.prompt) {
    setMessage(location.state.prompt);

    // Clear navigation state to prevent repeated prompts
    window.history.replaceState({}, document.title);
  }
}, [location.state]);

  // Save conversations
  useEffect(() => {
    saveConversations(conversations);
  }, [conversations]);

  // Auto scroll
  useEffect(() => {
    bottomRef.current?.scrollIntoView({
      behavior: "smooth"
    });
  }, [messages, isLoading]);

  useEffect(() => {
  if (location.state?.conversationId) {
    setActiveConversationId(location.state.conversationId);
  }
}, [location.state]);

  // Send message
 
async function handleSend() {
  if (!message.trim() || isLoading) return;

  const userMessage = message.trim();
  const userMessageId = Date.now();

  let conversationId = activeConversationId;

  // Create conversation if none is active
  if (!conversationId) {
    conversationId = Date.now();

    const newConversation = {
      id: conversationId,
      title: userMessage.slice(0, 35),
      messages: [],
      createdAt: new Date().toLocaleString()
    };

    setConversations((prev) => [...prev, newConversation]);
    setActiveConversationId(conversationId);
  }

  const newUserMessage = {
    id: userMessageId,
    text: userMessage,
    sender: "user",
    time: new Date().toLocaleTimeString()
  };

  // Save user message
  setConversations((prev) =>
    prev.map((conversation) =>
      conversation.id === conversationId
        ? {
            ...conversation,
            title:
              conversation.messages.length === 0
                ? userMessage.slice(0, 35)
                : conversation.title,
            messages: [...conversation.messages, newUserMessage]
          }
        : conversation
    )
  );

  setMessage("");
  setIsLoading(true);

  try {
    // Prepare conversation history for AI
    const chatMessages = [
      ...(activeConversation?.messages || []).map((msg) => ({
        role: msg.sender === "user" ? "user" : "assistant",
        content: msg.text
      })),
      {
        role: "user",
        content: userMessage
      }
    ];

    // Call backend Text AI API
    const response = await fetch(
      `${import.meta.env.VITE_API_URL}/api/ai/text`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
  messages: chatMessages,
  responseStyle: localStorage.getItem("responseStyle") || "balanced"
        })
      }
    );

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.error || "AI response failed.");
    }

    const aiResponse = data.reply;

    if (typeof aiResponse !== "string" || !aiResponse.trim()) {
      throw new Error("AI returned an empty response.");
    }

    const newAIMessage = {
      id: Date.now(),
      text: aiResponse,
      sender: "ai",
      time: new Date().toLocaleTimeString()
    };

    // Save AI response
    setConversations((prev) =>
      prev.map((conversation) =>
        conversation.id === conversationId
          ? {
              ...conversation,
              messages: [...conversation.messages, newAIMessage]
            }
          : conversation
      )
    );

  } catch (error) {
    console.error("Text AI Error:", error);
    alert(error.message || "Something went wrong!");

  } finally {
    setIsLoading(false);
  }
}


  // New conversation
  function handleNewChat() {
    const newConversation = {
      id: Date.now(),
      title: "New Conversation",
      messages: [],
      createdAt: new Date().toLocaleString()
    };

    setConversations((prev) => [...prev, newConversation]);
    setActiveConversationId(newConversation.id);
    setMessage("");
  }

 function handleDeleteChat(id) {
  const confirmDelete = window.confirm(
    "Are you sure you want to delete this conversation?"
  );

  if (!confirmDelete) return;

  setConversations((prev) =>
    prev.filter((chat) => chat.id !== id)
  );

  if (activeConversationId === id) {
    setActiveConversationId(null);
  }
}

 return (
  <div className="chat-page">

    <ConversationSidebar
      conversations={conversations}
      activeConversationId={activeConversationId}
      onSelectChat={(id) => {
        setActiveConversationId(id);
        setMessage("");
      }}
      onNewChat={handleNewChat}
      onDeleteChat={handleDeleteChat}
    />

    <main className="chat-main">

      <header className="chat-header">
        <h1>OmniAI Chat</h1>
        <p>Your intelligent AI assistant</p>
      </header>

      <div className="chat-container">

        <div className="chat-messages">

          {messages.length === 0 ? (
            <div className="chat-welcome">
              <h2>How can I help you today?</h2>
              <p>Ask anything. Let's explore ideas together.</p>
            </div>
          ) : (
            messages.map((msg) => (
              <ChatMessage
                key={msg.id}
                text={msg.text}
                sender={msg.sender}
                time={msg.time}
              />
            ))
          )}

          {isLoading && (
            <div className="message ai">
              <Loader />
            </div>
          )}

          <div ref={bottomRef}></div>
        </div>

        <div className="chat-input-area">

          <input
            type="text"
            placeholder="Message OmniAI..."
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") handleSend();
            }}
          />

          <button onClick={handleSend} disabled={isLoading}>
            {isLoading ? "Thinking..." : "Send"}
          </button>

        </div>

      </div>
    </main>
  </div>
);
}

export default TextAI;