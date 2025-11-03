export async function getEvents() {
    const res = await fetch("http://localhost:3000/events");
    return res.json();
  }
  