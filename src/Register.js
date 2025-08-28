import React, { useState } from "react";
import {useNavigate} from "react-router-dom";
import {collection, addDoc} from "firebase/firestore";
import {db} from "./firebase";
import bcrypt from "bcryptjs";
import "./Register.css";
const Register=()=>{
  const[formData,setFormData]=useState({
    name:"",
    email:"",
    password:"",
    confirmPassword:""
  });
  const [error,setError]=useState("");
  const navigate=useNavigate();
  const handleChange=(e)=> {
    setFormData(prev=>({...prev,[e.target.name]:e.target.value}));
  };
  const validateEmail=(email) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  const handleSubmit =async(e)=>{
    e.preventDefault();
    setError("");
    const{name,email,password,confirmPassword}=formData;
    if (!name || !email || !password || !confirmPassword) {
      setError("Fill all fields.");
      return;
    }
    if(!validateEmail(email)) {
      setError("Invalid email.");
      return;
    }
    if(password.length<6) {
      setError("Password min 6 chars.");
      return;
    }
    if (password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }
    try{
      const hashedPassword = await bcrypt.hash(password, 10);
      const usersCollection = collection(db, "users");
      await addDoc(usersCollection, {
        name,
        email,
        password: hashedPassword,
        createdAt: new Date()
      });
      navigate("/login"); 
    } catch {
      setError("Registration failed.");
    }
  };
  return (
    <div className="register-container">
      <h3>Create a DEV@Deakin Account</h3>
      <form onSubmit={handleSubmit} className="register-form">
        <input
          type="text"
          name="name"
          value={formData.name}
          onChange={handleChange}
          placeholder="Name*"
          className="register-input"
          autoComplete="name"/>
        <input
          type="email"
          name="email"
          value={formData.email}
          onChange={handleChange}
          placeholder="Email*"
          className="register-input"
          autoComplete="email"/>
        <input
          type="password"
          name="password"
          value={formData.password}
          onChange={handleChange}
          placeholder="Password*"
          className="register-input"
          autoComplete="new-password"/>
        <input
          type="password"
          name="confirmPassword"
          value={formData.confirmPassword}
          onChange={handleChange}
          placeholder="Confirm password*"
          className="register-input"
          autoComplete="new-password"/>
        <button type="submit" className="register-button">Create</button>
      </form>
      {error && <p className="register-error">{error}</p>}
    </div>
  );
};
export default Register;
