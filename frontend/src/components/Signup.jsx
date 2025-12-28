import React from 'react'
import {useState} from 'react'
import { Link ,useNavigate} from 'react-router-dom'
import axios from 'axios'
import toast from 'react-hot-toast'
const Signup = ({setToken}) => {


  const [username,setUserName] = useState("")
  const [email,setEmail] = useState("")
  const [password,setPassword] = useState("")
  const navigate=useNavigate()

  const handleRegister=async(e)=>{
    e.preventDefault();
    try{
      const {data}=await axios.post("http://localhost:3000/user/signup",{
        username,
        email,
        password,
      },{
        withCredentials:true,
        headers:{
          "Content-Type":"application/json"
        }
      })
      console.log(data)
    toast.success(data.message || "User register successfully");
    localStorage.setItem("jwt",data.token)
    setToken(data.token)
    navigate("/login")
    setUserName("")
    setEmail("")
    setPassword("")
     
    }catch(error){
      console.log(error.response.data.message)
      toast.error(error.response.data.message || "User registration failed")
    }
  }
   

  return (
    <div>
     <div>
      <div className='flex h-screen items-center justify-center bg-gray-100'>
        <div className='w-full max-w-md p-8 bg-white rounded-lg shadow-lg'>
          <form onSubmit={handleRegister}>
            <div className='mb-4 '>
              <h2 className='text-2xl font-semibold mb-5 text-center'>Signup</h2>
              <label className='block mb-2 font-semibold' htmlFor=''>Username</label>
              <input value={username}
              onChange={(e)=>setUserName(e.target.value)} className='w-full p-3 border border-gray-300 rounded focus:outline-none focus-ring-2 focus:ring-blue-500' type='text' placeholder='Enter Username' />
            </div>
            <div className='mb-4'>
              <label htmlFor=''>Email</label>
              <input value={email}
              onChange={(e)=>setEmail(e.target.value)} className='w-full p-3 border border-gray-300 rounded focus:outline-none focus-ring-2 focus:ring-blue-500' type='text' placeholder='Enter Email' />
            </div>
            <div className='mb-4'>
              <label htmlFor=''>Password</label>
              <input value={password} onChange={(e)=>setPassword(e.target.value)} className='w-full p-3 border border-gray-300 rounded focus:outline-none focus-ring-2 focus:ring-blue-500' type='text' placeholder='Enter Password' />
            </div>
            <button type="submit" className='w-full bg-blue-600 text-white hover:bg-blue-900 duration-300 rounded-xl font-semibold p-3 '>Signup</button>
            <p className='mt-4 text-center text-gray-600'>Already have an account? <Link to='/login' className='text-blue-600 hover:underline'>Login</Link></p>
          </form>
        </div>
      </div>
     </div>
    </div>
  )
}

export default Signup
