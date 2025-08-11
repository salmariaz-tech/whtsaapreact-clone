import { useState } from "react";
import Sidebar from "./components/Sidebar";
import MessageContainer from "./components/MessageContainer";
import "./App.css";

function App() {
  const [selectedChat, setSelectedChat] = useState(null);

  return (
    <div className="app-container">
      <Sidebar setSelectedChat={setSelectedChat} />
      <MessageContainer selectedChat={selectedChat} />
    </div>
  );
}

export default App;



