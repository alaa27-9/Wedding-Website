
const API_URL = 'http://localhost:3000';

// Get data from the JSON Server API
export async function getData(endpoint) {
  const response = await fetch(`${API_URL}/${endpoint}`);
  if (!response.ok) {
    throw new Error(`Could not load ${endpoint}`);
  }
  const data = await response.json();
  return data;
}


export async function updateTask(id, updatedTask) {
  const response = await fetch(`${API_URL}/tasks/${id}`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(updatedTask),
  });
  if (!response.ok) {
    throw new Error('Could not update task');
  }
  const data = await response.json();
  return data;
}


export async function addTask(task) {
  const response = await fetch(`${API_URL}/tasks`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(task),
  });
  if (!response.ok) {
    throw new Error('Could not add task');
  }
  const data = await response.json();
  return data;
}
