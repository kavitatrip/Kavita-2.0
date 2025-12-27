import React, { useState } from 'react'

const TodoList = () => {

    const [taskValue, setTaskValue] = useState('');
    const [tasks, setTasks] = useState([]);
    
    const handleTasks = () => {
        let newTask = {
            id: Date.now(),
            input: taskValue,
            completed: false
        };
        setTasks([...tasks, newTask]);
        //localStorage
        
        const savedTask = localStorage.setItem('tasks', JSON.stringify(newTask));
        console.log(savedTask);
        
    };

    const handleComplete = (id) => {
        setTasks((prevTasks) => prevTasks.map((task) => 
            task.id === id ? {...task, completed: !task.completed } : task
        ));
    };

    const handleDeleteTasks = (id) => {
        const updatedTasks = tasks.filter((task) => task.id !== id);
        setTasks(updatedTasks);
    }

  return (
    <div>
        TodoList
        <input value={taskValue} onChange={(e) => setTaskValue(e.target.value)}/>
        <button onClick={handleTasks}>Add</button>
        {tasks.map((item) => (
            <li className={item.completed ? `line-through` : ''} key={item.id}>
                {item.input}
                <button onClick={() => handleComplete(item.id)}>Completed</button>
                 <button onClick={() => handleDeleteTasks(item.id)}>Delete</button>
            </li>
        ))}
    </div>
  )
}

export default TodoList