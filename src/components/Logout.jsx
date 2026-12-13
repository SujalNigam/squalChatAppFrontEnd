import React from "react";
import { useNavigate } from "react-router-dom";
import { BiPowerOff } from "react-icons/bi";
import styled from "styled-components";
import axios from "axios";
import { logoutRoute } from "../utils/APIRoutes";
export default function Logout() {
  const navigate = useNavigate();
  const logouthandleClick = async () => {
  try {
    const id = JSON.parse(
      localStorage.getItem(process.env.REACT_APP_LOCALHOST_KEY)
    )?._id;
    if (id) await axios.get(`${logoutRoute}/${id}`);
  } catch (err) {
    console.log("Logout request failed:", err.message);
  } finally {
    localStorage.clear();
    window.location.href = "/login";
  }
};
  return (
    <Button onClick={logouthandleClick}>
      {/* <BiPowerOff /> */}Logout
    </Button>
  );
}

const Button = styled.button`
  ${'' /* display: flex;
  justify-content: center;
  align-items: center;
  padding: 0.5rem;
  border-radius: 0.5rem;
 
  background-color:#20afaa;
  border: none;
  cursor: pointer;
  svg {
    font-size: 1.3rem;
    color: #ebe7ff;
  } */}
`;
