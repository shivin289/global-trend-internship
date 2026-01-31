import { deleteTask } from "../services/api.js";

function TaskList({ tasks, onDelete }) {
  return (
    <div>
      <h3>Tasks</h3>

      {tasks.map((task) => (
        <div key={task.id}>
          <strong>{task.title}</strong>
          <p>{task.description}</p>
          <small>Status: {task.status}</small>

          <br />
          <button onClick={() => onDelete(task.id)}>Delete</button>
        </div>
      ))}
    </div>
  );
}

export default TaskList;
