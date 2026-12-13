import React, { useState, useEffect, useRef } from "react";
import styled from "styled-components";
import ChatInput from "./ChatInput";
import Logout from "./Logout";
import { v4 as uuidv4 } from "uuid";
import { sendMessageRoute, recieveMessageRoute} from "../utils/APIRoutes";
import axios from "axios";

export default function ChatContainer({ currentChat, socket }) {
  const [messages, setMessages] = useState([]);
  const [isTyping, setIsTyping] = useState(false);
  const scrollRef = useRef();
  const stopTimer = useRef();   // sender side: send "stop-typing" after a pause
  const hideTimer = useRef();   // receiver side: hide indicator if updates stop
  const lastEmit = useRef(0);

  // Load history when the chat changes
  useEffect(() => {
    const load = async () => {
      const data = JSON.parse(
        localStorage.getItem(process.env.REACT_APP_LOCALHOST_KEY)
      );
      const response = await axios.post(recieveMessageRoute, {
        from: data._id,
        to: currentChat._id,
      });
      setMessages(response.data);
    };
    load();
  }, [currentChat]);

  // Socket listeners: messages + typing
  useEffect(() => {
    const s = socket.current;
    if (!s) return;
    setIsTyping(false);

    const onMsg = ({ from, msg }) => {
      if (from === currentChat._id) {
        setMessages((prev) => [...prev, { fromSelf: false, message: msg }]);
        setIsTyping(false);
      }
    };
    const onTyping = ({ from }) => {
      if (from !== currentChat._id) return;
      setIsTyping(true);
      clearTimeout(hideTimer.current);
      hideTimer.current = setTimeout(() => setIsTyping(false), 3000);
    };
    const onStop = ({ from }) => {
      if (from === currentChat._id) setIsTyping(false);
    };

    s.on("msg-recieve", onMsg);
    s.on("typing", onTyping);
    s.on("stop-typing", onStop);

    return () => {
      s.off("msg-recieve", onMsg);
      s.off("typing", onTyping);
      s.off("stop-typing", onStop);
      clearTimeout(hideTimer.current);
      clearTimeout(stopTimer.current);
    };
  }, [currentChat]);

  // Called on every keystroke from ChatInput
  const handleTyping = () => {
    const now = Date.now();
    if (now - lastEmit.current > 1000) {          // don't spam the server
      socket.current.emit("typing", { to: currentChat._id });
      lastEmit.current = now;
    }
    clearTimeout(stopTimer.current);
    stopTimer.current = setTimeout(() => {         // 1.5s pause = stopped typing
      socket.current.emit("stop-typing", { to: currentChat._id });
      lastEmit.current = 0;
    }, 1500);
  };

  const handleSendMsg = async (msg) => {
    clearTimeout(stopTimer.current);
    socket.current.emit("stop-typing", { to: currentChat._id });
    lastEmit.current = 0;

    const data = JSON.parse(
      localStorage.getItem(process.env.REACT_APP_LOCALHOST_KEY)
    );
    socket.current.emit("send-msg", {
      to: currentChat._id,
      from: data._id,
      msg,
    });
    await axios.post(sendMessageRoute, {
      from: data._id,
      to: currentChat._id,
      message: msg,
    });
    setMessages((prev) => [...prev, { fromSelf: true, message: msg }]);
  };

  useEffect(() => {
    scrollRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);
  return (
    <Container>
      <div className="chat-header">
        <div className="user-details">
          <div className="avatar">
            <img
              src={`data:image/svg+xml;base64,${currentChat.avatarImage}`}
              alt=""
            />
          </div>
          <div className="username">
            <h3>{currentChat.username}</h3>
            {isTyping && <span className="typing">typing...</span>}
          </div>
        </div>
        {/* <Logout /> */}
      </div>
      <div className="chat-messages">
        {messages.map((message) => {
          return (
            <div ref={scrollRef} key={uuidv4()}>
              <div
                className={`message ${
                  message.fromSelf ? "sended" : "recieved"
                }`}
              >
                <div className="content ">
                  <p>{message.message}</p>
                </div>
              </div>
            </div>
          );
        })}
      </div>
      <ChatInput handleSendMsg={handleSendMsg} onTyping={handleTyping} />
    </Container>
  );
}

const Container = styled.div`
 z-index:2;
  display: grid;
  grid-template-rows: 10% 80% 10%;
  gap: 0.1rem;
  overflow: hidden;
  @media screen and (min-width: 720px) and (max-width: 1080px) {
    ${'' /* grid-template-rows: 15% 70% 15%; */}
  }
  .chat-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    ${'' /* background-color: #1E566B; */}
    background-color: rgb(122,178,178);
    padding: 0 0.7rem;
    .user-details {
      display: flex;
      align-items: center;
      gap: 0.5rem;
      margin-top:0.3rem;
      .avatar {
        img {
          height: 3rem;
        }
      }
      .username {
        h3 {
          color: white;
        }
        h3::first-letter{
         text-transform: capitalize;
        }
      }
      .typing {
        color: white;
        font-size: 0.8rem;
        font-style: italic;
      }
    }
  }
  .chat-messages {
    padding: 1rem 2rem;
    display: flex;
    flex-direction: column;
    gap: 1rem;
    overflow: auto;
    ${'' /* background-color: #1E566B; */}
    background-color: #1E6B62;
    background-color: white;



    &::-webkit-scrollbar {
      width: 0.2rem;
      &-thumb {
        background-color: #fffff39;
        width: 0.1rem;
        border-radius: 1rem;
      }
    }
    .message {
      display: flex;
      align-items: center;

     
      .content {
        max-width: 40%;
        overflow-wrap: break-word;
        padding: 1rem;
        font-size: 1.1rem;
        ${'' /* border-radius: 2rem; */}
        border-radius: 1.2rem 0rem 1.2rem 1.2rem;
        color: #fff;
        @media screen and (min-width: 720px) and (max-width: 1080px) {
          max-width: 70%;
        }
      }
    }
    .sended {
      justify-content: flex-end;
      .content {
        ${'' /* background-color: #008CC5; */}
        background-color: #0FCCAA;
      }
    }
    .recieved {
      justify-content: flex-start;
      .content {
        ${'' /* background-color: #008CC5; */}
        background-color: #0FCCAA;
        border-radius: 0rem 1.2rem 1.2rem 1.2rem;
      }
    }
  }

  @media (max-width: 1085px) {
    .chat-messages{
      .message{
        .content{
      
        font-size:0.9rem;
      
    }
      }
     
    
    }
    
  }
`;
