
const API_URL = 'http://localhost:3000';

// Get data from the JSON Server API
export async function getData(endpoint) {
  const response = await fetch(`${API_URL}/${endpoint}`);
<<<<<<< HEAD
  if (!response.ok) throw new Error('Dashboard request failed');
=======
  if (!response.ok) {
    throw new Error(`Could not load ${endpoint}`);
  }
>>>>>>> 1212a6e5f6cb5af8971dfc60e8ed623db021db42
  const data = await response.json();
  return data;
}


export async function updateTask(id, updatedTask) {
  const response = await fetch(`${API_URL}/tasks/${id}`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(updatedTask),
  });
<<<<<<< HEAD
  if (!response.ok) throw new Error('Dashboard request failed');
=======
  if (!response.ok) {
    throw new Error('Could not update task');
  }
>>>>>>> 1212a6e5f6cb5af8971dfc60e8ed623db021db42
  const data = await response.json();
  return data;
}


export async function addTask(task) {
  const response = await fetch(`${API_URL}/tasks`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(task),
  });
<<<<<<< HEAD
  if (!response.ok) throw new Error('Dashboard request failed');
=======
  if (!response.ok) {
    throw new Error('Could not add task');
  }
>>>>>>> 1212a6e5f6cb5af8971dfc60e8ed623db021db42
  const data = await response.json();
  return data;
}
