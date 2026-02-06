const API = "http://localhost:5000/api/v1";
const token = localStorage.getItem("token");

if (!token) {
  alert("Please login first");
  window.location.href = "index.html";
}

const tasksEl = document.getElementById("tasks");
const titleEl = document.getElementById("title");

document.getElementById("createBtn").addEventListener("click", createTask);

async function getTasks() {
  const res = await fetch(`${API}/tasks`, {
    headers: { Authorization: `Bearer ${token}` }
  });

  const tasks = await res.json();
  tasksEl.innerHTML = tasks
    .map(t => `<li>${t.title} <button onclick="delTask('${t.id}')">X</button></li>`)
    .join("");
}

async function createTask() {
  await fetch(`${API}/tasks`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`
    },
    body: JSON.stringify({ title: titleEl.value })
  });

  titleEl.value = "";
  getTasks();
}

async function delTask(id) {
  await fetch(`${API}/tasks/${id}`, {
    method: "DELETE",
    headers: { Authorization: `Bearer ${token}` }
  });

  getTasks();
}

getTasks();
