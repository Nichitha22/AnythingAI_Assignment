const API = "http://localhost:5000/api/v1";

/* =======================
   REGISTER & LOGIN
======================= */

document.getElementById("registerBtn")?.addEventListener("click", register);
document.getElementById("loginBtn")?.addEventListener("click", login);

async function register() {
  const email = document.getElementById("rEmail").value;
  const password = document.getElementById("rPassword").value;

  const res = await fetch(`${API}/auth/register`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, password }),
  });

  const data = await res.json();

  if (!res.ok) {
    alert(data.message || "Registration failed");
    return;
  }

  alert(data.message || "User registered successfully");
}

async function login() {
  const email = document.getElementById("lEmail").value;
  const password = document.getElementById("lPassword").value;

  const res = await fetch(`${API}/auth/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, password }),
  });

  const data = await res.json();

  if (!res.ok) {
    alert(data.message || "Login failed");
    return;
  }

  localStorage.setItem("token", data.token);
  window.location.href = "dashboard.html";
}

/* =======================
   TASKS (DASHBOARD)
======================= */

document.getElementById("createBtn")?.addEventListener("click", createTask);

async function getTasks() {
  const token = localStorage.getItem("token");
  if (!token) return;

  const res = await fetch(`${API}/tasks`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  const tasks = await res.json();

  const tasksEl = document.getElementById("tasks");
  if (!tasksEl) return;

  tasksEl.innerHTML = tasks
    .map(
      (t) =>
        `<li>
          ${t.title}
          <button data-id="${t.id}">❌</button>
        </li>`
    )
    .join("");

  document.querySelectorAll("button[data-id]").forEach((btn) => {
    btn.addEventListener("click", () => deleteTask(btn.dataset.id));
  });
}

async function createTask() {
  const title = document.getElementById("title").value;
  if (!title) {
    alert("Title is required");
    return;
  }

  await fetch(`${API}/tasks`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${localStorage.getItem("token")}`,
    },
    body: JSON.stringify({ title }),
  });

  document.getElementById("title").value = "";
  getTasks();
}

async function deleteTask(id) {
  await fetch(`${API}/tasks/${id}`, {
    method: "DELETE",
    headers: {
      Authorization: `Bearer ${localStorage.getItem("token")}`,
    },
  });

  getTasks();
}

/* =======================
   AUTO LOAD TASKS
======================= */

if (document.getElementById("tasks")) {
  getTasks();
}
