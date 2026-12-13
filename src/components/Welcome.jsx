import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import styled from "styled-components";
// import Logout from "./Logout";
import Logout from "./Logout";

export default function Welcome() {
  const navigate = useNavigate();
  const [userName, setUserName] = useState("");
  useEffect(async () => {
    setUserName(
      await JSON.parse(
        localStorage.getItem(process.env.REACT_APP_LOCALHOST_KEY)
      ).username
    );
  }, []);
  return (
    <>
      {/* <img src={Robot} alt="" /> */}

   
      <Container>
      <div className="center-box">
      <h1>
        Welcome, <span>{userName}!</span>
      </h1>
      {/* <h3>Let's Connect with people.</h3> */}
      <h3>LET'S COME TOGETHER.</h3>
      {/* <Logout/> */}
      </div>
      
      </Container>
      </>
    
  );
}




const Container = styled.div`
 background: url('https://i.redd.it/ichgvpyuwpe61.jpg');
  object-fit: "cover";
  background-repeat : no-repeat;
  background-size: cover;
  z-index:2;
  display: flex;
  justify-content: center;
  align-items: center;
  color: white;
  flex-direction: column;
  text-transform: uppercase;
  ${'' /* background-color: #1E566B; */}
 
  ${'' /* background-color: rgb(122,178,178); */}

  .center-box{
    display:flex;
    align-items:center;
    justify-content:center;
    flex-direction:column;
    background-color: rgba(0,0,0,40%);
    box-shadow: rgb(255, 255, 255) 0px 0px 20px;
    border-radius: 2rem;
    padding: 5rem;
    
  }
  img {
    ${'' /* height: 30rem; */}
  }
  span {
    ${'' /* color: #4e0eff; */}
    color: #4effe0;

  }

  @media (max-width: 1080px) {
    ${'' /* background-size: 400%; */}
    .center-box{
      padding:4rem;
    }
    
    
  }
  @media (max-width: 900px) {
    ${'' /* background-size: 400%; */}
    .center-box{
      padding:3rem;
    }
    h1{
      font-size:1.5rem;
    }
    h3{
      font-size:0.8rem;
    }
    
    
  }
  @media (max-width: 720px) {
    ${'' /* background-size: 400%; */}
    .center-box{
      padding:2.5rem;
    }
    h1{
      font-size:1.2rem;
    }
    h3{
      font-size:0.7rem;
    }
    
    
  }
  

  @media (max-width: 570px) {
    ${'' /* background-size: 400%; */}
    .center-box{
      padding:2.2rem;
    }
    h1{
      font-size:1rem;
    }
    h3{
      font-size:0.6rem;
    }
    
    
  }
`;
