import ChatList from "./ChatList";

function Sidebar({ setSelectedChat }) {
  return (
    <div className="sidebar">
      <div className="header">
        <div className="avatar">
          <img src="/avatar.png" alt="" />
        </div>
        <div className="chat-header-right">
          <img src="/circle-notch-solid.svg" alt="" />
          <img src="/chat.svg" alt="" />
          <img src="/more.svg" alt="" />
        </div>
      </div>

      <div className="sidebar-search">
        <div className="sidebar-search-container">
          <img src="/search-solid.svg" alt="" />
          <input type="text" placeholder="Search or start new chat" />
        </div>
      </div>

      <ChatList setSelectedChat={setSelectedChat} />
    </div>
  );
}

export default Sidebar;


