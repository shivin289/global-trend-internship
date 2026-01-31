function TaskItem({ task, onDelete }) {
  return (
    <div style={{ borderBottom: "1px solid #ddd", padding: "8px 0" }}>
      <h3>{task.title}</h3>
      <p>{task.description}</p>
      <small>Status: {task.status}</small>
      <br />
      <button onClick={() => onDelete(task.id)}>Delete</button>
    </div>
  );
}

export default TaskItem;
