const API_URL = "http://localhost:3001/vendors";


export async function getVendors() {
  const response = await fetch(API_URL);
  if (!response.ok) {
    throw new Error("Could not load vendors");
  }
  return response.json();
}


export async function addVendor(vendor) {
  const response = await fetch(API_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(vendor)
  });
  if (!response.ok) {
    throw new Error("Could not add vendor");
  }
  return response.json();
}


export async function updateVendor(id, changes) {
  const response = await fetch(`${API_URL}/${id}`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(changes)
  });
  if (!response.ok) {
    throw new Error("Could not update vendor");
  }
  return response.json();
}


export async function deleteVendor(id) {
  const response = await fetch(`${API_URL}/${id}`, {
    method: "DELETE"
  });
  if (!response.ok) {
    throw new Error("Could not delete vendor");
  }
}
