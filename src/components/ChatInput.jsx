import React, { useState } from "react";
import { BsEmojiSmileFill } from "react-icons/bs";
import { IoMdSend } from "react-icons/io";
import styled from "styled-components";
import Picker from "emoji-picker-react";

import { TbMoodSmileDizzy } from "react-icons/tb";
import { TiLocationArrowOutline } from "react-icons/ti";

export default function ChatInput({ handleSendMsg, onTyping }) {
  const [msg, setMsg] = useState("");
  const [showEmojiPicker, setShowEmojiPicker] = useState(false);
  const handleEmojiPickerhideShow = () => {
    setShowEmojiPicker(!showEmojiPicker);
  };

  const handleEmojiClick = (event, emojiObject) => {
    let message = msg;
    message += emojiObject.emoji;
    setMsg(message);
  };

  const sendChat = (event) => {
    event.preventDefault();
    if (msg.length > 0) {
      handleSendMsg(msg);
      setMsg("");
    }
  };

  return (
    <Container>
      
      <form className="input-container" onSubmit={(event) => sendChat(event)}>
      <div className="input-button-container">
      <div className="button-container">
        <div className="emojidiv">
          <TbMoodSmileDizzy onClick={handleEmojiPickerhideShow} />
          {showEmojiPicker && <Picker onEmojiClick={handleEmojiClick} />}
        </div>
      </div>
        <input
          type="text"
          placeholder="Type Here..."
          onChange={(e) => {
            setMsg(e.target.value);
            if (onTyping) onTyping();
          }}
          value={msg}
        />
        </div>
        <button type="submit">
          {/* <IoMdSend /> */}
          <TiLocationArrowOutline/>
        </button>
      </form>
    </Container>
  );
}

// const Container = styled.div`
//   display: grid;
//   align-items: center;
//   grid-template-columns: 5% 95%;
//   grid-template-columns: 100% 0%;
//   ${'' /* background-color: #008CC5; */}
//   ${'' /* background-color: #009C90; */}
//   ${'' /* background-color: #1E566B; */}
//   background-color:rgb(27, 168, 199);
//   // border-radius: 14px;
//   ${'' /* padding: 0 2rem; */}
//   padding-left:2rem;
//   @media screen and (min-width: 720px) and (max-width: 1080px) {
//     padding: 0 1rem;
//     gap: 1rem;
//   }
//   .button-container {
//     margin-left:0.5rem;
//     width: fit-content;
//     padding: 0.1rem;
//     display: flex;
//     align-items: center;
//     justify-content: center;
//     border:3px solid yellow;
//     border-radius:50%;
//     color: white;
//     ${'' /* gap: 1rem; */}
//     .emoji {
      
//       font-size: 0rem;
//       position: relative;
//       svg {
//         font-size: 2rem;
//         color: #ffff00c8;
//         cursor: pointer;
//       }
    
//       ${'' /* .emoji-picker-react {
        
//         position: absolute;
//         top: -350px;
        
//         background-color: #1E566B;
//         box-shadow: 0 5px 10px #9a86f3;
//         border-color: #9a86f3;
//         .emoji-scroll-wrapper::-webkit-scrollbar {
//           background-color: #080420;
//           width: 5px;
//           &-thumb {
//             background-color: #9af6f3;
//           }
//         }
//         .emoji-categories {
//           button {
//             filter: contrast(0);
//           }
//         }
//          .emoji-emoji {
//   font-size: 22px;
//   cursor: pointer;
//   padding: 5px;
// }
//         .emoji-search {
//           background-color: transparent;
//           border-color: #9af6f3;
//         }
//         .emoji-group:before {
//           background-color: #080420;
//           border-radius: 0.5rem;
//           padding:0rem 0.3rem;
//         }
//       } */}
//     }
//   }
  
//   .input-container {
//     position:relative;
//     ${'' /* border:2px solid blue; */}
//     width: 80%;
//     height: 2.8rem;
//     border-radius: 0.6rem;
//     display: flex;
//     align-items: center;
//     gap: 0.8rem;
//     background-color: #fff;
    
//     input {
//       width: 90%;
//       height: 60%;
//       background-color: transparent;
//       color: black;
//       border: none;
//       ${'' /* border:2px solid red; */}
//       padding-left: 1rem;
//       font-size: 1.2rem;

