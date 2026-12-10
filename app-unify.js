// Remove the obsolete global controls from every non-weather page.
document.querySelectorAll(".top-right, .top-actions, .topbar .pill").forEach((node) => node.remove());
document.querySelectorAll("header button[aria-label='Notifications'], header a[aria-label='Notifications'], header button[aria-label='Search'], header a[aria-label='Search']")
  .forEach((node) => node.remove());
document.querySelectorAll(".bottom-nav [aria-label='Explore'], .bottom-nav [aria-label='Search'], .bottom-nav [data-href='search.html'], .bottomnav [aria-label='Explore'], .bottomnav [aria-label='Search']")
  .forEach((node) => node.remove());

// Keep page-specific search fields available after removing the global search icon.
document.getElementById("search-box")?.removeAttribute("hidden");
document.getElementById("searchBar")?.removeAttribute("hidden");

// Calendar and message navigation is consistent on every page that uses this shell.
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
