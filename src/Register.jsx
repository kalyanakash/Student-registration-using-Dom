import React, { useState } from "react";

const Register = ({ switchToLogin }) => {
  const [form, setForm] = useState({
    username: "",
    email: "",
    phone: "",
    dob: "",
    gender: "",
    course: "",
    address: "",
    password: "",
    confirm: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const { username, email, phone, dob, gender, course, address, password, confirm } = form;

    if (!username || !email || !phone || !dob || !gender || !course || !address || !password || !confirm) {
      alert("All fields are mandatory");
      return;
    }

    const gmailPattern = /^[a-zA-Z0-9._%+-]+@gmail\.com$/;
    if (!gmailPattern.test(email)) {
      alert("Enter a valid Gmail address (example@gmail.com)");
      return;
    }

    if (phone.length !== 10 || isNaN(phone)) {
      alert("Phone number must be 10 digits");
      return;
    }

    const passwordPattern = /^(?=.*[a-z])(?=.*[A-Z])(?=.*[\W_]).{8,}$/;
    if (!passwordPattern.test(password)) {
      alert(
        "Password must be at least 8 characters and include:\n" +
          "- One uppercase letter\n" +
          "- One lowercase letter\n" +
          "- One special character"
      );
      return;
    }

    if (password !== confirm) {
      alert("Passwords do not match");
      return;
    }

    localStorage.setItem("username", username);
    localStorage.setItem("password", password);

    alert("Registration successful!");
    switchToLogin();
  };

  return (
    <div className="card">
      <h2>Sign Up</h2>
      <form onSubmit={handleSubmit}>
        <label>Username *</label>
        <input name="username" value={form.username} onChange={handleChange} />

        <label>Email *</label>
        <input type="email" name="email" value={form.email} onChange={handleChange} />

        <label>Phone Number *</label>
        <input name="phone" value={form.phone} onChange={handleChange} />

        <label>Date of Birth *</label>
        <input type="date" name="dob" value={form.dob} onChange={handleChange} />

        <label>Gender *</label>
        <select name="gender" value={form.gender} onChange={handleChange}>
          <option value="">Select</option>
          <option>Male</option>
          <option>Female</option>
          <option>Other</option>
        </select>

        <label>Course *</label>
        <select name="course" value={form.course} onChange={handleChange}>
          <option value="">Select</option>
          <option>CSE</option>
          <option>ECE</option>
          <option>IT</option>
        </select>

        <label>Address *</label>
        <textarea name="address" value={form.address} onChange={handleChange}></textarea>

        <label>Password *</label>
        <input type="password" name="password" value={form.password} onChange={handleChange} />

        <label>Confirm Password *</label>
        <input type="password" name="confirm" value={form.confirm} onChange={handleChange} />

        <button type="submit" className="submit-btn">Sign Up</button>
      </form>

      <p className="switch-text" onClick={switchToLogin}>
        Already have an account? Login
      </p>
    </div>
  );
};

export default Register;
