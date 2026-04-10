import React, { useState } from "react";
import "./App.css";

function App() {
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [errors, setErrors] = useState({});

  const handleSubmit = (e) => {
    e.preventDefault();

    let newErrors = {};

    if (username.length < 3) {
      newErrors.username = "Username must be at least 3 characters.";
    }

    if (!email.includes("@")) {
      newErrors.email = 'Please enter a valid email containing "@"';
    }

    if (password.length < 8) {
      newErrors.password = `Password is too short (${password.length}/8 characters)`;
    }

    setErrors(newErrors);

    if (Object.keys(newErrors).length === 0) {
      alert("Form submitted successfully!");
    }
  };

  return (
    <div className="app">
      <div className="form-box">
        <h2>Create an Account</h2>

        <form onSubmit={handleSubmit}>
 
          <label>Username :</label>
          <input
            type="text"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            className={errors.username ? "input error-border" : "input"}
          />
          {errors.username && <p className="error">{errors.username}</p>}

          <label>Email :</label>
          <input
            type="text"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className={errors.email ? "input error-border" : "input"}
          />
          {errors.email && <p className="error">{errors.email}</p>}

          <label>Password :</label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className={errors.password ? "input error-border" : "input"}
          />
          {errors.password && <p className="error">{errors.password}</p>}

          <button type="submit" className="btn">
            Register
          </button>
        </form>
      </div>
    </div>
  );
}

export default App;