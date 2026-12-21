/* planner.js — Study Planner, Add Task, Edit Task
   ID: ________  (replace with your student ID)

   One script runs all three pages. <body data-page="..."> says which one:
   "planner", "add" or "edit". Tasks are saved in localStorage so they
   survive a reload and are shared between the three pages. */

"use strict";

/* ---------- data ---------- */
const STORAGE_KEY = "planner_tasks_v1";
const TYPES = ["Quiz", "Assignment", "Project", "Midterm", "Final", "Homework"];

// Priority is worked out from the task type (the Figma has no priority field)
const PRIORITY_BY_TYPE = {
  Final: "Very High",
  Midterm: "Very High",
  Quiz: "High",
  Project: "High",
  Assignment: "Medium",
  Homework: "Low",
};

// Placeholder tasks so the page isn't empty the first time. Edit freely.
const SEED_TASKS = [
  { id: "t1", title: "Accounting Midterm", description: "", type: "Midterm", date: "2026-11-30", done: false },
  { id: "t2", title: "Math Quiz", description: "Chapters 1-5", type: "Quiz", date: "2026-12-03", done: false },
  { id: "t3", title: "Programming Assignment", description: "", type: "Assignment", date: "2026-12-06", done: false },
  { id: "t4", title: "Physics Project", description: "Lab report draft", type: "Project", date: "2026-12-14", done: false },
  { id: "t5", title: "Statistics Homework", description: "", type: "Homework", date: "2026-11-25", done: true },
  { id: "t6", title: "Database Quiz", description: "", type: "Quiz", date: "2026-11-20", done: true },
];

function loadTasks() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) return JSON.parse(raw);
  } catch (e) { /* storage blocked or corrupt: fall through to seed */ }
  saveTasks(SEED_TASKS);
  return SEED_TASKS.map((t) => ({ ...t }));
}

function saveTasks(tasks) {
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks)); } catch (e) { /* ignore */ }
}

/* ---------- helpers ---------- */
const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

function ordinal(n) {
  if (n % 100 >= 11 && n % 100 <= 13) return n + "th";
  return n + ({ 1: "st", 2: "nd", 3: "rd" }[n % 10] || "th");
}

// "2026-12-03" -> "3rd Dec" (split the string so time zones can't shift the day)
function formatDate(iso) {
  const [, m, d] = iso.split("-").map(Number);
  return ordinal(d) + " " + MONTHS[m - 1];
}

function priorityOf(task) { return PRIORITY_BY_TYPE[task.type] || "Medium"; }

function escapeHtml(s) {
  return String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
}

function showToast(msg) {
  let t = document.querySelector(".toast");
  if (!t) {
    t = document.createElement("div");
    t.className = "toast";
    t.setAttribute("role", "status");
    document.body.appendChild(t);
  }
  t.textContent = msg;
  requestAnimationFrame(() => t.classList.add("show"));
  setTimeout(() => t.classList.remove("show"), 1600);
}

/* ---------- icons (inline SVG, drawn with currentColor) ---------- */
const S = 'viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"';
const ICONS = {
  profile: `<svg ${S}><circle cx="12" cy="8" r="3.6"/><path d="M4.5 20.5c.6-4 3.6-6 7.5-6s6.9 2 7.5 6"/><path d="M2.5 4.5v15" opacity="0"/></svg>`,
  bell: `<svg ${S}><path d="M6 16.5V11a6 6 0 0 1 12 0v5.5l1.5 2h-15z"/><path d="M10 21a2.2 2.2 0 0 0 4 0"/></svg>`,
  search: `<svg ${S}><circle cx="11" cy="11" r="6.5"/><path d="m20 20-4.2-4.2"/></svg>`,
  back: `<svg ${S} stroke-width="2"><path d="M20 12H5"/><path d="m11 5.5-6.5 6.5 6.5 6.5"/></svg>`,
  calendar: `<svg viewBox="0 0 38 38" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="5" y="7" width="28" height="27" rx="3"/><path d="M12 3v8m14-8v8M5 14h28M12 20h3m7 0h3m-13 7h3m7 0h3"/></svg>`,
  edit: `<svg ${S}><rect x="3.5" y="4.5" width="16" height="16" rx="3"/><path d="m9 15 .6-3 7-7 2.4 2.4-7 7z"/></svg>`,
  plus: `<svg ${S} stroke-width="2"><path d="M12 5v14M5 12h14"/></svg>`,
  home: `<svg viewBox="0 0 38 38" fill="none" stroke="currentColor" stroke-width="1.9"><path d="m4 16 15-12 15 12v18H23V23h-8v11H4z"/></svg>`,
  send: `<svg viewBox="0 0 38 38" fill="none" stroke="currentColor" stroke-width="1.9"><path d="m34 5-13 29-5-13L3 15z"/><path d="M16 21 34 5"/></svg>`,
  check: `<svg ${S} stroke-width="3"><path d="m5 12.5 4.5 4.5L19 7.5"/></svg>`,
  trash: `<svg ${S}><path d="M4 7h16M9 7V4.5h6V7M6.5 7l1 13h9l1-13"/></svg>`,
};

