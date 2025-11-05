import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { loginSuccess } from "../redux/userSlice";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import "../styles/auth.css";

const backimage = "https://img.freepik.com/free-photo/view-arrangement-with-keyboard-notebooks_23-2148847749.jpg?ga=GA1.1.1251035973.1747108618&semt=ais_hybrid&w=740";

const Login = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      // Send POST request to backend login endpoint
      const response = await axios.post("http://localhost:5000/api/login", { email, password });

      // Save JWT token in localStorage or sessionStorage
      localStorage.setItem("token", response.data.token);

      // Dispatch user info and token to Redux store
      dispatch(loginSuccess({ user: response.data.user, token: response.data.token }));

      // Navigate to portfolio or other protected route
      navigate("/portfolio");
    } catch (err) {
      setError("Invalid credentials or server error");
    }
  };

  return (
    <div className="auth-page" style={{ backgroundImage: `url(${backimage})`, backgroundSize: "contain", backgroundRepeat: "no-repeat", backgroundPosition: "center" }}>
      <div className="auth-container login-form">
        <h2>Login</h2>
        {error && <p style={{ color: "red" }}>{error}</p>}
        <form onSubmit={handleLogin}>
          <input type="email" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} required />
          <input type="password" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} required />
          <button type="submit">Login</button>
        </form>
        <p>Don't have an account? <a href="/signup">Register here</a></p>
      </div>
    </div>
  );
};

export default Login;
