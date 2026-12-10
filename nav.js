/* ==========================================================
   nav.js - makes the bottom menu work on every page.
   Add this line at the end of each page, before its own script:
     <script src="nav.js"></script>
   Home -> home.html | Calendar -> study-planner.html | Messages -> messages.html
   ========================================================== */

/* Where each menu button goes (matched by its aria-label) */
const NAV_PAGES = {
  home: 'home.html',
  calendar: 'study-planner.html',
  messages: 'messages.html'
};

/* Same pages, in menu order: used if a button has no aria-label */
const NAV_ORDER = ['home.html', 'study-planner.html', 'messages.html'];

const navBar = document.querySelector('.bottom-nav');

if (navBar) {
  navBar.addEventListener('click', (event) => {
    const button = event.target.closest('button');
    if (!button) return;                                  // the click was not on a button

    const label = (button.getAttribute('aria-label') || '').trim().toLowerCase();
    const index = Array.from(navBar.querySelectorAll('button')).indexOf(button);
    const page = NAV_PAGES[label] || NAV_ORDER[index];    // label first, position as backup
    if (!page) return;                                    // unknown button: do nothing

    const current = window.location.pathname.split('/').pop();
    if (current !== page) window.location.href = page;    // already on that page: stay
  });
}
