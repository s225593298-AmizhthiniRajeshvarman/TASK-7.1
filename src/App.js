import React, {useState} from "react";
import {BrowserRouter as Router, Routes, Route, Navigate} from "react-router-dom";
import Header from "./Header";
import Login from "./Login";
import Register from "./Register";
import Home from "./Home";
function App(){
  const[loggedIn, setLoggedIn] = useState(false);
  return(
    <Router>
      <Header/>
      <Routes>
        <Route path="/" element={<Home loggedIn={loggedIn}/>}/>
        <Route path="/login" element={<Login setLoggedIn={setLoggedIn}/>}/>
        <Route path="/signup" element={<Register/>}/>
        <Route path="*" element={<Navigate to="/"/>}/>
      </Routes>
    </Router>
  );
}
export default App;
