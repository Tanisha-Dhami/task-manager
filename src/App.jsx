import { useState } from "react";
import TaskItem from "./components/TaskItem";

function App() {
  const [taskInput, setTaskInput] = useState("");
  const [tasks, setTasks] = useState([]);

  const addTask = () => {
    if (taskInput.trim() === "") return;

    const newTask = {
      text: taskInput,
      completed: false,
    };

    setTasks([...tasks, newTask]);
    setTaskInput("");
  };

  const toggleTask = (index) => {
    const updatedTasks = [...tasks];
    updatedTasks[index].completed = !updatedTasks[index].completed;
    setTasks(updatedTasks);
  };

  const deleteTask = (index) => {
    const updatedTasks = tasks.filter((_, i) => i !== index);
    setTasks(updatedTasks);
  };

  return (
    <div className="app-container">
      <div className="task-box">
        <h1>Task Manager</h1>

        <div className="input-section">
          <input
            type="text"
            placeholder="Enter a task..."
            value={taskInput}
            onChange={(e) => setTaskInput(e.target.value)}
          />
          <button onClick={addTask}>Add</button>
        </div>

        {tasks.length === 0 ? (
          <p className="empty-message">No tasks available</p>
        ) : (
          <div className="task-list">
            {tasks.map((task, index) => (
              <TaskItem
                key={index}
                task={task}
                toggleTask={() => toggleTask(index)}
                deleteTask={() => deleteTask(index)}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default App;