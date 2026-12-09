// Study Spot Finder - Feature owner: YOUR FULL NAME (ID: YOUR ID)

// 1) Data: one object per study spot (hours are 24h numbers)
const spots = [
  { id: 1, name: "Central Library",    image: "images/library.jpg",
    open: 8,  close: 16, rating: 4.3, location: "5 minutes away" },
  { id: 2, name: "Computer Lab",       image: "images/computer-lab.jpg",
    open: 10, close: 15, rating: 3.8, location: "7 minutes away" },
  { id: 3, name: "General Study Room", image: "images/study-room.jpg",
    open: 7,  close: 18, rating: 4.7, location: "3 minutes away" }
];

// 2) Helpers
function formatHour(h) {
  const suffix = h >= 12 ? "pm" : "am";
  const hour12 = h % 12 === 0 ? 12 : h % 12;
  return hour12 + " " + suffix;
}

function isOpenNow(spot) {
  const hour = new Date().getHours();
  return hour >= spot.open && hour < spot.close;
}

// 3) List page
const listEl = document.getElementById("spot-list");

if (listEl) {
  const filterEl = document.getElementById("filter");
  const searchBox = document.getElementById("search-box");
  const searchToggle = document.getElementById("search-toggle");
  const noResults = document.getElementById("no-results");

  function showSpots() {
    const filter = filterEl.value;
    const text = searchBox.value.trim().toLowerCase();

    const result = spots.filter(function (spot) {
      if (filter === "open" && !isOpenNow(spot)) return false;
      if (filter === "top" && spot.rating < 4.0) return false;
      if (text && !spot.name.toLowerCase().includes(text)) return false;
      return true;
    });

    listEl.innerHTML = "";
    noResults.hidden = result.length > 0;

    result.forEach(function (spot) {
      const open = isOpenNow(spot);
      listEl.innerHTML += `
        <a class="card" href="spot-details.html?id=${spot.id}">
          <img src="${spot.image}" alt="${spot.name}">
          <div class="card-info">
            <h3>${spot.name}</h3>
            <span class="status ${open ? "open" : "closed"}">
              ${open ? "Open currently" : "Closed now"}
            </span>
            <span class="meta">&#128205; ${spot.location}</span>
            <span class="rating">${spot.rating.toFixed(1)} &#9734;</span>
          </div>
        </a>`;
    });
  }

  filterEl.addEventListener("change", showSpots);
  searchBox.addEventListener("input", showSpots);
  searchToggle.addEventListener("click", function () {
    searchBox.hidden = !searchBox.hidden;
    if (!searchBox.hidden) searchBox.focus();
  });

  showSpots();
}

// 4) Details page: read ?id= from the URL and show that spot
const nameEl = document.getElementById("d-name");

if (nameEl) {
  const id = Number(new URLSearchParams(window.location.search).get("id"));
  const spot = spots.find(function (s) { return s.id === id; });

  if (spot) {
    const open = isOpenNow(spot);
    document.getElementById("d-image").src = spot.image;
    document.getElementById("d-image").alt = spot.name;
    nameEl.textContent = spot.name;
    document.getElementById("d-hours").textContent =
      "Open from " + formatHour(spot.open) + " to " + formatHour(spot.close);
    document.getElementById("d-status").textContent =
      open ? "Open currently" : "Closed now";
    document.getElementById("d-rating").textContent =
      spot.rating.toFixed(1) + " Stars Rating";
  } else {
    nameEl.textContent = "Study spot not found";
  }
}
