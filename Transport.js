let seats = 3;

const message = document.getElementById("message");
const searchInput = document.getElementById("searchInput");
const studentCards = Array.from(document.querySelectorAll(".student-card"));
const emptyState = document.getElementById("emptyState");
const rideCount = document.getElementById("rideCount");
const mapElement = document.getElementById("map");
const locationButton = document.getElementById("locationBtn");
const bottomNav = document.querySelector(".bottom-nav");
const navButtons = Array.from(bottomNav.querySelectorAll(".nav-button"));
const campusLocation = "German International University, Cairo, Egypt";
const mapUrl = "https://maps.google.com/maps?q=" + encodeURIComponent(campusLocation) + "&z=15&output=embed";
const mapFrame = document.createElement("iframe");
mapFrame.title = "Map of German International University, Cairo, Egypt";
mapFrame.loading = "lazy";
mapFrame.allowFullscreen = true;
mapFrame.src = mapUrl;
mapElement.appendChild(mapFrame);

function showMsg(text) {
  message.textContent = text;
  message.classList.add("visible");
}

function setActiveNavButton(button) {
  navButtons.forEach(function (navButton) {
    navButton.classList.toggle("active", navButton === button);
  });

  const navRect = bottomNav.getBoundingClientRect();
  const buttonRect = button.getBoundingClientRect();
  const indicatorX = buttonRect.left - navRect.left + buttonRect.width / 2;
  bottomNav.style.setProperty("--nav-indicator-x", indicatorX + "px");
}

function activateNavButton(button) {
  const label = (button.getAttribute("aria-label") || "").toLowerCase();
  const destinations = {
    home: "home.html",
    calendar: "study-planner.html",
    messages: "messages.html",
  };
  const destination = destinations[label];
  if (destination) {
    window.location.href = destination;
    return;
  }
  if (button.dataset.msg) showMsg(button.dataset.msg);
}

setActiveNavButton(bottomNav.querySelector(".nav-button.active"));

let activePointerId = null;
let slidingButton = null;

bottomNav.addEventListener("pointerdown", function (event) {
  if (event.pointerType !== "touch" || activePointerId !== null) return;

  const button = event.target.closest(".nav-button");
  if (!button) return;

  event.preventDefault();
  activePointerId = event.pointerId;
  slidingButton = button;
  bottomNav.setPointerCapture(event.pointerId);
  bottomNav.classList.add("is-sliding");
  setActiveNavButton(button);
});

bottomNav.addEventListener("pointermove", function (event) {
  if (event.pointerId !== activePointerId) return;

  const element = document.elementFromPoint(event.clientX, event.clientY);
  const button = element && element.closest(".nav-button");
  if (!button || !bottomNav.contains(button)) return;

  slidingButton = button;
  setActiveNavButton(button);
});

function finishNavSlide(event, activate) {
  if (event.pointerId !== activePointerId) return;

  bottomNav.classList.remove("is-sliding");
  if (activate && slidingButton) activateNavButton(slidingButton);
  activePointerId = null;
  slidingButton = null;
}

bottomNav.addEventListener("pointerup", function (event) {
  finishNavSlide(event, true);
});

bottomNav.addEventListener("pointercancel", function (event) {
  finishNavSlide(event, false);
});

window.addEventListener("resize", function () {
  const activeButton = bottomNav.querySelector(".nav-button.active");
  if (activeButton) setActiveNavButton(activeButton);
});

document.querySelectorAll("[data-msg]").forEach(function (button) {
  button.addEventListener("click", function () {
    if (button.classList.contains("nav-button")) setActiveNavButton(button);
    showMsg(button.dataset.msg);
  });
});

document.getElementById("profileBtn").addEventListener("click", function () {
  showMsg("Your profile is coming soon.");
});

locationButton.addEventListener("click", function () {
  mapFrame.src = mapUrl;
  showMsg("Map centered on " + campusLocation + ".");
});

document.getElementById("filterBtn").addEventListener("click", function () {
  showMsg("Ride filters are coming soon.");
});

searchInput.addEventListener("input", function () {
  const search = searchInput.value.trim().toLowerCase();
  let visibleRides = 0;

  studentCards.forEach(function (card) {
    const matches = (card.dataset.name + " " + card.dataset.university).toLowerCase().includes(search);
    card.hidden = !matches;
    if (matches) visibleRides++;
  });

  rideCount.textContent = visibleRides + (visibleRides === 1 ? " ride" : " rides");
  emptyState.hidden = visibleRides !== 0;
});

document.querySelectorAll(".join-button").forEach(function (button) {
  button.addEventListener("click", function () {
    if (seats === 0) {
      showMsg("Sorry, the car is full.");
      return;
    }

    seats--;
    button.textContent = "Joined";
    button.disabled = true;
    if (seats === 0) {
      document.querySelectorAll(".join-button:not(:disabled)").forEach(function (rideButton) {
        rideButton.disabled = true;
      });
    }
    showMsg("Ride booked! Seats left: " + seats);
  });
});
