import React, {useState} from 'react'
import "./ToDoList.css"
function ToDOList(){
    const [tasks,setTasks]=useState([]);
    const [newTask,setNewTask]=useState("");
    const [taskDate,setTaskDate]=useState("");
    const [taskTime,setTaskTime]=useState("");
    function handleInputChange(event){
        setNewTask(event.target.value);

    }
    function handleDateChange(event){
        setTaskDate(event.target.value);
    }
    function handleTimeChange(event){
        setTaskTime(event.target.value);
    }
    function addTask(){
if(newTask.trim() !== ""){
    const newTaskObject={
        text:newTask,
        date:taskDate,
        time:taskTime

    };
    setTasks(t => [...t,newTaskObject]);
    setNewTask("");
    setTaskDate("");
    setTaskTime("");
   }

    }
    function DeleteTask(index){
       const updatedTasks=tasks.filter((_,i)=> i   !==index);
       setTasks(updatedTasks);

    }
    function moveTaskUp(index){
        if(index>0){
            const updatedTasks = [...tasks];
            [updatedTasks[index],updatedTasks[index-1]]=[updatedTasks[index-1],updatedTasks[index]]
            setTasks(updatedTasks);
        }
    }
        function moveTaskDown(index){
            if(index < tasks.length - 1 ){
                const updatedTasks = [...tasks];
            [updatedTasks[index],updatedTasks[index + 1]]=[updatedTasks[index + 1],updatedTasks[index]];
            setTasks(updatedTasks);
        }
    }
    return(
        <>
<div className='list'>
    <h1>To-Do-List</h1>
    <div className="input-section">
    <input type="text" value={newTask} placeholder="Enter task"
    onChange={handleInputChange}/>
    <label>Date:</label>
    <input type="Date" value={taskDate} id="date"
    onChange={handleDateChange}/>
    <label>Time:</label>
    <input type="Time" value={taskTime} id="time"
    onChange={handleTimeChange}/>
    <button  id="add" onClick={addTask}>AddTask</button>
    </div>

<ol className='tasks'>
    {tasks.map((task,index)=><li key={index}>
        <div className='task-info'>
          <span className='text'>{task.text}</span>
          <span claasName="task-datetime"> {task.date} {task.time}</span>
    </div>
    <div className='buttons'>
        <button className='Delete-btn' onClick={()=>DeleteTask(index)}>Delete</button>
        <button className="move-btn" onClick={()=>moveTaskUp(index)}>moveup</button>
         <button className="move-btn" onClick={()=>moveTaskDown(index)}>moveDown</button>   
   </div>
    </li>
    )}

  </ol>
  </div>
</>

    );


}
export default ToDOList;