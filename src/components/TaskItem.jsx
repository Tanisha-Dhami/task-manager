function TaskItem({ task, toggleTask, deleteTask }) {
  return (
    <div className="task-item">
      <span className={task.completed ? "completed" : ""}>
        {task.text}
      </span>

      <div className="btn-group">
        <button className="complete-btn" onClick={toggleTask}>
          {task.completed ? "Undo" : "Complete"}
        </button>
        <button className="delete-btn" onClick={deleteTask}>
          Delete
        </button>
      </div>
    </div>
  );
}

export default TaskItem;