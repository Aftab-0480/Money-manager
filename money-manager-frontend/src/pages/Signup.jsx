import "../pages/Signup.css";
import { useState } from "react";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router";
import axios from "axios";

export function Signup() {
  const [name, setName] = useState("");
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const {login} = useAuth();
  const navigate = useNavigate();

  const handleSignup = async (e) => {
    e.preventDefault();
      try{
        const response = await axios.post(
          "http://localhost:3000/user/signup",
          {
            name,
            username,
            email,
            password
          }
        );
        login(response.data.data, response.data.token);
        navigate("/dashboard");
      }catch(error){
        console.log(error);
      }
  }

  return (
    <div className="signup-container">
      <h1 className="signup-title">Signup Page</h1>

      <input
        className="signup-input"
        type="text"
        placeholder="Enter Your Name"
        value={name}
        onChange={(e)=> setName(e.target.value)}
      />

      <input
        className="signup-input"
        type="text"
        placeholder="Enter Username"
        value={username}
        onChange={(e)=> setUsername(e.target.value)}
      />

      <input
        className="signup-input"
        type="email"
        placeholder="Enter Your Email"
        value={email}
        onChange={(e)=> setEmail(e.target.value)}
      />

      <input
        className="signup-input"
        type="password"
        placeholder="Enter Password"
        value={password}
        onChange={(e)=> setPassword(e.target.value)}
      />

      <button onClick={handleSignup} className="signup-button">Signup</button>
    </div>
  );
}