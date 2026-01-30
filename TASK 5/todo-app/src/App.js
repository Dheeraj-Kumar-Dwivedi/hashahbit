import React, { useState } from "react";

function App() {
    const [task, setTask] = useState("");
    const [tasks, setTasks] = useState([]);

    function addTask() {
        if (task !== "") {
            const newTasks = [...tasks, task];
            newTasks.sort();
            setTasks(newTasks);
            setTask("");
        }
    }

    function deleteTask(index) {
        const newTasks = tasks.filter((_, i) => i !== index);
        setTasks(newTasks);
    }

    return (
        <div>
            <h2>React - To Do App</h2>

            <input
                type="text"
                value={task}
                onChange={(e) => setTask(e.target.value)}
            />

            <button onClick={addTask}>Add</button>

            <ul>
                {tasks.map((item, index) => (
                    <li key={index}>
                        {item}
                        <button onClick={() => deleteTask(index)}>
                            Delete
                        </button>
                    </li>
                ))}
            </ul>
        </div>
    );
}

export default App;
