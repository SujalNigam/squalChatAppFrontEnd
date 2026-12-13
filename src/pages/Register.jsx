import React, { useState, useEffect } from "react";
import axios from "axios";
import styled from "styled-components";
import { useNavigate, Link } from "react-router-dom";
import Logo from "../assets/logo.svg";
import team from "../assets/team-svgrepo-com.svg";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { registerRoute } from "../utils/APIRoutes";
import together from "../assets/together.svg";

export default function Register() {
  const navigate = useNavigate();
  const toastOptions = {
    position: "bottom-right",
    autoClose: 5000,
    pauseOnHover: true,
    draggable: true,
    theme: "dark",
  };
  const [values, setValues] = useState({
    username: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  useEffect(() => {
    if (localStorage.getItem(process.env.REACT_APP_LOCALHOST_KEY)) {
      navigate("/");
    }
  }, []);

  const handleChange = (event) => {
    setValues({ ...values, [event.target.name]: event.target.value });
  };

  const handleValidation = () => {
    const { password, confirmPassword, username, email } = values;
    if (password !== confirmPassword) {
      toast.error(
        "Password and confirm password should be same.",
        toastOptions
      );
      return false;
    } else if (username.length < 3) {
      toast.error(
        "Username should be greater than 3 characters.",
        toastOptions
      );
      return false;
    } else if (password.length < 8) {
      toast.error(
        "Password should be equal or greater than 8 characters.",
        toastOptions
      );
      return false;
    } else if (email === "") {
      toast.error("Email is required.", toastOptions);
      return false;
    }

    return true;
  };

  // function capitalizeFirstChar(str) {
  //   if (!str) return ""; // Handle empty or undefined strings
  //   return str.charAt(0).toUpperCase() + str.slice(1);
  // }

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (handleValidation()) {
      const { email, username, password } = values;
      // username = capitalizeFirstChar(username);
      const { data } = await axios.post(registerRoute, {
        username,
        email,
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
        <form action="" onSubmit={(event) => handleSubmit(event)}>
          <div className="brand">
            <img src={together} alt="logo" />
            <h1>Squad</h1>
          </div>
          <input
            type="text"
            placeholder="Enter your Username"
            name="username"
            onChange={(e) => handleChange(e)}
          />
          <input
            type="email"
            placeholder="Enter your Email"
            name="email"
            onChange={(e) => handleChange(e)}
          />
          <input
            type="password"
            placeholder="Enter your Password"
            name="password"
            onChange={(e) => handleChange(e)}
          />
          <input
            type="password"
            placeholder="Confirm Password"
            name="confirmPassword"
            onChange={(e) => handleChange(e)}
          />
          <button type="submit">Create Account</button>
          <span>
            Already have an account ? <Link to="/login">Login.</Link>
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
  position: absolute;
  z-index: -1;
  
  background: url('https://i.redd.it/ichgvpyuwpe61.jpg');
  object-fit: "cover";
  background-repeat : no-repeat;
  background-size: 100%;
 
  .brand {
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
      color: #fff;
      font-weight: 3000;
      text-transform: uppercase;
    }
  }
  form {
    display: flex;
    flex-direction: column;
    gap: 2rem;
    background-color: transparent;
    background-color: rgba(0,0,0,30%);
  
    border-radius: 2rem;
    padding: 3rem 5rem;
    &:hover{
      background-color: rgba(0,0,0,50%);
      transition: background-color 800ms linear;
    }
  }
  input {
    background-color: rgba(255, 255, 255, 0.9);
    padding: 1rem;
    ${'' /* border: 0.1rem solid #4015ff; */}
    border-radius: 0.7rem;
    color: black;
    width: 100%;
    font-size: 1rem;
    &:focus {
      border: 0.1rem solid #3082ab;
      outline: none;
    }
  }
  button {
    ${'' /* background-color: #4015ff; */}
    ${'' /* background-color: #007f51; */}
    background-color: #008080;
    color: white;
    padding: 1rem 1rem;
    border: none;
    font-weight: bold;
    cursor: pointer;
    border-radius: 1rem;
    font-size: 1rem;
    text-transform: uppercase;
    transition: .2s all ease;
     &:hover {
    
       background-color: #23b8ab;
     }
  }
  span {
    color: white;
    text-transform: uppercase;
    a {
      ${'' /* color: #4015ff; */}
      color: #40ff51;
      text-decoration: none;
      font-weight: bold;
    }
  }
`;
