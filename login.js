import React, { useState } from "react";
import axios from "axios";

const Login = () => {
  const [user, setUser] = useState({ username: "", password: "" });

  const login = async () => {
    const res = await axios.post("http://127.0.0.1:5004/login", user);
    localStorage.setItem("token", res.data.token);
    alert("Login Successful!");
  };

  return (
    <div className="login-container">
      <h2>🔑 Login</h2>
      <input type="text" placeholder="Username" onChange={(e) => setUser({ ...user, username: e.target.value })} />
      <input type="password" placeholder="Password" onChange={(e) => setUser({ ...user, password: e.target.value })} />
      <button onClick={login}>Login</button>
    </div>
  );
};

export default Login;