//       &::selection {
//         background-color: #9a86f3;
//         ${'' /* background-color: #000000; */}
//       }
//       &:focus {
//         outline: none;
//       }
//     }
//     button {
//       ${'' /* padding: 0.3rem 2rem; */}
//       position:absolute;
//       right:-3.3rem;
//       ${'' /* border:5px solid green; */}
//       border:none;
//       margin-left:1.5rem;
//       border-radius: 2rem;
//       display: flex;
//       justify-content: center;
//       align-items: center;
//       padding:0.4rem;
//       background-color:rgb(45, 119, 146);
//       background-color:rgb(188, 241, 253);
//       background-color: rgb(157 230 239 / 52%);
//       color: rgb(21, 130, 185);
      
      
//       ${'' /* border: none; */}
//       @media screen and (min-width: 720px) and (max-width: 1080px) {
//         padding: 0.3rem 1rem;
//         svg {
//           font-size: 1rem;
//         }
//       }
//       svg {
//         font-size: 2rem;
//         color: white;
//       }
//     }
//   }
// `;
const Container = styled.div`
background-color:rgb(86, 211, 222);
display:flex;
align-items: center;
justify-content: flex-start;
padding:0rem 2rem;
padding-left:4.5rem;
padding-bottom:0.2rem;
.input-button-container{
  display:flex;
  align-items:center;
  justify-content: center;
  height:3.9rem;
  width:60rem;
  background-color:white;
  ${'' /* border:0.8px solid black; */}
  border-radius: 1.7rem;
  
}
.input-container{
  button{
    cursor:pointer;
  }
  
  display:flex;
  align-items:center;
  justify-content: center;
  input{
    
    all:unset;
    background-color:transparent;
    border:none;
    width:55rem;
    height:2rem;
    font-size:1.05rem;
    border-radius: 0.3rem;
    margin:0rem 0.5rem;
  }
}
.button-container{
  background-color: white;
  border-radius:50%;
  
}
.emojidiv{
  position:relative;
  display:flex;
  justify-content:center;
  align-items:center;
  ${'' /* border:2px solid black; */}
  border-radius:50%;
  padding:0.4rem;
  background-color: rgb(86 211 222 / 15%);
  box-shadow: rgb(91 167 169 / 96%) 0px 0px 7px;

  ${'' /* padding:0rem 0rem; */}
  ${'' /* background-color:rgb(86, 211, 222); */}
  
  svg{
    cursor:pointer;
    font-size:2.5rem;
    color:black;
    ${'' /* background-color:white; */}
  }
}

.emojidiv:hover{
  background-color: rgb(181, 236, 242);
}
.emoji-picker-react{
  position:absolute;
  top:-350px;
  left:0rem;
    border: 2px solid rgb(58 203 214 / 45%);
    background-color: rgb(73 182 206 / 40%);
    box-shadow: rgb(91 167 169 / 96%) 0px 5px 10px;
    
  ${'' /* border-color: #9a86f3; */}
  .emoji{
    border:none;

  }

  .emoji-group{
    margin-left:1.5rem;
    padding:0rem 0.5rem;
    margin-top:0.2rem;
    
  }
  .emoji-group::before{
    background-color:rgb(149, 238, 240);
    border-radius:0.8rem;
    color:black;
    padding-left:0.5rem;

    
  }

  .emoji-scroll-wrapper::-webkit-scrollbar {
          background-color: #080420;
          width: 5px;
          &-thumb {
            background-color: #9af6f3;
         }
       }
  
  
 
  

  
}
button{
  color:white;
  background-color: rgb(57 204 230 / 63%);
  border-radius:50%;
  font-size:2.7rem;
  border:none;
  display:flex;
  align-items:center;
  justify-content:center;
  padding:0.3rem;
  margin-left:0.5rem;
  box-shadow: rgb(180 206 206 / 98%) 0px 0px 15px;
  background-color: rgb(51 179 211 / 95%);
}

@media (max-width: 1470px) {
    .input-container{
      input{
        width:50rem;
      }
      width:55rem;
    }
    .emojidiv{
      margin:0.2rem;
    }
    
  }

  @media (max-width: 1350px) {
    .input-container{
      input{
        width:45rem;
      }
      width:50rem;
    }
    
  }

  @media (max-width: 1230px) {
    .input-container{
      input{
        width:40rem;
      }
      width:45rem;
    }
    
  }

  @media (max-height: 650px) {
    .input-button-container{
      height:3rem;
      input{
        height:3rem;
      }
      .emojidiv{
        img{
          height:1rem;
        }
        padding:0rem;
      }
      
    }
    button{
        font-size:2rem;
      }
    
  }


  @media (max-width: 1085px) {
   
    .input-container{
      input{
        width:35rem;
      }
      width:40rem;
    }
   
  }
  @media (max-width: 978px) {
    .input-container{
      input{
        width:30rem;
      }
      width:35rem;
    }
   
  }
  @media (max-width: 876px) {
    .input-container{
      input{
        width:25rem;
      }
      width:30rem;
    }
   
  }

`;