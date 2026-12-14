
const API_URL = "http://localhost:3001/guests";

// GET: bring all guests from the JSON Server
export async function getGuests() {
  const response = await fetch(API_URL);

  if (!response.ok) {
    throw new Error("Could not load guests");
  }

  return response.json();
}

// POST: add a new guest
export async function addGuest(guest) {
  const response = await fetch(API_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(guest)
  });

  if (!response.ok) {
    throw new Error("Could not add guest");
  }

  return response.json();
}

// PATCH: update part of a guest's information
export async function updateGuest(id, changes) {
  const response = await fetch(`${API_URL}/${id}`, {
    method: "PATCH",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(changes)
  });

  if (!response.ok) {
    throw new Error("Could not update guest");
  }

  return response.json();
}

// DELETE: remove a guest
export async function deleteGuest(id) {
  const response = await fetch(`${API_URL}/${id}`, {
    method: "DELETE"
  });

  if (!response.ok) {
    throw new Error("Could not delete guest");
  }
}
