const API_BASE = "http://127.0.0.1:8000/api";

export async function getTasks() {
  const res = await fetch(`${API_BASE}/tasks/`);
  return res.json();
}

export async function createTask(task) {
  const res = await fetch(`${API_BASE}/tasks/`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(task),
  });
  return res.json();
}

export async function deleteTask(id) {
  await fetch(`${API_BASE}/tasks/${id}/`, {
    method: "DELETE",
  });
}
