import { useState } from 'react';
import { useNavigate } from "react-router";

import './App.css';
import './Login.css';

function Publish() {

  const [eventName, setEventName] = useState("");
  const [eventDescription, setEventDescription] = useState("");

  const navigate = useNavigate();

  const submit = async (e) => {
    e.preventDefault();

    const token = localStorage.getItem("token") || sessionStorage.getItem("token");

    const formData = new FormData();
    formData.append("name",eventName);
    formData.append("description",eventDescription)

    const res = await fetch("http://localhost:3000/events/publish", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}` 
    },
      body: formData,
    })

    if (res.ok) {
      navigate("/home")
    }
  }



  return (
    <>
      <div className='login-form'>
        <h1>Publish event</h1>
        <form onSubmit={submit}>
          <label htmlFor='name'>Name</label>
          <input id='name' type='name' placeholder='Event name' onChange={(e) => setEventName(e.target.value)}></input>
          <label htmlFor='desc'>Event description</label>
          <input id='desc' type='textbox' placeholder='Event description' onChange={(e) => setEventDescription(e.target.value)}></input>

          <button type='submit'>Publish</button>
        </form>
      </div>
    </>
  )
}

export default Publish
