/* ==========================================================
   Profile.js - used by student-profile.html
   ========================================================== */

/* ---------- 1. ELEMENTS ---------- */
const phone          = document.querySelector('.phone');       // the scrolling phone screen
const mainProfile    = document.getElementById('mainProfile');   // my profile
const studentProfile = document.getElementById('studentProfile'); // a friend's profile
const viewFriend     = document.getElementById('viewFriend');  // "View" button
const backButton     = document.getElementById('backButton');  // arrow on the friend's profile
const addFriend      = document.getElementById('addFriend');   // "Add friend" button
const photoInput     = document.getElementById('photoInput');  // hidden file field
const myAvatar       = document.getElementById('myAvatar');    // my round photo
const studentSearch  = document.getElementById('studentSearch'); // "Find Students" field
const friendRow      = document.getElementById('friendRow');   // the friend card
const noResults      = document.getElementById('noResults');   // "No students found."
const profileBtn     = document.getElementById('profileBtn');  // top bar: profile

/* ---------- 2. SWITCH BETWEEN MY PROFILE AND A FRIEND'S ---------- */
function showProfile(showFriend) {
  mainProfile.classList.toggle('hidden', showFriend);     // hide mine when showing the friend's
  studentProfile.classList.toggle('hidden', !showFriend); // and the other way round
  phone.scrollTop = 0;                                    // start at the top of the page
}

viewFriend.addEventListener('click', () => showProfile(true));
backButton.addEventListener('click', () => showProfile(false));

/* ---------- 3. ADD FRIEND ---------- */
addFriend.addEventListener('click', () => {
  addFriend.textContent = 'Request sent';
  addFriend.disabled = true;                              // the grey look comes from the CSS
});

/* ---------- 4. CHANGE PROFILE PHOTO ---------- */
photoInput.addEventListener('change', (event) => {
  const file = event.target.files[0];
  if (!file) return;                                      // nothing was chosen

  const reader = new FileReader();
  reader.onload = () => {
    const image = document.createElement('img');
    image.src = reader.result;
    image.alt = 'Profile picture';
    myAvatar.replaceChildren(image);                      // replaces the silhouette with the photo
  };
  reader.readAsDataURL(file);
});

/* ---------- 5. FIND STUDENTS ---------- */
studentSearch.addEventListener('input', () => {
  const query = studentSearch.value.trim().toLowerCase();
  const matches = friendRow.dataset.name.toLowerCase().includes(query);
  friendRow.classList.toggle('hidden', !matches);         // hide the card if it does not match
  noResults.classList.toggle('hidden', matches);          // show the message instead
});

/* ---------- 6. NAVIGATION ---------- */
/* The bottom menu (home, calendar, messages) is handled by nav.js */
profileBtn.addEventListener('click', () => {
  window.location.href = 'student-profile.html';
});
