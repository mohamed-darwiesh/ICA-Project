
  const mainProfile = document.getElementById('mainProfile');
  const studentProfile = document.getElementById('studentProfile');
  const viewFriendButton = document.getElementById('viewFriend');
  const backButton = document.getElementById('backButton');
  const addFriendButton = document.getElementById('addFriend');
  const photoInput = document.getElementById('photoInput');
  const myAvatar = document.getElementById('myAvatar');
  const studentSearch = document.getElementById('studentSearch');
  const friendRow = document.getElementById('friendRow');
  const noResults = document.getElementById('noResults');
  const homeBtn = document.getElementById("homeBtn");
  const profileBtn = document.getElementById("profileBtn");

  viewFriendButton.addEventListener('click', () => {
    mainProfile.classList.add('hidden');
    studentProfile.classList.remove('hidden');
  });

  backButton.addEventListener('click', () => {
    studentProfile.classList.add('hidden');
    mainProfile.classList.remove('hidden');
  });

  addFriendButton.addEventListener('click', () => {
    addFriendButton.textContent = 'Request sent';
    addFriendButton.disabled = true;
    addFriendButton.style.opacity = '.75';
  });

  photoInput.addEventListener('change', (event) => {
    const file = event.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      myAvatar.innerHTML = '';
      const image = document.createElement('img');
      image.src = reader.result;
      image.alt = 'Profile picture';
      myAvatar.appendChild(image);
    };
    reader.readAsDataURL(file);
  });

  studentSearch.addEventListener('input', () => {
    const query = studentSearch.value.trim().toLowerCase();
    const matches = friendRow.dataset.name.toLowerCase().includes(query);
    friendRow.classList.toggle('hidden', !matches);
    noResults.classList.toggle('hidden', matches);
  });

  homeBtn.addEventListener("click", function () {
    window.location.href = "index.html";
});

if (profileBtn) {
    profileBtn.addEventListener("click", function () {
        window.location.href = "student-profile.html";
    });
}