/* ---------- shared shell: top bar + floating bottom nav ---------- */
function renderShell() {
  const page = document.body.dataset.page;

  document.getElementById("topbar").innerHTML = `
    <a class="icon-btn profile" href="student-profile.html" aria-label="Profile">${ICONS.profile}</a>
    <div class="pill">
      <a class="icon-btn" href="notifications.html" aria-label="Notifications">${ICONS.bell}</a>
      <a class="icon-btn" href="search.html" aria-label="Search">${ICONS.search}</a>
    </div>`;

  // Study Planner counts as the calendar tab; Add/Edit are inside it
  const items = [
    { href: "home.html", icon: ICONS.home, label: "Home", key: "home" },
    { href: "study-planner.html", icon: ICONS.calendar, label: "Study Planner", key: "planner" },
    { href: "messages.html", icon: ICONS.send, label: "Messages", key: "messages" },
    { href: "search.html", icon: ICONS.search, label: "Search", key: "search" },
  ];
  document.getElementById("bottomnav").innerHTML = items
    .map((i) => {
      const active = i.key === "planner" && ["planner", "add", "edit"].includes(page);
      return `<a href="${i.href}" aria-label="${i.label}"${active ? ' aria-current="page"' : ""}>${i.icon}</a>`;
    })
    .join("");

  document.querySelectorAll("[data-icon]").forEach((el) => { el.innerHTML = ICONS[el.dataset.icon] + (el.dataset.text || ""); });
}

/* ---------- Study Planner page ---------- */
function initPlanner() {
  const list = document.getElementById("taskList");
  const tabs = document.querySelectorAll(".tab");
  let tasks = loadTasks();
  let tab = "pending";

  function render() {
    const pending = tasks.filter((t) => !t.done);
    const completed = tasks.filter((t) => t.done);
    document.getElementById("pendingTab").textContent = `Pending (${pending.length})`;
    document.getElementById("completedTab").textContent = `Completed (${completed.length})`;

    const shown = (tab === "pending" ? pending : completed).slice().sort((a, b) => a.date.localeCompare(b.date));

    if (!shown.length) {
      list.innerHTML = tab === "pending"
        ? `<li class="empty"><strong>Nothing pending</strong>Tap Add Task to plan your next deadline.</li>`
        : `<li class="empty"><strong>No completed tasks yet</strong>Tap the circle on a task when you finish it.</li>`;
      return;
    }

    list.innerHTML = shown.map((t) => {
      const p = priorityOf(t);
      return `
        <li class="task${t.done ? " done" : ""}" data-id="${t.id}">
          <div>
            <h3>${escapeHtml(t.title)}</h3>
            ${t.description ? `<p class="sub">${escapeHtml(t.description)}</p>` : ""}
          </div>
          <a class="icon-btn edit" href="edit-task.html?id=${encodeURIComponent(t.id)}" aria-label="Edit ${escapeHtml(t.title)}">${ICONS.edit}</a>
          <div class="task-meta">
            <span class="date"><span style="width:22px;height:22px">${ICONS.calendar}</span>${formatDate(t.date)}</span>
            <span class="prio">${p}</span>
            <button class="dot" data-p="${p}" data-action="toggle" aria-label="${t.done ? "Mark as pending" : "Mark as complete"}">${ICONS.check}</button>
          </div>
        </li>`;
    }).join("");
  }

  tabs.forEach((btn) => btn.addEventListener("click", () => {
    tab = btn.dataset.tab;
    tabs.forEach((b) => b.setAttribute("aria-selected", String(b === btn)));
    render();
  }));

  // One listener for every card (event delegation)
  list.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-action='toggle']");
    if (!btn) return;
    const id = btn.closest(".task").dataset.id;
    const task = tasks.find((t) => t.id === id);
    task.done = !task.done;
    saveTasks(tasks);
    showToast(task.done ? "Moved to Completed" : "Moved to Pending");
    render();
  });

  render();
}

