import React from 'react'
import { useState,useEffect } from 'react'
import axios from 'axios'
import toast from 'react-hot-toast'
import { useNavigate } from 'react-router-dom'
const Home = ({setToken}) => {
    
    const [todos,setTodos]=useState([])
    const [error,setError]=useState(null)
    const [loading,setLoading]=useState(false)
    const [newTodo,setNewTodos]=useState("")
    const navigate=useNavigate();
    
    const [filter, setFilter] = useState("all"); // all | completed | pending
    const [search, setSearch] = useState("");
    
    useEffect(()=>{
      const fetchtodos=async()=>{
        try{
            setLoading(true)
            const response=await axios.get('http://localhost:3000/todo/fetch',{withCredentials:true,
                headers:{
                    "Content-Type":"application/json",
                }
            }
            )
            console.log(response.data)
            setTodos(response.data.todos)
            setError(null)
        }catch(error){
           setError("Failed to fetch todos")
        }finally{
            setLoading(false)
        }
      }
      fetchtodos();
    },[])
     const logout=async()=>{
      try{
        await axios.get("http://localhost:3000/user/logout",{withCredentials:true})
        toast.success("User logged out successfully")
        localStorage.removeItem("jwt");
       navigate('/login') 
       
      }catch(error){
        toast.error("Error during logged out")
      }
     }


    
    const todoCreate =async ()=>{
        if(!newTodo) return;
        try{
            const response= await axios.post("http://localhost:3000/todo/create",{
                text:newTodo,
                completed:false
            },{
              withCredentials:true
            })
            console.log(response.data)
            setTodos([...todos,response.data.newTodo])
            setNewTodos("")
        }catch(error){
             setError("Failed to create todos")
        }
    }

    const todoStatus=async(id)=>{
      const todo=todos.find((t)=>t._id==id)
      try{
       const response=await axios.put(`http://localhost:3000/todo/update/${id}`,{
        ...todo,
        completed:!todo.completed

       },{
        withCredentials:true
       })
       console.log(response.data.todo)
       setTodos(todos.map((t)=>t._id===id?response.data.todo:t))
      }catch(error){
           setError("Failed to update todos")
      }
    }
    const todoDelete= async(id)=>{
        try{

          await axios.delete(`http://localhost:3000/todo/delete/${id}`,{withCredentials:true})
          setTodos(todos.filter((t)=>t._id!==id))
         
        }catch(error){
          setError("Failed to update todos")
        }
    }

    const remainingtodos=todos.filter((todo)=>!todo.completed).length

    const completedCount = todos.filter(t => t.completed).length;
    const pendingCount = todos.length - completedCount;
    const filteredTodos = todos.filter((todo) =>
  todo.text.toLowerCase().includes(search.toLowerCase())
);
    
  return (
    <div className=' h-screen max-w-full bg-white '>
       <div className=' my-10 bg-gradient-to-br from-blue-50 to-blue-10 max-w-lg lg:max-w-xl rounded-lg shadow-lg  mx-8 sm:mx-auto p-6'>
      <h1 className='text-2xl font-semibold text-center mb-4'>Todo App</h1>
      <div className='flex mb-4 '>
       <input
  onChange={(e) => setNewTodos(e.target.value)}
  onKeyDown={(e) => e.key === "Enter" && todoCreate()}
  type="text"
  placeholder="Add a new todo"
  value={newTodo}
  className="flex-grow h-12 px-4 border border-r-0 rounded-l-full focus:outline-none focus:ring-2 focus:ring-blue-400"
/>

<button
  onClick={todoCreate}
  className="h-12 px-6 bg-blue-600 text-white rounded-r-full hover:bg-blue-700 transition"
>
  Add
</button>
      </div>
      <div className='flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-4'><div className=" flex gap-3 text-sm ">
    <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full">
      ✅ {completedCount} Completed
    </span>
    <span className="bg-yellow-100 text-yellow-700 px-3 py-1 rounded-full">
      ⏳ {pendingCount} Pending
    </span>
  </div><input
        type="text"
         placeholder="Search todos..."
         value={search}
         onChange={(e) => setSearch(e.target.value)} 
          className="w-full sm:w-60 p-2 border rounded-3xl focus:outline-none focus:ring-2 focus:ring-blue-400"
/> </div>
      
      
   {loading?(<div className='text-center justify-center'><span className='text-gray-500'>Loading...</span></div>):error?(<div className='text-center text-red-600 font-semibold'>{error}</div>):(
     <ul className='space-y-2 '>
      { filteredTodos.map((todo) => ( //
        <li key={todo._id || index} className='flex items-center justify-between p-3  bg-gray-100 shadow-lg rounded-md '>
        <div className='flex item-center gap-3 max-w-[65%] break-words '>
          <input type='checkbox' checked={todo.completed} onChange={()=>todoStatus(todo._id)}
           className='mr-2 '/>
          <span className={`${todo.completed?"line-through text-gray-800 font-semibold":""} break-words truncate max-w-[80%]`}>{todo.text}</span>
         </div>
         <div className='flex items-center gap-4 text-sm'><span className="text-xs text-gray-500">
  {new Date(todo.createdAt).toLocaleString()}
</span>
            <button onClick={()=>todoDelete(todo._id)} className=' text-gray-200 text-red-500 hover:text-red-800  text-sm cursor-pointer'>Delete</button></div>
          
          
        
      </li>
      ))}
       
    </ul>
   
   )
   }
     
    <button onClick={logout} className='mt-6 px-4 py-2 bg-red-500 text-white rounded-md hover:bg-red-800 duration-500 mx-auto block'>Logout</button>
    </div></div>
    
  )
}

export default Home
