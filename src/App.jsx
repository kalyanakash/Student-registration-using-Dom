import React, { useState } from "react";
import Register from "./Register";
import Login from "./login";
import "./App.css";

function App() {
  const [showLogin, setShowLogin] = useState(true);

  return (
    <div className="app-container">
      <h1 className="title">User Registration</h1>
      <div className="wrapper">
        {showLogin ? (
          <Login switchToRegister={() => setShowLogin(false)} />
        ) : (
          <Register switchToLogin={() => setShowLogin(true)} />
        )}
      </div>
    </div>
  );
}

export default App;
