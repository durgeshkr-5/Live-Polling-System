//src/features/poll/pollAPI.js
const API_URL = import.meta.env.VITE_BACKEND_URL + "/api/polls";

export async function createPoll(question, options, teacherName) {
  const res = await fetch(API_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ question, options, teacherName }),
  });
  return res.json();
}

export async function getPollHistory() {
  try {
    const res = await fetch(`${API_URL}/history`);
    if (!res.ok) throw new Error("Failed to fetch poll history");
    return res.json();
  } catch (error) {
    console.error("Error fetching poll history:", error);
    return [];
  }
}
