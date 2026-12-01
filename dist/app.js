const STORAGE_KEY = "modofoco-tasks-v1";
const SESSION_KEY = "modofoco-sessions-v1";

const $ = (selector, scope = document) => scope.querySelector(selector);
const $$ = (selector, scope = document) => [...scope.querySelectorAll(selector)];

const today = new Date().toISOString().split("T")[0];
const sampleTasks = [
  { id: crypto.randomUUID(), title: "Revisar apuntes de la clase", category: "Estudio", priority: "alta", date: today, completed: true },
  { id: crypto.randomUUID(), title: "Preparar el avance del proyecto", category: "Proyecto", priority: "media", date: today, completed: false },
  { id: crypto.randomUUID(), title: "Caminar durante 20 minutos", category: "Salud", priority: "baja", date: today, completed: false }
];

let tasks = loadTasks();
let currentFilter = "todas";
let timerSeconds = 25 * 60;
let timerInitial = 25 * 60;
let timerInterval = null;
let timerMode = "Enfoque";
let completedSessions = Number(localStorage.getItem(SESSION_KEY) || 0);

function loadTasks() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
    return Array.isArray(saved) ? saved : sampleTasks;
  } catch {
    return sampleTasks;
  }
}

function saveTasks() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
}

function escapeHTML(value) {
  const element = document.createElement("div");
  element.textContent = value;
  return element.innerHTML;
}

function formatDate(dateValue) {
  if (!dateValue) return "Sin fecha";
  const date = new Date(`${dateValue}T12:00:00`);
  return new Intl.DateTimeFormat("es-MX", { day: "numeric", month: "short" }).format(date);
}

function renderTasks() {
  const list = $("#taskList");
  const visible = tasks.filter((task) => {
    if (currentFilter === "pendientes") return !task.completed;
    if (currentFilter === "completadas") return task.completed;
    return true;
  });

  if (!visible.length) {
    const message = currentFilter === "completadas" ? "Aún no hay tareas completadas" : currentFilter === "pendientes" ? "¡Todo está al día!" : "Tu lista está vacía";
    list.innerHTML = `<div class="empty-state"><strong>${message}</strong><span>Agrega una tarea o elige otro filtro.</span></div>`;
  } else {
    list.innerHTML = visible.map((task) => `
      <article class="task-item ${task.completed ? "completed" : ""}" data-id="${task.id}">
        <input class="task-checkbox" type="checkbox" ${task.completed ? "checked" : ""} aria-label="Marcar ${escapeHTML(task.title)} como ${task.completed ? "pendiente" : "completada"}" />
        <div class="task-content">
          <p class="task-title">${escapeHTML(task.title)}</p>
          <div class="task-meta"><span>${escapeHTML(task.category)}</span><span>·</span><span>${formatDate(task.date)}</span><span class="priority ${task.priority}">${task.priority}</span></div>
        </div>
        <button class="delete-task" type="button" aria-label="Eliminar ${escapeHTML(task.title)}">×</button>
      </article>`).join("");
  }

  const completed = tasks.filter((task) => task.completed).length;
  const pending = tasks.length - completed;
  const progress = tasks.length ? Math.round((completed / tasks.length) * 100) : 0;
  $("#completedCount").textContent = completed;
  $("#pendingCount").textContent = pending;
  $("#totalCount").textContent = tasks.length;
  $("#progressPercent").textContent = `${progress}%`;
  $("#progressRing").style.setProperty("--progress", `${progress * 3.6}deg`);
  $("#clearCompleted").disabled = completed === 0;
}

function showToast(message) {
  const toast = $("#toast");
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(showToast.timeout);
  showToast.timeout = setTimeout(() => toast.classList.remove("show"), 2600);
}

$("#taskForm").addEventListener("submit", (event) => {
  event.preventDefault();
  const title = $("#taskInput").value.trim();
  if (!title) return;
  tasks.unshift({
    id: crypto.randomUUID(), title,
    category: $("#categoryInput").value,
    priority: $("#priorityInput").value,
    date: $("#dateInput").value,
    completed: false
  });
  saveTasks(); renderTasks(); event.target.reset(); $("#dateInput").value = today; $("#taskInput").focus();
  showToast("Tarea agregada a tu plan");
});

$("#taskList").addEventListener("click", (event) => {
  const item = event.target.closest(".task-item");
  if (!item) return;
  const index = tasks.findIndex((task) => task.id === item.dataset.id);
  if (index < 0) return;
  if (event.target.matches(".task-checkbox")) {
    tasks[index].completed = event.target.checked;
    showToast(tasks[index].completed ? "¡Buen trabajo! Tarea completada" : "Tarea marcada como pendiente");
  }
  if (event.target.matches(".delete-task")) {
    const [removed] = tasks.splice(index, 1);
    showToast(`“${removed.title}” fue eliminada`);
  }
  saveTasks(); renderTasks();
});

$$ (".filter-button").forEach((button) => button.addEventListener("click", () => {
  currentFilter = button.dataset.filter;
  $$(".filter-button").forEach((item) => item.classList.toggle("active", item === button));
  renderTasks();
}));

