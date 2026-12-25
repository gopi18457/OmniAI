function ChatMessage({ text, sender, time }) {
  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(text);
      alert("Message copied!");
    } catch (error) {
      console.error("Copy failed:", error);
    }
  }

  return (
    <div className={`message ${sender}`}>
      <p>{text}</p>

      <small className="message-time">{time}</small>

      <button
        className="copy-btn"
        onClick={handleCopy}
        title="Copy message"
        aria-label="Copy message"
      >
        <svg
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <rect x="8" y="8" width="13" height="13" rx="2" />
          <path d="M16 8V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h3" />
        </svg>
      </button>
    </div>
  );
}

export default ChatMessage;