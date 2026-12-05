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
