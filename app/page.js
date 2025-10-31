"use client"
import { useState } from "react"

const page = () => {
  const [title, settitle] = useState("");
  const [desc, setdesc] = useState("");
  const [mainTask, setmainTask] = useState([]);

  const submitHandler = (e) => {
    e.preventDefault()
    setmainTask([...mainTask, { title, desc }]);
    settitle("")
    setdesc("")

  }

  const deleteHandler = (index) => {
    let copyTask = [...mainTask]
    copyTask.splice(index,1)
    setmainTask(copyTask)
  }

  let renderTask = <h2>No Task Available</h2>

  if (mainTask.length > 0) {
    renderTask = mainTask.map((t, index,) => {
      return (
        <li key={index} className="" >
          <div className="flex items-center justify-between mb-5" key={index} >
            <h5 className="text-2xl font-bold" >{t.title}</h5>
            <h6 className="text-xl font-semibold" >{t.desc}</h6>
          </div>
          <button
            onClick={()=>{
              deleteHandler(index)
            } } 
            className="bg-red-500 px-2 py-1 rounded text-white font-bold"
          >Delete</button>
        </li>
      );
    });
  }


  return (
    <>
      <h1 className='bg-black text-amber-50 p-5 text-5xl font-bold text-center' >My TodoList</h1>

      <form onSubmit={submitHandler} >


        <input type="text"
          className='text-2xl border-4 m-5 px-5 py-3 rounded-xl'
          placeholder='Enter Title Here'
          value={title}
          onChange={(e) => {
            settitle(e.target.value)
          }}
        />



        <input type="text"
          className='text-2xl border-4 m-5 px-5 py-3 rounded-xl'
          placeholder='Enter Descriptionm Here'
          value={desc}
          onChange={(e) => {
            setdesc(e.target.value)
          }}
        />



        <button className='bg-black text-white text-3xl rounded-xl m-5 px-5 py-2 '>Add Task</button>
      </form>

      <hr />

      <div className='p-5 bg-slate-200' >
        <ul>
          {renderTask}
        </ul>
      </div>
    </>
  )
}

export default page