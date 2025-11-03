import { useState } from 'react';
import { useNavigate } from "react-router";

import './App.css';
import './Login.css';

function Login() {

  const [currentForm, setCurrentForm] = useState(false);
  
  const [loginEmail, setLoginEmail] = useState("");
  const [loginPassword, setLoginPassword] = useState("");
  const [loginRemember, setLoginRemember] = useState(false);

  const [registerEmail, setRegisterEmail] = useState("");
  const [registerPassword, setRegisterPassword] = useState("");
  const [registerPassword2, setRegisterPassword2] = useState("");
  const [registerRemember, setRegisterRemember] = useState(false);

  const changeForm = () => {
    setCurrentForm(!currentForm);
  }

  const navigate = useNavigate();

  const login = async (e) => {
    e.preventDefault();

    console.log(loginEmail);
    console.log(loginPassword);
    console.log(loginRemember);

    const res = await fetch("http://localhost:3000/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({"email": loginEmail, "password": loginPassword }),
    })

    const data = await res.json();

    if (res.ok && data.token) {
      const storage = loginRemember ? localStorage : sessionStorage;
      storage.setItem("token", data.token);
      navigate("/home")

    }
  }

  const register = async () => {
    if (registerPassword !== registerPassword2) return;

    const res = await fetch("http://localhost:3000/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({email: registerEmail, password: registerPassword }),
    })

    const data = await res.json();

    if (res.ok && data.token) {
      const storage = registerRemember ? localStorage : sessionStorage;
      storage.setItem("token", data.token);
      navigate("/home")
    }

    return data;
  }

  return (
    <>
      {currentForm == false && <div className='login-form'>
        <h1>Login</h1>
        <form onSubmit={login}>
          <label htmlFor='email'>E-mail</label>
          <input id='email' type='email' placeholder='email@provider.com' onChange={(e) => setLoginEmail(e.target.value)}></input>
          <label htmlFor='password'>Password</label>
          <input id='password' type='password' onChange={(e) => setLoginPassword(e.target.value)}></input>
          <div className='remember-check'>

            <input id='remember' type='checkbox' onChange={(e) => setLoginRemember(e.target.checked)}></input>
            <label htmlFor='remember'>Remember me</label>
          </div>
          <button type='submit'>Login</button>
        </form>
        <p>Don't have an account? <a onClick={changeForm}>Sign-up</a></p>
      </div>
      }
      {currentForm == true && <div className='login-form'>
        <h1>Register</h1>
        <form onSubmit={register}>
          <label htmlFor='email'>E-mail</label>
          <input id='email' type='email' placeholder='email@provider.com' onChange={(e) => setRegisterEmail(e.target.value)}></input>
          <label htmlFor='password'>Password</label>
          <input id='password' type='password' onChange={(e) => setRegisterPassword(e.target.value)}></input>
          <label htmlFor='repeatPass'>Repeat password</label>
          <input id='repeatPass' type='password' onChange={(e) => setRegisterPassword2(e.target.value)}></input>
          <label htmlFor='repeatPass' className='info'>Password must be at least 8 characters long, include uppercase and lowercase letters, numbers, and special characters.</label>
          <div className='remember-check'>

            <input id='remember' type='checkbox' onChange={(e) => setRegisterRemember(e.target.checked)}></input>
            <label htmlFor='remember'>Remember me</label>
          </div>
          <button type='submit'>Register</button>
        </form>
        <p>Already have an account? <a onClick={changeForm}>Login</a></p>
      </div>
      }
    </>
  )
}

export default Login
