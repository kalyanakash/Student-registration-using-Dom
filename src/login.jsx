import React, { useState } from "react";

const Login = ({ switchToRegister }) => {
  const [form, setForm] = useState({ username: "", password: "" });

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();

    const storedUser = localStorage.getItem("username");
    const storedPass = localStorage.getItem("password");

    if (form.username === storedUser && form.password === storedPass) {
      alert("Login successful!");
    } else {
      alert("Invalid username or password");
    }
  };

  return (
    <div className="card">
      <h2>Login</h2>
      <form onSubmit={handleSubmit}>
        <label>Username *</label>
        <input name="username" value={form.username} onChange={handleChange} />

        <label>Password *</label>
        <input type="password" name="password" value={form.password} onChange={handleChange} />

        <button type="submit" className="submit-btn">Login</button>
      </form>

      <p className="switch-text" onClick={switchToRegister}>
        Don't have an account? Sign up
      </p>
    </div>
  );
};

export default Login;
