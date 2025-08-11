const chats = [
  { name: "Mike Daisan", lastMessage: "This is last message", time: "2:44 pm" },
  { name: "Amelia Cuiree", lastMessage: "This is last message", time: "2:44 pm" },
  { name: "Olivia Mike", lastMessage: "This is last message", time: "2:44 pm" },
  { name: "Sophia Daisan", lastMessage: "This is last message", time: "2:44 pm" },
  { name: "David", lastMessage: "This is last message", time: "2:44 pm" },
  { name: "Stieve Smith", lastMessage: "This is last message", time: "2:44 pm" },
  { name: "Kade Uncle", lastMessage: "This is last message", time: "2:44 pm" },
];

function ChatList({ setSelectedChat }) {
  return (
    <div className="sidebar-chats">
      {chats.map((chat, idx) => (
        <div
          className="sidebar-chat"
          key={idx}
          onClick={() => setSelectedChat(chat)}
        >
          <div className="chat-avatar">
            <img src="/avatar.png" alt="" />
          </div>
          <div className="chat-info">
            <h4>{chat.name}</h4>
            <p>{chat.lastMessage}</p>
          </div>
          <div className="time">
            <p>{chat.time}</p>
          </div>
        </div>
      ))}
    </div>
  );
}

export default ChatList;


