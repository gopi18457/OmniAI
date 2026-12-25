
function ConversationSidebar({
  conversations,
  activeConversationId,
  onSelectChat,
  onNewChat,
  onDeleteChat
}) {
  return (
    <aside className="conversation-sidebar">

     <button className="new-chat-btn" onClick={onNewChat}>
  <svg
    width="19"
    height="19"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
  >
    <path d="M12 5v14M5 12h14" />
  </svg>
  <span>New Chat</span>
</button>
      <h3>Recent Chats</h3>

      {conversations.map((chat) => (
        <div
          key={chat.id}
          className={
            activeConversationId === chat.id
              ? "conversation-item active"
              : "conversation-item"
          }
        >
          <span
            className="conversation-title"
            onClick={() => onSelectChat(chat.id)}
            title={chat.title}
          >
            {chat.title}
          </span>

          <button
            className="delete-chat-btn"
            onClick={() => onDeleteChat(chat.id)}
            title="Delete conversation"
            aria-label={`Delete ${chat.title}`}
          >
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M3 6h18" />
              <path d="M8 6V4h8v2" />
              <path d="M19 6l-1 14H6L5 6" />
              <path d="M10 11v5M14 11v5" />
            </svg>
          </button>
        </div>
      ))}

    </aside>
  );
}

export default ConversationSidebar;
