import React, { useEffect, useState, useRef } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { io } from "socket.io-client";
import styled from "styled-components";
import { allUsersRoute, host } from "../utils/APIRoutes";
import ChatContainer from "../components/ChatContainer";
import Contacts from "../components/Contacts";
import Welcome from "../components/Welcome";
// import { host } from "../utils/APIRoutes";

export default function Chat() {
  const navigate = useNavigate();
  const socket = useRef();
  const [contacts, setContacts] = useState([]);
  const [currentChat, setCurrentChat] = useState(undefined);
  const [currentUser, setCurrentUser] = useState(undefined);
  useEffect(() => {
    const fetchCurrentUser = async () => {
      if (!localStorage.getItem(process.env.REACT_APP_LOCALHOST_KEY)) {
        navigate("/login");
      } else {
        
        try{
          const user = JSON.parse(
            localStorage.getItem(process.env.REACT_APP_LOCALHOST_KEY)
          );
          setCurrentUser(user);
        }
        catch(error){
          console.log(error);
        }
        
      }
    };
    fetchCurrentUser();
  }, []);
  
  // useEffect(() => {
  //   if (currentUser) {
  //     if (!socket.current) {
  //       socket.current = io(host);
  //     }
  //     socket.current.emit("add-user", currentUser._id);
  //   }
  // }, [currentUser]);
  const [socketReady, setSocketReady] = useState(false);
// ----
useEffect(() => {
  if (!currentUser) return;

  if (!socket.current) {
    socket.current = io(host, {
      auth: { token: localStorage.getItem("chat-app-token") },
    });
  }
  const s = socket.current;

  const register = () => s.emit("add-user", currentUser._id);
  s.on("connect", register);          // first connect and every reconnect
  if (s.connected) register();

  const onError = (err) => {
    if (err.message === "unauthorized") {
      localStorage.clear();
      navigate("/login");
    }
  };
  s.on("connect_error", onError);
  //   console.log("token present:", !!localStorage.getItem("chat-app-token"));
  // s.on("connect", () => console.log("socket connected:", s.id));
  // s.on("connect_error", (err) => console.log("socket error:", err.message));
  setSocketReady(true);

  return () => {
    s.off("connect", register);
    s.off("connect_error", onError);
  };
}, [currentUser]);
// ----
  


  useEffect(() => {
    const fetchContacts = async () => {
      if (currentUser) {
        if (currentUser.isAvatarImageSet && currentUser.avatarImage) {
          const { data } = await axios.get(`${allUsersRoute}/${currentUser._id}`);
          setContacts(data);
        } else {
          navigate("/setAvatar");
        }
      }
    };
    fetchContacts();
  }, [currentUser]);

  
  
  
  const handleChatChange = (chat) => {
    setCurrentChat(chat);
  };
  return (
    <>
      <Container>
        <div className="container">
          <Contacts contacts={contacts} changeChat={handleChatChange} />
          {currentChat === undefined || !socketReady ? (
              <Welcome />
            ) : (
              <ChatContainer currentChat={currentChat} socket={socket} />
            )}
        </div>
      </Container>
    </>
  );
}

const Container = styled.div`
  height: 100vh;
  width: 100vw;
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: 1rem;
  align-items: center;
  ${'' /* background-color: #131324; */}
  background-color: #131324;
  ${'' /* background-color: #fff; */}
  .container {
    height: 100vh;
    width: 100vw;
    background-color: #00000076;
    display: grid;
    grid-template-columns: 25% 75%;
    @media screen and (min-width: 721px) and (max-width: 1080px) {
      ${'' /* grid-template-columns: 35% 65%; */}
    }

  }
`;
