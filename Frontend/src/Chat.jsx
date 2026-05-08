import "./Chat.css";
import { useContext } from "react";
import { MyContext } from "./MyContext.jsx"; 

function Chat() {
const {newChat, prevChats} = useContext(MyContext); // consuming our context values

    return (
        <>
            {newChat && <h1>What should we dive into?   </h1>}
            <div className="chats">
                <div className="userDiv">
                    <p className="userMessage">
User Message
                    </p>
                </div> 
                <div className="gptDiv">
                    <p className="gptMessage">
                    GPT Message    
</p>
                </div>
        </div>
        </>
    )
}

export default Chat;