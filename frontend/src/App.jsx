import React, { useState } from 'react'
import Home from './components/Home'
import { Route, Routes,Navigate } from 'react-router-dom'
import Login from './components/Login'
import Signup from './components/Signup'
import PageNotFound from './components/PageNotFound'
import toast, { Toaster } from 'react-hot-toast';
const App = () => {
  const [token,setToken] =useState(localStorage.getItem("jwt")) 
  return (
    <div>
      <Routes>
      <Route path="/" element={token?<Home setToken={setToken}/>:<Navigate to={"/login"}/>}/>
       <Route path="/login" element={<Login setToken={setToken}/>}/>
        <Route path="/signup" element={<Signup setToken={setToken}/>}/>
        <Route path="*" element={<PageNotFound/>}/>
    </Routes>
    <Toaster />
    </div>
    
    
  )
}

export default App
