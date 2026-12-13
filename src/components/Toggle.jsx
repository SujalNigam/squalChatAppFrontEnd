import React from 'react';
import { PiDotsThreeOutlineFill } from "react-icons/pi";
import { PiDotsThreeOutlineVerticalFill } from "react-icons/pi";
import Logout from './Logout';
import styled from 'styled-components';
export const Toggle = ({a}) => {
    
  return (
    
    <>
    { a == 0 ? ( <Styledbtn className='togglebtninner' ><PiDotsThreeOutlineVerticalFill/></Styledbtn>):(
      <>
        <Styledbtn className='togglebtninner'><PiDotsThreeOutlineFill/></Styledbtn>
        
        </>
    )
       
    }
    
       
    
        
    </>
    
  )
}

const Styledbtn = styled.button`
  all: unset;
  color: white;
  font-size: 1.35rem;
  margin-top:0.2rem;


`;



