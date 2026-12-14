const API_URL = 'http://localhost:3001/tasks';

// GET: bring all tasks from our JSON Server API
export async function getTasks() {
  const response = await fetch(API_URL);
  if (!response.ok) {
    throw new Error('Could not load tasks');
  }
  return response.json();
}

// POST: add a new task
export async function addTask(task) {
  const response = await fetch(API_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(task)
  });
  if (!response.ok) {
    throw new Error('Could not add task');
  }
  return response.json();
}

// PATCH: update only the changed information (for example completed)
export async function updateTask(id, changes) {
  const response = await fetch(`${API_URL}/${id}`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(changes)
  });
  if (!response.ok) {
    throw new Error('Could not update task');
  }
  return response.json();
}

// DELETE: remove a task
export async function deleteTask(id) {
  const response = await fetch(`${API_URL}/${id}`, {
    method: 'DELETE'
  });
  if (!response.ok) {
    throw new Error('Could not delete task');
  }
}
