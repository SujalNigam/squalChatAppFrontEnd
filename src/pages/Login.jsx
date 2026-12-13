import React, { useState, useEffect } from "react";
import axios from "axios";
import styled from "styled-components";
import { useNavigate, Link } from "react-router-dom";
import Logo from "../assets/logo.svg";
import team from "../assets/team-svgrepo-com.svg";
import together from "../assets/together.svg";

import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { loginRoute } from "../utils/APIRoutes";

export default function Login() {
  const navigate = useNavigate();
  const [values, setValues] = useState({ username: "", password: "" });
  const toastOptions = {
    position: "bottom-right",
    autoClose: 8000,
    pauseOnHover: true,
    draggable: true,
    theme: "dark",
  };
  useEffect(() => {
    if (localStorage.getItem(process.env.REACT_APP_LOCALHOST_KEY)) {
      navigate("/");
    }
  }, []);

  const handleChange = (event) => {
    setValues({ ...values, [event.target.name]: event.target.value });
  };

  const validateForm = () => {
    const { username, password } = values;
    if (username === "") {
      toast.error("Email and Password is required.", toastOptions);
      return false;
    } else if (password === "") {
      toast.error("Email and Password is required.", toastOptions);
      return false;
    }
    return true;
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (validateForm()) {
      const { username, password } = values;
      const { data } = await axios.post(loginRoute, {
        username,
        password,
      });
      if (data.status === false) {
        toast.error(data.msg, toastOptions);
      }
      if (data.status === true) {
        localStorage.setItem(
          process.env.REACT_APP_LOCALHOST_KEY,
          JSON.stringify(data.user)
        );
        localStorage.setItem("chat-app-token", data.token);

        navigate("/");
      }
    }
  };

  return (
    <>
      <FormContainer>
        <form className="form" action="" onSubmit={(event) => handleSubmit(event)}>
          <div className="brand">
            <img className="logoimg" src={together} alt="logo" />
            <h1>Squad</h1>
          </div>
          <input
            type="text"
            placeholder="Username"
            name="username"
            onChange={(e) => handleChange(e)}
            min="3"
          />
          <input
            type="password"
            placeholder="Password"
            name="password"
            onChange={(e) => handleChange(e)}
          />
          <button type="submit">Log In</button>
          <span>
            {/* Don't have an account ? */}
             <Link to="/register">Register Now.</Link>
          </span>
        </form>
      </FormContainer>
      <ToastContainer />
    </>
  );
}

const FormContainer = styled.div`
  height: 100vh;
  width: 100vw;
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: 1rem;
  align-items: center;
  ${'' /* background: url('https://imgs.search.brave.com/cp3OEplyW_DQcyon3MO9ScspkCIK9sYgBBaudnapySs/rs:fit:860:0:0/g:ce/aHR0cHM6Ly93YWxs/cGFwZXJhY2Nlc3Mu/Y29tL2Z1bGwvNzMz/MTU4MS5qcGc'); */}
  ${'' /* background-image: url("./front-end/src/assets/new_back.jpg"); */}
  background: url('https://i.redd.it/ichgvpyuwpe61.jpg');
  object-fit: "cover";
  background-repeat : no-repeat;
  background-size: 100%;
  background-size: cover;
  

  .brand {
    ${'' /* background-color: white;
    opacity: 75%;
    border-radius: 5%; */}
    display: flex;
    align-items: center;
    gap: 1rem;
    justify-content: center;
    img {
      height: 5rem;
      background-color: white;
      opacity: 80%;
      border-radius: 21%;
      padding: 0.5rem;
    }
    h1 {
      color: #4015ff;
      color: #53358f;
      color: white;
      ${'' /* color: green; */}
      text-transform: uppercase;
    }
  }

  form {
    display: flex;
    flex-direction: column;
    gap: 2rem;
    background-color: rgba(0,0,0,20%);
    ${'' /* box-shadow: rgb(255, 255, 255) 0px 0px 20px; */}
    border-radius: 2rem;
    padding: 5rem;
    width: 30%;
    justify-content:center;
    align-items:center;
    &:hover{
      ${'' /* transition: background-color 2s rgba(0,0,0,50%) 1s; */}
      background-color: rgba(0,0,0,50%);
      transition: background-color 800ms linear;
    }
  }
  
  input {
    width:100%;
    background-color: rgba(255, 255, 255, 0.9);
    padding: 1rem;
    
    border: 0.1rem solid #100;
    border-radius: 0.7rem;
    color: black;
    ${'' /* width: 150%; */}
    font-size: 1rem;
    &:focus {
      border: 0.1rem solid #3082ab;
      outline: none;
    }
  }
  button {
    ${'' /* background-color: #4015ff; */}
    width: 40%;
    ${'' /* background-color: #006f51; */}
    background-color: #008080;
  
    
    color: white;
    padding: 1rem 2rem;
    border: none;
    font-weight: bold;
    margin: auto;
    cursor: pointer;
    border-radius: 1.5rem;
    font-size: 1rem;
    text-transform: uppercase;
    &:hover {
     
      background-color: #23b8ab;
    }
  }
  span {
    margin: auto;
    color: #fff;
    text-transform: uppercase;
    a {
      ${'' /* color: #4015ff; */}
      color: #00ff51;
      text-decoration: none;
      font-weight: bold;
    }
  }

  /* Media Queries for Responsive Design */

  @media (max-width: 1500px) {
    ${'' /* form {
      width: 80%;
      padding: 2rem;
    } */}

    .brand img {
      height: 4rem;
    }

    button {
      width: 60%;
      font-size: 0.9rem;
    }

    input {
      font-size: 0.9rem;
    }
  }

  @media (max-width: 1260px) {
    ${'' /* background-size: 120%; */}
    form {
      width: 50%;
      ${'' /* padding: 2rem; */}
    }

    .brand img {
      height: 4rem;
    }
    .brand{
      h1{
        font-size:2rem;
      }
    }

    button {
      width: 8rem;
      font-size: 0.9rem;
    }

    input {
      font-size: 0.9rem;
      width:80%;
    }
  }

  @media (max-width: 1170px) {
    ${'' /* background-size: 150%; */}
    

    
  }


  @media (max-width: 768px) {
    ${'' /* background-size: 230%; */}
    form {
      width: 80%;
      padding: 2rem;
    }

    .brand img {
      height: 4rem;
    }

    button {
      width: 8rem;
      font-size: 0.9rem;
    }

    input {
      font-size: 0.9rem;
      width:50%;
    }
  }

  @media (max-width: 480px) {
    ${'' /* background-size: 300%; */}
    form {
      width: 90%;
      padding: 1.5rem;
    }

    .brand img {
      height: 3rem;
    }

    .brand h1 {
      font-size: 1.5rem;
    }

    button {
      width: 7rem;
      font-size: 0.6rem;
      padding:0.7rem;
    }

    input {
      font-size: 0.8rem;
      padding: 0.8rem;
    }

    span {
      font-size: 0.8rem;
    }
  }

  @media (max-width: 375px) {
    ${'' /* background-size: 400%; */}
    input{
      width:70%;
    }
    
  }

  


`;
