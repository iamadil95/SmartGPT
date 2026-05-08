
import './App.css';
import Sidebar from "./Sidebar.jsx";
import ChatWindow from "./ChatWindow.jsx";
import {MyContext} from "./MyContext.jsx";
import { useState } from "react";
import {v1 as uuid1} from "uuid";

function App() {
  const [prompt, setPrompt] = useState(""); // state to hold our prompts

const [reply,setReply] = useState(null); // state to hold our replies
  const [currThreadId, setCurrThreadId] = useState(uuid1());   
  const [prevChats, setPrevChats] = useState([]); //stores all previous chats of our current thread
  const [newChat, setNewChat] = useState(true); // state to manage new chat creation 

  const providerValues = {
    prompt, setPrompt,
    reply, setReply,
    currThreadId, setCurrThreadId,
    newChat, setNewChat,
    prevChats, setPrevChats
  }; // passing down our values

  return (
    <div className='app'>
      <MyContext.Provider values={providerValues}>
      <Sidebar />
      <ChatWindow />
      </MyContext.Provider>
    </div>
  )
}

export default App
