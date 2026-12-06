/* Announcements feature. Owner: Youssef Ahmed (ID: ________) */

// ---- Data (swap for a fetch() later if your team adds a backend) ----
const announcements = [
  { id: 1, title: "Padel Tournament", category: "Entertainment", time: "8:31 PM",
    headline: "Register now for the tournament",
    body: "Dear students, there will be a tournament held on the 27th of July, register a spot now!",
    date: "2027-07-27", start: "18:00" },
  { id: 2, title: "DSA Exam", category: "Examination", time: "5:39 PM",
    headline: "Date: 17/7/2027",
    body: "Contents: Lectures 7,8 and Worksheet 7,8",
    date: "2027-07-17", start: "10:00" },
  { id: 3, title: "Lecture Compensation", category: "Schedule Change", time: "2:16 PM",
    headline: "Compensation lecture scheduled",
    body: "Check the updated schedule for the new lecture time and room.",
    date: "2026-12-12", start: "12:00" },
  { id: 4, title: "Tuition Instalment Due", category: "Financial", time: "9:00 AM",
    headline: "Second instalment deadline",
    body: "Please settle the second instalment at the finance office before the deadline.",
    date: "2026-12-20", start: "09:00" }
];

const feed = document.getElementById("feed");
const filterBtn = document.getElementById("filterBtn");
const filterMenu = document.getElementById("filterMenu");
const filterLabel = document.getElementById("filterLabel");
const searchToggle = document.getElementById("searchToggle");
const searchBar = document.getElementById("searchBar");
const searchInput = document.getElementById("searchInput");
const toastEl = document.getElementById("toast");

let activeCategory = null;
let query = "";
let saved = new Set();
try { saved = new Set(JSON.parse(localStorage.getItem("savedAnnouncements") || "[]")); } catch (e) {}

// ---- Rendering ----
function render() {
  const q = query.trim().toLowerCase();
  const list = announcements.filter(a =>
    (!activeCategory || a.category === activeCategory) &&
    (!q || (a.title + a.headline + a.body + a.category).toLowerCase().includes(q))
  );

  feed.innerHTML = "";
  if (!list.length) {
    feed.innerHTML = `<p class="empty">No announcements found.<br>Try a different filter or search.</p>`;
    return;
  }
  list.forEach(a => {
    const isSaved = saved.has(a.id);
    const card = document.createElement("article");
    card.className = "card";
    card.innerHTML = `
      <h2></h2>
      <div class="meta"><span class="cat"></span><span class="time"></span></div>
      <p class="headline"></p>
      <p class="body"></p>
      <div class="actions">
        <button class="btn save ${isSaved ? "saved" : ""}" data-id="${a.id}">${isSaved ? "Saved" : "Save"}</button>
        <button class="btn cal" data-id="${a.id}">Add To Calendar</button>
      </div>`;
    // textContent keeps data from being parsed as HTML
    card.querySelector("h2").textContent = a.title;
    card.querySelector(".cat").textContent = a.category;
    card.querySelector(".time").textContent = a.time;
    card.querySelector(".headline").textContent = a.headline;
    card.querySelector(".body").textContent = a.body;
    feed.appendChild(card);
  });
}

// ---- Card actions (event delegation) ----
feed.addEventListener("click", e => {
  const btn = e.target.closest(".btn");
  if (!btn) return;
  const id = Number(btn.dataset.id);
  if (btn.classList.contains("save")) {
    saved.has(id) ? saved.delete(id) : saved.add(id);
    try { localStorage.setItem("savedAnnouncements", JSON.stringify([...saved])); } catch (err) {}
    toast(saved.has(id) ? "Announcement saved" : "Removed from saved");
    render();
  } else {
    addToCalendar(announcements.find(a => a.id === id));
  }
});

// Builds an .ics file so it opens in any calendar app
function addToCalendar(a) {
  const d = a.date.replace(/-/g, "");
  const [h, m] = a.start.split(":");
  const endH = String((Number(h) + 1) % 24).padStart(2, "0");
  const ics = [
    "BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//Announcements//EN", "BEGIN:VEVENT",
    `UID:${a.id}-${d}@announcements`,
    `DTSTAMP:${new Date().toISOString().replace(/[-:]|\.\d{3}/g, "")}`,
    `DTSTART:${d}T${h}${m}00`, `DTEND:${d}T${endH}${m}00`,
    `SUMMARY:${a.title}`, `DESCRIPTION:${a.body}`, "END:VEVENT", "END:VCALENDAR"
  ].join("\r\n");
  const link = document.createElement("a");
  link.href = URL.createObjectURL(new Blob([ics], { type: "text/calendar" }));
  link.download = a.title.replace(/\s+/g, "-").toLowerCase() + ".ics";
  link.click();
  URL.revokeObjectURL(link.href);
  toast("Added to calendar");
}

// ---- Filter menu ----
function setFilter(cat) {
  activeCategory = cat;
  filterLabel.textContent = cat || "Filter";
  filterBtn.classList.toggle("active", !!cat);
  filterMenu.querySelectorAll("[data-cat]").forEach(b => b.classList.toggle("on", b.dataset.cat === cat));
  closeMenu();
  render();
}
function closeMenu() { filterMenu.hidden = true; filterBtn.setAttribute("aria-expanded", "false"); }
filterBtn.addEventListener("click", () => {
  filterMenu.hidden = !filterMenu.hidden;
  filterBtn.setAttribute("aria-expanded", String(!filterMenu.hidden));
});
filterMenu.querySelectorAll("[data-cat]").forEach(b =>
  b.addEventListener("click", () => setFilter(activeCategory === b.dataset.cat ? null : b.dataset.cat)));
document.getElementById("clearFilter").addEventListener("click", () => setFilter(null));
document.addEventListener("click", e => { if (!e.target.closest(".filter-wrap")) closeMenu(); });
document.addEventListener("keydown", e => { if (e.key === "Escape") closeMenu(); });

// ---- Search ----
searchToggle.addEventListener("click", () => {
  searchBar.hidden = !searchBar.hidden;
  searchToggle.setAttribute("aria-expanded", String(!searchBar.hidden));
  if (!searchBar.hidden) searchInput.focus();
  else { searchInput.value = ""; query = ""; render(); }
});
searchInput.addEventListener("input", () => { query = searchInput.value; render(); });

// ---- Toast ----
let toastTimer;
function toast(msg) {
  toastEl.textContent = msg;
  toastEl.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toastEl.classList.remove("show"), 1800);
}

render();

// ---- Navigation buttons ----
const homeBtn = document.getElementById("homeBtn");
homeBtn.addEventListener("click", function () {
  window.location.href = "index.html";
});

const profileBtn = document.getElementById("profileBtn");
if (profileBtn) {
  profileBtn.addEventListener("click", function () {
    window.location.href = "student-profile.html";
  });
}

// Any other button with data-href (calendar, messages, explore, notifications)
document.querySelectorAll("[data-href]").forEach(btn =>
  btn.addEventListener("click", () => { window.location.href = btn.dataset.href; }));
