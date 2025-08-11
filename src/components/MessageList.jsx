function MessageList() {
  return (
    <div className="message-content">
      <p className="chat-message">
        This is a message.<span className="chat-timestamp">11:33 pm</span>
      </p>
      <p className="chat-message chat-sent">
        This is a message.<span className="chat-timestamp">11:34 pm</span>
      </p>
      <p className="chat-message">
        This is a message.<span className="chat-timestamp">11:35 pm</span>
      </p>
      <p className="chat-message chat-sent">
        This is a message.<span className="chat-timestamp">11:40 pm</span>
      </p>
    </div>
  );
}

export default MessageList;


