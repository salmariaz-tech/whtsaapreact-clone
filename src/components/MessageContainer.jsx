import MessageList from "./MessageList";
import MessageFooter from "./MessageFooter";

function MessageContainer({ selectedChat }) {
  if (!selectedChat) {
    return (
      <div className="message-container">
        <div className="header">
          <div className="chat-title">
            <div className="avatar">
              <img src="/avatar.png" alt="" />
            </div>
            <div className="message-header-content">
              <h4>Select a chat</h4>
              <p>to start messaging</p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="message-container">
      <div className="header">
        <div className="chat-title">
          <div className="avatar">
            <img src="/avatar.png" alt="" />
          </div>
          <div className="message-header-content">
            <h4>{selectedChat.name}</h4>
            <p>online</p>
          </div>
        </div>
        <div className="chat-header-right">
          <img src="/search-solid.svg" alt="" />
          <img src="/avatar.png" alt="" />
        </div>
      </div>

      <MessageList />
      <MessageFooter />
    </div>
  );
}

export default MessageContainer;


