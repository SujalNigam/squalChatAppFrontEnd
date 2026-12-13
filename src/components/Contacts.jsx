import React, { useState, useEffect } from "react";
import styled from "styled-components";
import Logo from "../assets/logo.svg";
import together from "../assets/together.svg";
import Logout from "./Logout";
import {Toggle} from "../components/Toggle.jsx";
import { MdOutlineArrowBackIos } from "react-icons/md";
// import { Link } from "react-router-dom";
import { useNavigate } from "react-router-dom";
// import { useEffect } from "react";
// import { recieveLastMessageRoute } from "../utils/APIRoutes.js";







export default function Contacts({ contacts, changeChat }) {
  const navigate = useNavigate();
  const [currentUserName, setCurrentUserName] = useState(undefined);
  const [currentUserImage, setCurrentUserImage] = useState(undefined);
  const [currentSelected, setCurrentSelected] = useState(undefined);
  const [a, setA] = useState(undefined);
  const [b, setB] = useState(undefined);
  useEffect(async () => {
    const data = await JSON.parse(
      localStorage.getItem(process.env.REACT_APP_LOCALHOST_KEY)
    );
    setCurrentUserName(data.username);
    setCurrentUserImage(data.avatarImage);
    setA(data.a || 0);  // Default to 0 if no value found
    setB(data.b || 0);
    
  }, []);
  
 

  useEffect(() => {
    const savedChat = JSON.parse(localStorage.getItem("currentChat"));
    if (savedChat) {
      setCurrentSelected(savedChat.index);
      changeChat(savedChat.contact); // Call the function to restore the chat state
    }
  }, [contacts]);
  
  const changeCurrentChat = (index, contact) => {
    setCurrentSelected(index);
    changeChat(contact);
  
    // Persist the selected chat to localStorage
    const savedChat = {
      index: index,
      contact: contact, // Assuming `contact` is serializable
    };
    localStorage.setItem("currentChat", JSON.stringify(savedChat));
  };
  

  const toggleHandlera = () => {
    const newA = !a;
    setA(newA);
    const data = JSON.parse(localStorage.getItem(process.env.REACT_APP_LOCALHOST_KEY)) || {};
    data.a = newA;
    localStorage.setItem(process.env.REACT_APP_LOCALHOST_KEY, JSON.stringify(data));
  };
  
  const toggleHandlerb = () => {
    const newB = !b;
    setB(newB);
    const data = JSON.parse(localStorage.getItem(process.env.REACT_APP_LOCALHOST_KEY)) || {};
    data.b = newB;
    localStorage.setItem(process.env.REACT_APP_LOCALHOST_KEY, JSON.stringify(data));
  };
  

  const changeBtoOne = () =>{
    const newB = 1;
    setB(newB);
     const data = JSON.parse(localStorage.getItem(process.env.REACT_APP_LOCALHOST_KEY)) || {};
    data.b = newB;
    localStorage.setItem(
      process.env.REACT_APP_LOCALHOST_KEY,
      JSON.stringify(data)
    );
  }
  const changeBtoZero = () =>{
    const newB = 0;
    setB(newB);
     const data = JSON.parse(localStorage.getItem(process.env.REACT_APP_LOCALHOST_KEY)) || {};
    data.b = newB;
    localStorage.setItem(
      process.env.REACT_APP_LOCALHOST_KEY,
      JSON.stringify(data)
    );
  }

  const handlebothab = () =>{
    toggleHandlera();
    changeBtoOne();
  }
  return (
    <>
      {currentUserImage && currentUserImage && (
        <Container>
          <div className="current-user" >
           
            <div className="username">
              <h2>{currentUserName}</h2>
            </div>
            {/* <div className="lgbtn"><Logout></Logout></div> */}



            
            <div className={"togglebtn"} >
            {/* <Toggle a ={a} ></Toggle> */}
            <div className={`avatar ${a==0? "":"toggleborder"} `}  onClick={toggleHandlera}>
              <img
                src={`data:image/svg+xml;base64,${currentUserImage}`}
                alt="avatar"
              />
            </div>
            </div>

            <div className={`togglediv ${a==0? "hide":""} `}> <button className="stngbtn" onClick={handlebothab } >Settings</button><br></br>
            <br></br>
            {/* <button>Logout</button>  */}
            <Logout/></div>

           
            
          </div>
          
          <div className="contacts">
          {
            b == 1? (
              <div className={`settingpage ${b==0? "hide":""}`}>
              <button className="backbtn" onClick={changeBtoZero}>
              <MdOutlineArrowBackIos/>
              </button>
              <span onClick={()=>{
                navigate("/ChangeUserName");
              }}>Change UserName</span>
              <br></br>
              <br></br>
              <span onClick={()=>{
                navigate("/SetAvatar");
              }}>Set Avatar</span>
              <br></br>
              <br></br>
              <span>About</span>
            </div>
            ):
            (
              contacts.map((contact, index) => {
              return (
                <div
                  key={contact._id}
                  className={`contact ${
                    index === currentSelected ? "selected" : ""
                  }`}
                  onClick={() => changeCurrentChat(index, contact)}
                >
                  <div className="avatar">
                    <img
                      src={`data:image/svg+xml;base64,${contact.avatarImage}`}
                      alt=""
                    />
                  </div>
                  <div className="username">
                    <h3>{contact.username}</h3>
                  </div>
                  {/* //new last message insertion */}





                  {/* //new last message insertion */}
                </div>
              );
            })
            )
          }

         
          
           
          </div>
          <div className="brand">
          <span className="biglogo">
            <img className="logo1" src={together} alt="logo" />
            </span>
            <h3>Squad</h3>
          </div>
        </Container>
      )}
    </>
  );
}
const Container = styled.div`
  display: grid;
  grid-template-rows: 10% 75% 15%;
  overflow: hidden;
  ${'' /* background: rgb(0,181,255); */}
  ${'' /* background: #CDE8E5; */}
  background-color: #7AB2B2;
  background-color: rgb(205,232,229);
  background-color: rgb(238,247,255);
  ${'' /* background-color: black; */}
  ${'' /* background: radial-gradient(circle, rgba(0,181,255,1) 3%, rgba(0,174,245,1) 9%, rgba(43,49,49,1) 100%); */}


  ${'' /* prev */}
  ${'' /* background: radial-gradient(circle, rgba(0,255,245,1) 3%, rgba(0,255,245,1) 9%, rgba(43,49,49,1) 100%); */}

  .biglogo{
    background-color: white;
    border-radius: 1rem;
    padding: 0.5rem;
    display:flex;
    align-items:center;
    justify-content:center;
  }
  .brand {
    display: flex;
    align-items: center;
    gap: 1rem;
    justify-content: center;
    z-index:2;
    img {
      height: 2rem;
    }
    h3 {
      color: rgb(150,150,200);
      text-transform: uppercase;
    }
  }
  .contacts {
    display: flex;
    flex-direction: column;
    align-items: center;
    overflow: auto;
    gap: 0.5rem;
    margin-top: 1.2rem;
    padding-top: 0.5rem;
    &::-webkit-scrollbar {
      width: 0.2rem;
      &-thumb {
        ${'' /* background-color: #ffffff39; */}
        ${'' /* background-color: #CDE8E5; */}

        background-color: black;
        background-color: rgba(19, 203, 236, 0.63);

        ${'' /* background-color: #00ffff39; */}
        width: 0.1rem;
        border-radius: 1rem;
      }
    }
    .contact {
      background-color: #ffffff35;
      background-color: #7AB2B2;
      background-color: #CDE8E5;
      background-color: rgb(238,247,255);
      ${'' /* background-color: black; */}
      ${'' /* background-color: #4D868C; */}
      ${'' /* background-color: rgb(122,178,178); */}
      ${'' /* border-radius: 1.3rem;
      box-shadow: rgb(79, 125, 133) 1px 1px 5px 0px; */}
      
        

      ${'' /* background-color: #000; */}
      min-height: 4rem;
      cursor: pointer;
      width: 93%;
      width: 100%;
      ${'' /* border-radius: 0.2rem; */}
      padding: 0.4rem;
      display: flex;
      gap: 1rem;
      align-items: center;
      
      ${'' /* justify-content:center; */}
      transition: 0.5s ease-in-out;
      .avatar {
        display:flex;
      align-items:center;
      justify-content:center;
        img {
          height: 3rem;
        }
      }
      .username {
        
        ${'' /* h3::first-letter {
          text-transform: capitalize;
        } */}
        h3 {
          ${'' /* margin-left:0.5rem; */}
          color: rgb(50,50,110);
          ${'' /* color: rgb(255, 255, 255); */}
          }
          
        }
      }
    
    .selected {
      ${'' /* background-color: #008cc5; */}
      ${'' /* background-color: #00f0c0; */}
      ${'' /* background-color: rgb(77,134,156); */}
      ${'' /* background-color: rgb(0,0,0); */}
      border-radius: 1.8rem;
      width: 97%;
      box-shadow: rgb(123,123,123) 1px 1px 10px 0px;
      ${'' /* box-shadow: rgb(255, 255, 255) 0px 0px 15px; */}
    }
  }

  .current-user {
    position: relative;
     ${'' /* margin-top: 0.4rem; */}
    ${'' /* margin-left: 0.1rem;
    margin-right: 0.25rem;  */}
    
    border-radius: 0 0 1rem 1rem;
    box-shadow:  2px 2px 40px 1px rgb(79, 125, 133);
   
    ${'' /* background-color: #008cc5; */}
    background-color: #009080;
    background-color: rgb(77,134,156);
    background-color: rgb(57 204 230 / 63%);
    padding: 2rem 0.3rem 2rem 0rem;
    display: flex;
    justify-content: flex-start;
    align-items: center;
    ${'' /* padding-right: 1rem; */}
    gap: 0.7rem;
    .avatar {
      ${'' /* padding:0rem; */}
      ${'' /* height: 3.4rem; */}
      ${'' /* display:flex;
      align-items:center;
      justify-content:center; */}
      img {
       
        height: 3.4rem;
        max-inline-size: 95%;
        margin-top:0.2rem;
        margin-left:0.3rem;
      }
      img:hover{
        ${'' /* border:1px solid white; */}
        border-radius:50%;
      }
    }
    
    .username {
      ${'' /* h2::first-letter {
          text-transform: capitalize;
        } */}
      h2 {
        margin-left: 0.5rem;
        color: white;
      }
    }
    @media screen and (min-width: 721px) and (max-width: 1080px) {
      gap: 0.5rem;
      .username {
        h2 {
          font-size: 1.5rem;
        }
      }
      
    }
   
  }
  .lgbtn{
    justify-self: flex-end;
    margin-left: auto;
    
  }
  .togglebtn{
    justify-self: flex-end;
    margin-left: auto;
    cursor:pointer;
  }
  .hide{
    animation: fadeOut 0.5s forwards;
  display: none;
    ${'' /* transition: 0.2 ease-in-out; */}
    visibility: hidden;
    display: none;
    opacity: 0;
    ${'' /* transform: translate(100px, -50px); */}
    animation: fadeOutScale 0.5s ease-in; /* Using custom keyframe */
    scale: 0;
  }
  .togglediv{
    ${'' /* transition: opacity 0.25s ease, visibility 0.25s ease,
    transform 0.25s ease,
    scale 0.07s ease; */}
    z-index:2;
    display: block;
    border-radius:0.8rem 0rem 0.8rem 0.8rem;
    ${'' /* transition: transform 0.2s ease, opacity 0.2s ease, visibility 0.2s ease, scale 0.2s ease;  */}
    transform-origin: top right; /* Point where scaling begins */
    animation: fadeIn 0.5s forwards;
      position: absolute;
    top:3.7rem;
    right: 1rem;
    padding: 1rem;
    ${'' /* width: 3rem; */}
    ${'' /* height: 5rem; */}
    background-color: rgb(137, 240, 244);
    opacity: 60%;
    color: white;
    scale:1;
     /* Animation for toggle visibility */
     animation: fadeInScale 0.8s ease-out; /* Using custom keyframe */
    button {
      all: unset;
      cursor: pointer;
      color: rgb(0, 0, 0);
      border-radius: 0.3rem;
      padding: 0.2rem;
      font-size: 1rem;
    }
    
  }

   /* Define animations using keyframes */
   @keyframes fadeInScale {
    0% {
      opacity: 0;
      transform: scale(0.8);
    }
    100% {
      opacity: 1;
      transform: scale(1);
    }
  }

  @keyframes fadeOutScale {
    0% {
      opacity: 1;
      transform: scale(1);
    }
    100% {
      opacity: 0;
      transform: scale(0.8);
    }
  }

  .toggleborder img{
    border: 0.2rem solid white;
    border-radius: 50%;
    padding:0.2rem;
  }
  @keyframes slideIn {
    0% {
      opacity: 0;
      transform: translateX(50px);
    }
    100% {
      opacity: 1;
      transform: translateX(0);
    }
  }
  
  .settingpage{
    font-size: 1.2rem;
    font-weight: bold;
    animation: slideIn 0.1s ease-out;

    span,button{
      cursor:pointer;
    }
   
  }
  
  .backbtn {
  all: unset;
  font-size: 1rem;
  padding: 0.5rem;
  border-radius: 30%;
  background-color: rgb(27, 168, 199);
  position: absolute;
  top: 5.8rem;
  left: -100px; /* Start completely off-screen to the left */
  z-index: 10;

  /* Add sliding animation */
  animation: backBtnSlideIn 0.4s ease-out forwards; /* ensures it retains its final position */
  opacity: 0; /* Initially invisible */
  visibility: hidden; /* Make sure it's hidden */
  transition: transform 0.2s ease, background-color 0.3s ease;
}

@keyframes backBtnSlideIn {
  0% {
    opacity: 0; /* Initially invisible */
    visibility: hidden; /* Make sure it's not visible */
    transform: translateX(-100px); /* Start off-screen to the left */
  }
  100% {
    opacity: 1; /* Fully visible */
    visibility: visible; /* Make it visible */
    transform: translateX(7rem); /* Slide to its final position */
  }
}

.backbtn:hover {
  transform: scale(1.1);
  background-color: rgb(57, 204, 230);
}


@media (max-width: 1088px){
  .backbtn{
      font-size:0.8rem;
    }
}


@media (max-width: 720px) {
    .current-user{
      .avatar{
        img{
          height:2.7rem;
        }
      }
      h2{
        font-size:1.3rem;
      }
    }
     .contacts{
      .contact {
        min-height:0rem;
        .avatar{
          img{
            height: 2.5rem;
          }
        }
        h3{
          font-size:1rem;
        }
     }
     }
     .brand{
      img{
        height:1.5rem;
      }
      .biglogo{
        padding:0.3rem;
        
        border-radius:0.5rem;
      }
      h3{
        font-size:0.7rem;
      }
     }


    
    
    
  }

  @media (max-width: 570px) {
    .current-user{
      .avatar{
        img{
          height:2rem;
        }
      }
      h2{
        font-size:1rem;
      }
    }
     .contacts{
      .contact {
        gap:0.6rem;
        .avatar{
          img{
            height: 2rem;
          }
        }
        h3{
          font-size:0.7rem;
        }
     }
     }
     .brand{
      gap:0.5rem;
      img{
        height:1.2rem;
      }
      .biglogo{
        padding:0.3rem;
        
        border-radius:0.5rem;
      }
      h3{
        font-size:0.5rem;
      }
     }


    
    
    
  }


  
`;
