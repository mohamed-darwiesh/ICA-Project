(() => {
const homeBtn = document.getElementById("homeBtn");

if (homeBtn) {
  homeBtn.addEventListener("click", function () {
    window.location.href = "home.html";
  });
}

const profileBtn = document.getElementById("profileBtn");

if (profileBtn) {
  profileBtn.addEventListener("click", function () {
    window.location.href = "student-profile.html";
  });
}

// Weather pages and any standalone page that uses this script share the same
// destinations for the calendar and messaging icons.
document.addEventListener("click", (event) => {
  const control = event.target.closest("[aria-label]");
  if (!control) return;
  const label = control.getAttribute("aria-label").trim().toLowerCase();
  const destination = label === "calendar" ? "study-planner.html"
    : label === "messages" ? "messages.html" : null;
  if (!destination) return;
  event.preventDefault();
  event.stopImmediatePropagation();
  window.location.href = destination;
}, true);

})();
