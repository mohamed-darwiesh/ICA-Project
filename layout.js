const topBar = `
<header class="top">
  <button class="icon-btn" aria-label="Profile" id="profileBtn">
    <svg class="person-icon" viewBox="0 0 28 34" fill="none" stroke="currentColor" stroke-width="2.2">
      <circle cx="14" cy="8" r="6.2"/>
      <path d="M3 32v-3.2c0-6 4.7-9.2 11-9.2s11 3.2 11 9.2V32z"/>
    </svg>
  </button>

  <div class="top-right">
    <button class="icon-btn" aria-label="Notifications">
      <svg viewBox="0 0 28 28" fill="none" stroke="currentColor" stroke-width="1.8">
        <path d="M7 19.5h14c-1.5-2-2-3.2-2-7.5a5 5 0 0 0-10 0c0 4.3-.5 5.5-2 7.5Z"/>
        <path d="M11 22c.6 1.5 1.4 2 3 2s2.4-.5 3-2"/>
      </svg>
    </button>
    <button class="icon-btn" aria-label="Search">
      <svg viewBox="0 0 28 28" fill="none" stroke="currentColor" stroke-width="1.8">
        <circle cx="12" cy="12" r="9"/>
        <path d="m19 19 7 7"/>
      </svg>
    </button>
  </div>
</header>`;

const bottomBar = `
<nav class="bottom-nav" aria-label="Main navigation">
  <button class="icon-btn" id="homeBtn" aria-label="Home">
    <svg viewBox="0 0 38 38" fill="none" stroke="currentColor" stroke-width="1.9">
      <path d="m4 16 15-12 15 12v18H23V23h-8v11H4z"/>
    </svg>
  </button>

  <button class="icon-btn" aria-label="Calendar">
    <svg viewBox="0 0 38 38" fill="none" stroke="currentColor" stroke-width="1.8">
      <rect x="5" y="7" width="28" height="27" rx="3"/>
      <path d="M12 3v8m14-8v8M5 14h28M12 20h3m7 0h3m-13 7h3m7 0h3"/>
    </svg>
  </button>

  <button class="icon-btn" aria-label="Messages">
    <svg viewBox="0 0 38 38" fill="none" stroke="currentColor" stroke-width="1.9">
      <path d="m34 5-13 29-5-13L3 15z"/>
      <path d="M16 21 34 5"/>
    </svg>
  </button>

  <button class="icon-btn" aria-label="Explore">
    <svg viewBox="0 0 38 38" fill="none" stroke="currentColor" stroke-width="1.8">
      <circle cx="17" cy="17" r="13"/>
      <path d="m27 27 8 8"/>
    </svg>
  </button>
</nav>`;

// Keep shared navigation inside the budget phone frame so its fixed-position
// layout is measured against the app instead of the full browser window.
const appFrame = document.querySelector("main.app, .phone") || document.body;
appFrame.insertAdjacentHTML("afterbegin", topBar);
appFrame.insertAdjacentHTML("beforeend", bottomBar);

document.getElementById("homeBtn").addEventListener("click", function () {
  window.location.href = "home.html";
});

document.getElementById("profileBtn").addEventListener("click", function () {
  window.location.href = "student-profile.html";
});
