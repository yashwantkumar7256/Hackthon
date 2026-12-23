import React, { useState } from 'react'
import axios from "axios"
import { useForm } from 'react-hook-form';


const App = () => {

  const [chat, setChat] = useState([])

  const { register, handleSubmit, reset } = useForm()

  const submitHandler = async (data) => {

    try {

      // API request
      const res = await axios.post(
        "http://localhost:3000/api/ai/chat",
        data
      )

      // Previous chat + new question and answer
      setChat((prev) => [
        ...prev,
        {
          question: data.question,
          answer: res.data.answer
        }
      ])

      reset()

    } catch (err) {
      console.log(err)
    }

  }

  return (
    <div className='bg-black h-screen flex flex-col'>

      {/* Chat Display */}
      <div className='h-[90vh] p-5 overflow-auto'>
       <div className="flex justify-center items-center py-6">
  <div className="bg-gradient-to-r from-amber-400 to-orange-500 text-zinc-950 text-xl sm:text-2xl font-extrabold tracking-wide uppercase px-8 py-3 rounded-full shadow-lg shadow-amber-500/20 border border-amber-300/50 transition-transform duration-300 hover:scale-105">
    0 Limits Welcomes You
  </div>
</div>
           
        {chat.map((item, index) => (

          <div key={index} className='mb-6'>

            {/* Question */}
            <div className='flex justify-end mb-3'>
              <div className='bg-blue-500 text-white p-3 rounded-2xl max-w-[70%]'>
                {item.question}
              </div>
            </div>

            {/* Answer */}
            <div className='flex justify-start'>
              <div className='bg-gray-800 text-white p-3 rounded-2xl max-w-[80%] whitespace-pre-wrap'>
                {item.answer}
              </div>
            </div>

          </div>

        ))}

      </div>

      {/* Input */}
      <div className='bg-white mx-5 mb-4 rounded-2xl flex items-center p-2'>

        <form
          onSubmit={handleSubmit(submitHandler)}
          className='flex w-full'
        >

          <input
            {...register("question", { required: true })}
            className='bg-amber-100 w-full p-3 rounded-2xl outline-none'
            type="text"
            placeholder='Ask your question...'
          />

          <button
            className='bg-blue-500 text-white rounded-xl px-5 mx-2'
            type='submit'
          >
            Send
          </button>

        </form>

      </div>


    </div>
  )
}

export default App