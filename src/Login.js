import React, {useState} from "react";
import {useNavigate} from "react-router-dom";
import {collection, query, where, getDocs} from "firebase/firestore";
import {db} from "./firebase";
import bcrypt from "bcryptjs";
import "./Login.css"; 
const Login=({ setLoggedIn })=>{
  const[formData, setFormData]=useState({email:"",password:"" });
  const[error,setError] = useState("");
  const navigate=useNavigate();
  const handleChange= (e) => {
    setFormData(prev=>({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };
  const handleSubmit=async (e)=>{
    e.preventDefault();
    setError("");
    const { email,password } = formData;
    if(!email || !password){
      setError("Please enter both email and password.");
      return;
    }
    try{
      const usersCollection = collection(db, "users");
      const q = query(usersCollection, where("email", "==", email));
      const querySnapshot = await getDocs(q);
      if (querySnapshot.empty){
        setError("Invalid email or password.");
        return;
      }
      const userDoc = querySnapshot.docs[0];
      const userData = userDoc.data();
      const isPasswordValid = await bcrypt.compare(password, userData.password);
      if (isPasswordValid) {
        setLoggedIn(true);
        navigate("/home");
      } else {
        setError("Invalid email or password.");
      }
    } catch (err) {
      console.error("Login error:", err);
      setError("An error occurred during login. Please try again.");
    }
  };
  return(
    <div className="login-container">
      <form onSubmit={handleSubmit} className="login-form">
        <label className="login-label">Your email</label>
        <input
          type="email"
          name="email"
          value={formData.email}
          onChange={handleChange}
          placeholder="Your email"
          className="login-input"
          required/>
        <label className="login-label">Your password</label>
        <input
          type="password"
          name="password"
          value={formData.password}
          onChange={handleChange}
          placeholder="Your password"
          className="login-input"
          required/>
        <button type="submit" className="login-button">Login</button>
      </form>
      <button
        type="button"
        onClick={() => navigate("/signup")}
        className="signup-button">
        Sign up
      </button>
      {error && <p className="login-error">{error}</p>}
    </div>
  );
};
export default Login;
