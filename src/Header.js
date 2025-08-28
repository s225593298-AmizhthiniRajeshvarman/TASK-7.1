 import React from "react";
import {useNavigate} from "react-router-dom";
import "./Header.css";  
const Header=()=>{
  const navigate=useNavigate();
  return (
    <header className="header">
      <h2>DEV@Deakin</h2>
      <input type="text" placeholder="Search..." />
      <button>Post</button>
      <button onClick={()=>navigate("/login")}>Login</button>
    </header>
  );
};
export default Header;
