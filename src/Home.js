import React from "react";
import "./Home.css";
const Home=({loggedIn})=>{
  return(
    <div className="home-container">
      {loggedIn ?(
        <>
          <h2>Welcome to the Home Page!</h2>
          <p>You have successfully logged in.</p>
        </>
      ):(
        <h2>Please login first to access the home page.</h2>
      )}
    </div>
  );
};
export default Home;