$("#clearCompleted").addEventListener("click", () => {
  const count = tasks.filter((task) => task.completed).length;
  tasks = tasks.filter((task) => !task.completed);
  saveTasks(); renderTasks();
  if (count) showToast(`${count} tarea${count === 1 ? "" : "s"} completada${count === 1 ? "" : "s"} eliminada${count === 1 ? "" : "s"}`);
});

function updateTimerDisplay() {
  const minutes = Math.floor(timerSeconds / 60).toString().padStart(2, "0");
  const seconds = (timerSeconds % 60).toString().padStart(2, "0");
  $("#timerDisplay").textContent = `${minutes}:${seconds}`;
  document.title = timerInterval ? `${minutes}:${seconds} · ModoFoco` : "ModoFoco — Organiza, enfócate, avanza";
}

function setTimerMode(button) {
  clearInterval(timerInterval); timerInterval = null;
  $$(".timer-mode").forEach((item) => item.classList.toggle("active", item === button));
  timerInitial = Number(button.dataset.minutes) * 60;
  timerSeconds = timerInitial;
  timerMode = button.dataset.mode;
  $("#timerLabel").textContent = `TIEMPO DE ${timerMode.toUpperCase()}`;
  $("#toggleTimer").textContent = "Iniciar";
  updateTimerDisplay();
}

function completeTimer() {
  clearInterval(timerInterval); timerInterval = null;
  if (timerMode === "Enfoque") {
    completedSessions += 1;
    localStorage.setItem(SESSION_KEY, completedSessions);
    updateSessions();
  }
  playBell();
  showToast(timerMode === "Enfoque" ? "Sesión terminada. Es momento de descansar" : "Descanso terminado. ¿Listo para continuar?");
  $("#toggleTimer").textContent = "Repetir";
}

function playBell() {
  try {
    const audio = new (window.AudioContext || window.webkitAudioContext)();
    const oscillator = audio.createOscillator();
    const gain = audio.createGain();
    oscillator.connect(gain); gain.connect(audio.destination);
    oscillator.frequency.value = 620; gain.gain.setValueAtTime(.12, audio.currentTime); gain.gain.exponentialRampToValueAtTime(.001, audio.currentTime + .7);
    oscillator.start(); oscillator.stop(audio.currentTime + .7);
  } catch { /* El temporizador sigue funcionando sin sonido. */ }
}

$("#toggleTimer").addEventListener("click", () => {
  if (timerSeconds <= 0) timerSeconds = timerInitial;
  if (timerInterval) {
    clearInterval(timerInterval); timerInterval = null; $("#toggleTimer").textContent = "Continuar"; updateTimerDisplay();
  } else {
    $("#toggleTimer").textContent = "Pausar";
    timerInterval = setInterval(() => { timerSeconds -= 1; updateTimerDisplay(); if (timerSeconds <= 0) completeTimer(); }, 1000);
    updateTimerDisplay();
  }
});

$("#resetTimer").addEventListener("click", () => { clearInterval(timerInterval); timerInterval = null; timerSeconds = timerInitial; $("#toggleTimer").textContent = "Iniciar"; updateTimerDisplay(); });
$("#skipTimer").addEventListener("click", () => setTimerMode($(`.timer-mode:not(.active)`)));
$$(".timer-mode").forEach((button) => button.addEventListener("click", () => setTimerMode(button)));

function updateSessions() {
  $("#sessionCount").textContent = completedSessions;
  const filled = Math.min(completedSessions % 4 || (completedSessions ? 4 : 0), 4);
  $("#sessionDots").textContent = Array.from({ length: 4 }, (_, index) => index < filled ? "●" : "○").join(" ");
}

const quotes = [
  "“No necesitas tener más tiempo. Necesitas decidir qué merece tu atención.”",
  "“Empezar con un paso pequeño también cuenta como avanzar.”",
  "“Tu atención es un recurso: úsala con intención.”",
  "“Hecho con constancia supera a perfecto algún día.”"
];
let quoteIndex = 0;
$("#newQuote").addEventListener("click", () => { quoteIndex = (quoteIndex + 1) % quotes.length; $("#focusQuote").textContent = quotes[quoteIndex]; });

$("#menuButton").addEventListener("click", () => {
  const open = $("#siteNav").classList.toggle("open");
  $("#menuButton").setAttribute("aria-expanded", String(open));
});
$$("#siteNav a").forEach((link) => link.addEventListener("click", () => { $("#siteNav").classList.remove("open"); $("#menuButton").setAttribute("aria-expanded", "false"); }));

const observer = new IntersectionObserver((entries) => entries.forEach((entry) => { if (entry.isIntersecting) { entry.target.classList.add("visible"); observer.unobserve(entry.target); } }), { threshold: .12 });
$$(".reveal").forEach((element) => observer.observe(element));

$("#dateInput").value = today;
renderTasks(); updateTimerDisplay(); updateSessions();
