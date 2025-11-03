import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Routes, Route, useNavigate } from "react-router";

import Login from './Login.jsx'
import Home from './Home.jsx';
import Publish from './Publish.jsx';
const token = localStorage.getItem("token") || sessionStorage.getItem("token");

createRoot(document.getElementById('root')).render(
  <BrowserRouter>
    <Routes>
      <Route path="/" element={<Login />} />
      <Route path="/home" element={<Home />}/>
      <Route path='/publish' element={<Publish />}/>
    </Routes>
  </BrowserRouter>
)
