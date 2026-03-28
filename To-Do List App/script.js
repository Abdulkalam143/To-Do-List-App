let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
let currentFilter = "All";
let searchQuery = "";

/* THEME LOAD */
window.onload = () => {
  const saved = localStorage.getItem("theme");
  if (saved === "light") applyLight();
};

/* THEME TOGGLE */
function toggleTheme() {
  const current = localStorage.getItem("theme");
  current === "light" ? applyDark() : applyLight();
}

function applyLight() {
  document.body.style.background = "#f3f4f6";
  document.body.classList.add("text-black");

  document.getElementById("card").style.background = "#ffffff";
  document.getElementById("themeBtn").textContent = "☀️";

  localStorage.setItem("theme", "light");
}

function applyDark() {
  document.body.style.background = "";
  document.body.classList.remove("text-black");

  document.getElementById("card").style.background = "rgba(255,255,255,0.08)";
  document.getElementById("themeBtn").textContent = "🌙";

  localStorage.setItem("theme", "dark");
}

/* SEARCH */
document.getElementById("searchInput").addEventListener("input", e => {
  searchQuery = e.target.value.toLowerCase();
  renderTasks();
});

/* FILTER */
function setFilter(filter) {
  currentFilter = filter;

  document.querySelectorAll(".filter-btn").forEach(btn => {
    btn.classList.remove("active");
  });

  event.target.classList.add("active");

  renderTasks();
}

/* ADD */
function addTask() {
  const text = document.getElementById("taskInput").value;
  const category = document.getElementById("categorySelect").value;
  const priority = document.getElementById("prioritySelect").value;
  const date = document.getElementById("dueDate").value;

  if (!text.trim()) return;

  tasks.push({ text, category, priority, date, completed: false });
  document.getElementById("taskInput").value = "";

  saveTasks();
  renderTasks();
}

/* DELETE */
function deleteTask(index) {
  tasks.splice(index, 1);
  saveTasks();
  renderTasks();
}

/* TOGGLE */
function toggleTask(index) {
  tasks[index].completed = !tasks[index].completed;
  saveTasks();
  renderTasks();
}

/* SAVE */
function saveTasks() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

/* FORMAT DATE */
function formatDate(d) {
  if (!d) return "";
  const date = new Date(d);
  return `${date.getDate()}-${date.getMonth()+1}-${date.getFullYear()}`;
}

/* RENDER */
function renderTasks() {
  const list = document.getElementById("taskList");
  const empty = document.getElementById("emptyState");

  list.innerHTML = "";

  let filtered = tasks.filter(t =>
    (currentFilter === "All" || t.category === currentFilter) &&
    t.text.toLowerCase().includes(searchQuery)
  );

  empty.classList.toggle("hidden", filtered.length !== 0);

  filtered.forEach((task, index) => {
    const li = document.createElement("li");

    li.className = "flex justify-between items-center bg-white/20 p-3 rounded-lg";

    li.innerHTML = `
      <div onclick="toggleTask(${index})" class="flex-1 cursor-pointer">
        <p class="${task.completed ? 'line-through text-gray-400' : ''}">
          ${task.text}
        </p>
        <div class="text-xs flex gap-2">
          <span>${task.priority}</span>
          <span>${task.category}</span>
          <span>${formatDate(task.date)}</span>
        </div>
      </div>
      <button onclick="deleteTask(${index})" class="text-red-400">✖</button>
    `;

    list.appendChild(li);

    gsap.from(li, { opacity: 0, y: 20, duration: 0.3 });
  });

  updateProgress();
}

/* PROGRESS */
function updateProgress() {
  const done = tasks.filter(t => t.completed).length;
  const total = tasks.length;
  const percent = total ? Math.round((done/total)*100) : 0;

  document.getElementById("progressBar").style.width = percent + "%";
  document.getElementById("progressText").innerText = percent + "% done";
}

/* INIT */
renderTasks();