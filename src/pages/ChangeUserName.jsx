import React, { useEffect, useState } from 'react'
import styled, { keyframes } from "styled-components";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { ChangeNameRoute } from '../utils/APIRoutes';
import { PiTicketBold } from "react-icons/pi";
import { PiTicketFill } from "react-icons/pi";
import together from "../assets/together.svg";
import { MdOutlineArrowBackIos } from "react-icons/md";
import { TiArrowBackOutline } from "react-icons/ti";
import { TiArrowBack } from "react-icons/ti";

// import toa

// const { MongoClient } = require('mongodb');

function ChangeUserName() {


  

    const navigate = useNavigate();

    const toastOptions = {
        position: "top-right",
        autoClose: 3000,  // Duration in milliseconds
        hideProgressBar: false,
        closeOnClick: true,
        pauseOnHover: true,
        draggable: true,
        progress: undefined,
    };
    const [hoveredBck, setHoveredBck] = useState(false);
    const [hovered, setHovered] = useState(false);
    const [isShaking, setIsShaking] = useState(false);

    const [NameObj,setNameObj] = useState({
        new_name : "",
        confirm_new_name: "",
    });

    

   

    function handleChange1(event){

        let a = event.target.value;
        // console.log(event.target.name);
        setNameObj((prev) => ({...prev,
            [event.target.name]: a, // Add or update the 'new_name' field

        }));
        // console.log(NameObj);
    }
    useEffect(()=>{
      console.log(NameObj);
    },[NameObj]);

      





    const  submitHandler = async (event) => {
        event.preventDefault();

        const value = localStorage.getItem(process.env.REACT_APP_LOCALHOST_KEY);

        // console.log(value.username);
if (value) {
  const parsedValue = JSON.parse(value);
  console.log(parsedValue._id); // prints the username from the parsed object
  const temp_id = parsedValue._id;
  console.log(`${NameObj.new_name} hello guys`);
  console.log(`from storage local : ${parsedValue.username} hello guys`);

//name matching----

if (NameObj.new_name === "" || NameObj.confirm_new_name=== "") {
  setIsShaking(true); // Start shaking
  setTimeout(() => setIsShaking(false), 500); // Stop shaking after 500ms
  toast.error("Fill both entries.",toastOptions);
  console.log("didn't match ");
  return; // Stop further execution
}
if (NameObj.new_name !== NameObj.confirm_new_name) {
  setIsShaking(true); // Start shaking
  setTimeout(() => setIsShaking(false), 500); // Stop shaking after 500ms
  toast.error("Names are not matching.",toastOptions);
  console.log("didn't match ");
  return; // Stop further execution
}







//   test 
    const temp_new_name = NameObj.new_name;
    const id = temp_id;
    try{
        const { data } = await axios.post(ChangeNameRoute, {
            temp_id,
            temp_new_name,
          });
            console.log("data: ", data); // Ensure this contains the correct updated user information.
        
            const updatedUser = data.user2;
            if (updatedUser) {
              localStorage.setItem(
                process.env.REACT_APP_LOCALHOST_KEY,
                JSON.stringify(updatedUser)
              );
              console.log("Updated LocalStorage:", localStorage.getItem(process.env.REACT_APP_LOCALHOST_KEY));
            }
            
      
      
      
      
      
          if (data.status === false) {
            toast.error(data.msg, toastOptions);
          }
          if (data.status === true) {
            localStorage.setItem(
              process.env.REACT_APP_LOCALHOST_KEY,
              JSON.stringify(data.user2)
            );
            console.log("hello here----");
            // const xyz = localStorage.getItem(process.env.REACT_APP_LOCALHOST_KEY);
            // console.log(localStorage.length);
            // console.log("key", process.env.REACT_APP_LOCALHOST_KEY);

//             const key = localStorage.getItem(undefined);
//         console.log(key._id);
// for (let i = 0; i < localStorage.length; i++) {
// //     // Get the key
//     const key = localStorage.key(i);
// //     // Get the value associated with the key
//     const val = localStorage.getItem(key);
// //     // const value = localStorage.getItem(username);
  
// //     // Print the key and value
//     console.log(`${key}: ${val}`);
//   }



            // xyz = JSON.parse(process.env.REACT_APP_LOCALHOST_KEY);
            // console.log(xyz);
      
            navigate("/");
          }
      //   test end 
      
      
      
      //   checkAndUpdateUsername(temp_id, NameObj.new_name);
      
      }
      catch(error){
        console.log("coming error is: ",error);
      }

    }
    else{
        console.log("no value coming from local storage after parsing");
    }
 


        // const data = JSON.parse(localStorage.getItem("userData"));
        // Loop through all keys in localStorage\
        // const key = localStorage.getItem(undefined);
        // console.log(key._id);
// for (let i = 0; i < localStorage.length; i++) {
// //     // Get the key
//     const key = localStorage.key(i);
// //     // Get the value associated with the key
//     const value = localStorage.getItem(key);
// //     // const value = localStorage.getItem(username);
  
// //     // Print the key and value
//     console.log(`${key}`);
//   }
        // console.log(value);
    }

  return (
    <NameChange>
        <div id='backpage'>
            <div id='container'>
                {/* <label htmlFor = 'username'>UserName:</label> */}
                <button className="backbtn" onMouseEnter={() => setHoveredBck(true)} onClick={()=>{navigate(-1);}}
      onMouseLeave={() => setHoveredBck(false)}>
                              {hoveredBck ? <TiArrowBack /> : <TiArrowBackOutline />}
                              </button>
                <div className="brand" id='currentlogo'>
                            <img className="logoimg" src={together} alt="logo" />
                            <h1>Squad</h1>
                          </div>
                <input className='inputfield' type = "text" id='username' name='new_name' placeholder='New Username' value={NameObj.new_name} onChange={handleChange1}></input>
                {/* <label htmlFor = 'ConfirmUsername'>ConfirmUsername:</label> */}
                <input className='inputfield' id='ConfirmUsername' name='confirm_new_name' placeholder='Confirm Username' value={NameObj.confirm_new_name} onChange={handleChange1}></input>
                {/* <button id='submit' onClick={submitHandler}><PiTicketBold/></button> */}
                <button className={isShaking ? "shake" : ""} id='submit' onClick={submitHandler}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {hovered ? <PiTicketFill /> : <PiTicketBold />}
      
    </button>
            </div>
        </div>
        <ToastContainer />
    </NameChange>
  )
}



