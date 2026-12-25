const STORAGE_KEY = "conversations";

export function getConversations() {
  return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
}

export function saveConversations(conversations) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(conversations));
}

export function createConversation() {
  const conversations = getConversations();

  const newConversation = {
    id: Date.now(),
    title: "New Conversation",
    messages: [],
    createdAt: new Date().toLocaleString()
  };

  saveConversations([...conversations, newConversation]);

  return newConversation;
}

export function deleteConversation(id) {
  const conversations = getConversations();

  const updatedConversations = conversations.filter(
    (conversation) => conversation.id !== id
  );

  saveConversations(updatedConversations);

  return updatedConversations;
}