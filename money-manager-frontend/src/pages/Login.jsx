import axios from "../../api";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router";
import { useState } from "react";

import "../pages/Login.css";

export function Login() {
  const { login } = useAuth(); // it will provide the login function from the AuthContext
  const navigate = useNavigate(); // it will allow us to navigate to different routes programmatically

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleLogin = async (e) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      const response = await axios.post("/user/login", {
        username,
        password,
      });
      // console.log(response.data);

      login(response.data.data, response.data.token); // gives this to login function so that it could set user and token to provide for every other components
      navigate("/dashboard"); //it will navigate to dashboard after login
    } catch (error) {
      console.log(error);
    }
  };

  if (isLoading) {
    return (
      <div className="login-container"> 
        <p>Loading...</p>
      </div>
    );
  }

  return (
    <div className="login-container">
      <h1 className="login-title">Login Page</h1>

      <input
        className="login-input"
        type="text"
        placeholder="Username"
        value={username}
        onChange={(e) => setUsername(e.target.value)}
      />

      <input
        className="login-input"
        type="password"
        placeholder="Password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />

      <button className="login-button" onClick={handleLogin}>
        Login
      </button>
      <button className="sign-up-button" onClick={() => navigate("/signup")}>
        Sign Up
      </button>
    </div>
  );
}
