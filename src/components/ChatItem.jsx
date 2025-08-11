function ChatItem({ chat, setSelectedChat }) {
  return (
    <div className="sidebar-chat" onClick={() => setSelectedChat(chat)}>
      <div className="chat-avatar">
        <img src="/avatar.png" alt="" />
      </div>
      <div className="chat-info">
        <h4>{chat.name}</h4>
        <p>{chat.message}</p>
      </div>
      <div className="time">
        <p>2:44 pm</p>
      </div>
    </div>
  );
}

export default ChatItem;

