export const API_BASE = "https://jsonplaceholder.typicode.com";

export async function fetcher(url) {
  const res = await fetch(url);
  if (!res.ok) {
    const err = new Error("An error occurred while fetching the data.");
    err.info = await res.json().catch(() => ({}));
    err.status = res.status;
    throw err;
  }
  return res.json();
}

// jsonplaceholder accepts POST but doesn't persist. We'll simulate by posting then returning a local object.
export async function postUser(payload) {
  const res = await fetch(`${API_BASE}/users`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  const data = await res.json().catch(() => ({}));
  // server returns object with id of 11 etc. We'll merge server response with payload:
  return { ...payload, id: data.id ?? Date.now() };
}
