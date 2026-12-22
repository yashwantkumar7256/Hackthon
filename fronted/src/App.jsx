import React, { useState } from 'react'
import ChatInput from './components/ChatInput'
import Sidebar from './components/Sidebar'
import axios from "axios"
import { useForm } from "react-hook-form"

const App = () => {
  
  const {register,handleSubmit,reset,formState:{errors}}=useForm()

  const [ans,setAns]=useState([])

const SubmitHandler= async (e)=>{
  const userId="yash"
  console.log(e)
 const res = await axios.post("http://localhost:3000/api/ai/chat",{ e,userId});
 console.log(res.data.answer)
 setAns(res.data.answer)
  
  alert("helo")
}

  return (

    

    <div>
<div>

<form action={handleSubmit(SubmitHandler)}>

<input {...register("question")} type="text" placeholder='enter your question' />

<button  type='submit'> submit</button>

</form>
  
</div>
      
      hello

      <div>
        <ChatInput/>
        <div className='bg-black h-100 w- text-white'>response : {ans}</div>
      </div>
    </div>
  )
}

export default App