// Use the device's local date for task deadlines.
function plannerToday() {
  const now = new Date();
  return now.getFullYear() + "-" + String(now.getMonth() + 1).padStart(2, "0")
    + "-" + String(now.getDate()).padStart(2, "0");
}

function isPlannerDateAllowed(date) {
  return /^\d{4}-\d{2}-\d{2}$/.test(date) && date >= plannerToday();
}

/* ---------- Add Task + Edit Task pages ---------- */
function initForm(mode) {
  const form = document.getElementById("taskForm");
  const dateInput = form.elements.date;
  const refreshMinimum = () => { dateInput.min = plannerToday(); };
  refreshMinimum();
  dateInput.addEventListener("focus", refreshMinimum);
  const tasks = loadTasks();
  let editing = null;

  if (mode === "edit") {
    const id = new URLSearchParams(location.search).get("id");
    editing = tasks.find((t) => t.id === id);
    if (!editing) { location.replace("study-planner.html"); return; }
    form.elements.title.value = editing.title;
    form.elements.description.value = editing.description;
    form.elements.date.value = editing.date;
    const radio = form.querySelector(`input[name="type"][value="${editing.type}"]`);
    if (radio) radio.checked = true;
  }

  function setError(name, msg) {
    const field = form.querySelector(`[data-field="${name}"]`);
    field.classList.toggle("invalid", Boolean(msg));
    field.querySelector(".error").textContent = msg || "";
  }

  function validate() {
    const title = form.elements.title.value.trim();
    const type = form.querySelector('input[name="type"]:checked');
    const date = form.elements.date.value;
    setError("title", title ? "" : "Enter a task title.");
    setError("type", type ? "" : "Choose a task type.");
    refreshMinimum();
    setError("date", !date ? "Pick a due date." : isPlannerDateAllowed(date) ? "" : "Choose today or a future date.");
    return Boolean(title && type && isPlannerDateAllowed(date));
  }

  // Clear an error as soon as the person fixes it
  form.addEventListener("input", () => {
    form.querySelectorAll(".field.invalid").forEach((f) => {
      const name = f.dataset.field;
      if (name === "title" && form.elements.title.value.trim()) setError("title", "");
      if (name === "type" && form.querySelector('input[name="type"]:checked')) setError("type", "");
      if (name === "date" && isPlannerDateAllowed(form.elements.date.value)) setError("date", "");
    });
  });

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    if (!validate()) return;
    const data = {
      title: form.elements.title.value.trim(),
      description: form.elements.description.value.trim(),
      type: form.querySelector('input[name="type"]:checked').value,
      date: form.elements.date.value,
    };
    if (editing) {
      Object.assign(editing, data);
      showToast("Changes saved");
    } else {
      tasks.push({ id: "t" + Date.now().toString(36), done: false, ...data });
      showToast("Task added");
    }
    saveTasks(tasks);
    setTimeout(() => { location.href = "study-planner.html"; }, 700);
  });

  if (mode === "edit") {
    const dialog = document.getElementById("confirmDelete");
    document.getElementById("deleteBtn").addEventListener("click", () => dialog.showModal());
    document.getElementById("cancelDelete").addEventListener("click", () => dialog.close());
    document.getElementById("confirmDeleteBtn").addEventListener("click", () => {
      saveTasks(tasks.filter((t) => t.id !== editing.id));
      dialog.close();
      showToast("Task deleted");
      setTimeout(() => { location.href = "study-planner.html"; }, 700);
    });
  }
}

/* ---------- start ---------- */
document.addEventListener("DOMContentLoaded", () => {
  renderShell();
  const page = document.body.dataset.page;
  if (page === "planner") initPlanner();
  if (page === "add") initForm("add");
  if (page === "edit") initForm("edit");
});
