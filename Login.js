import React, { useState } from 'react';
import './Login.css';
import { Navigate, useNavigate,  } from 'react-router-dom';
function Login() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [msg, setMsg] = useState('');
  const Navigate=useNavigate();

  const handleLogin = () => {
    if (username === 'admin' && password === 'password123') {
      Navigate('/Next')
    } else {
      setMsg('Invalid username or password');
    }
  };
  return (
    <div className="login">
      <h1>Login Page</h1>
      <label>
        Username:
        
        <input
          type="text"
          value={username}
          onChange={(e) => {
            setUsername(e.target.value);
            setMsg('');
          }}
          required
        />
      </label>
      <br />
      <label>
        Password:
        <input
          type="password"
          value={password}
          onChange={(e) => {
            setPassword(e.target.value);
          }}
          required
        />
      </label>
      <br />
      <button onClick={handleLogin}>Login</button>
      <p className="error-msg">{msg}</p>
    </div>
  );
}
export default Login;