const shakeAnimation = keyframes`
  0% { transform: translateX(0); }
  25% { transform: translateX(-5px); }
  50% { transform: translateX(5px); }
  75% { transform: translateX(-5px); }
  100% { transform: translateX(0); }
`;

const NameChange = styled.div`



    #container{
        position: relative;
        display: flex;
        flex-direction: column;
        align-items: flex-start;
        justify-content: flex-start;
        background-color: blue;
        width:25%;
        height: 75%;
        padding: 3rem;
        padding-top: 9rem;
        ${'' /* padding-left:1.8rem;
        padding-right:6rem; */}
        margin: auto;
        background-color: rgb(157 230 239 / 52%);
        ${'' /* height:100%; */}
        border-radius: 2rem;
        box-shadow: 0rem 0rem 1rem 1rem rgba(39, 73, 109, 0.1);

    }
    #backpage{
      background-color:white;
        display: flex;
        flex-direction: column;
        align-items: center;
        width:100vw;
        height:100vh;
    }
    .inputfield::placeholder {
  color: rgba(0, 0, 0, 0.2); /* Placeholder text opacity */
  font-style: italic;
}

    .inputfield{
      all:unset;
      outline:none;
      border:none;
      margin:0.5rem 3rem 0.5rem 0.5rem;
      ${'' /* border-radius: 0.3rem; */}
      padding: 0.5rem;
      border-bottom: 2px solid rgb(135, 192, 198) ;
      ${'' /* background-color: rgb(157 230 239 / 10%); */}
      background-color:transparent;
     
      ${'' /* opacity: 20%; */}
      margin-bottom:2rem;
      margin-top:0rem;
      font-family: "Prompt";
      ${'' /* color: rgba(0, 0, 0, 0.1); */}
      


     
      
      
    }
    ${'' /* #currentlogo{
      position: relative;
    } */}
    .brand {
      position: absolute;
      top:2rem;
      left:2rem;
    ${'' /* background-color: white;
    opacity: 75%;
    border-radius: 5%; */}
    display: flex;
    align-items: center;
    gap: 1rem;
    justify-content: center;
    img {
      height: 3.5rem;
      background-color: white;
      opacity: 80%;
      border-radius: 21%;
      padding: 0.5rem;
      box-shadow: 0rem 0rem 0.5rem 0.3rem rgba(39, 73, 109, 0.1);
    }
    h1 {
      color: #4015ff;
      color: #53358f;
      color: white;
      ${'' /* color: green; */}
      text-transform: uppercase;
      font-size: 1.3rem;
      font-weight:bold;
      
    }
  }

  .backbtn{
    all:unset;
    font-color:white;
    transition: opacity 0.5s ease-in-out;
    color: white;
    display:flex;
    align-items:center;
    justify-content: center;
    font-size: 1.3rem;
    padding:0.5rem;
    border-radius: 30%;
    background-color:rgb(52, 200, 211);
    left:-3rem;
    top:2.4rem;
    position:absolute;
  }
    #submit{
      all: unset;
      
      transition: background-color 0.3s ease;
      position:absolute;
      top:55%;
      left: 3.6rem;
      
      border-radius: 0.3rem;
      
    
      &.shake {
    animation: ${shakeAnimation} 0.5s ease-in-out;
  }
      background-color:rgb(56, 194, 209);
     
      ${'' /* margin: auto; */}
      width:1.5rem;
      color: white;
      display:flex;
      align-items:center;
      justify-content: center;
      border-radius: 0.7rem;
      font-size: 2rem;
      padding:0.1rem 0.5rem;
      ${'' /* padding-bottom: 0rem; */}
      ${'' /* padding-top: 0.5rem; */}
      box-shadow: 0rem 1rem 2rem 1rem rgba(39, 73, 109, 0.1);
      scale:1.2;
      
    }
`;

export default ChangeUserName;