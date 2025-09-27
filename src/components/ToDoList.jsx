import React, { useState } from 'react'
import './todos.css'

const ToDoList = () => {

    const [tasks, setTasks] = useState([
        {id:1,text:'Buy groceries',completedStatus:false},
        {id:2,text:'do the households',completedStatus:false},
    ])

    const [newTask, setNewTask] = useState('')
   

    function handleChange(e) {
       setNewTask(e.target.value)
    
    }

    function handleAddTask() {

        const newTaskObj = {
            id:Date.now(),
            text:newTask
        }

        setTasks([...tasks,newTaskObj])
    }

    function handleDelete(id) {


        const updatedTasks = tasks.filter(task => task.id !== id);
        setTasks(updatedTasks);
    }

    function handleToggle(id) {
        
      
        
    }

  return (
    <div>
        <h1>To-Do List</h1>

        <input 
        type="text"
        placeholder='Add text here..'
        onChange={handleChange}
        />
        <button
        onClick={handleAddTask}
        >Add Task</button>

        <ul>
            {
                tasks.map(task => {
                    return <li key={task.id} className='checkListStatus'>
                            <input 
                            type="checkbox" 
                            checked 
                            onChange={()=>handleToggle(task.id)}
                            />
                            <span>{task.text}</span>
                            <button
                            onClick={() =>handleDelete(task.id)}
                            >Delete</button>
                        </li>
                })
            }
    
        </ul>
    </div>
  )
}

export default ToDoList