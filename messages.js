/* ==========================================================
   messages.js - used by messages.html
   The conversations below are EXAMPLES so the page has
   something to show. Replace them with real data later.
   ========================================================== */

/* ---------- 1. EXAMPLE DATA ---------- */
const conversations = [
  {
    id: 1, name: 'Salma Mostafa', faculty: 'Faculty of Commerce',
    unread: 2, when: '9:41 AM', day: 'Today',
    messages: [
      { from: 'them', text: 'Hi! I saw your post in the marketplace.', time: '9:38 AM' },
      { from: 'them', text: 'Is the Calculus textbook still available?', time: '9:41 AM' }
    ]
  },
  {
    id: 2, name: 'Omar Hassan', faculty: 'Faculty of Engineering',
    unread: 1, when: '8:15 AM', day: 'Today',
    messages: [
      { from: 'them', text: "The library's 3rd floor is really quiet today.", time: '8:10 AM' },
      { from: 'me', text: 'Nice! What time are you going?', time: '8:12 AM' },
      { from: 'them', text: 'Around 11. Want to join?', time: '8:15 AM' }
    ]
  },
  {
    id: 3, name: 'Mariam Khaled', faculty: 'Faculty of Science',
    unread: 0, when: 'Yesterday', day: 'Yesterday',
    messages: [
      { from: 'them', text: 'Sent you my notes for chapter 4.', time: '6:02 PM' },
      { from: 'me', text: "You're a lifesaver, thank you!", time: '6:20 PM' },
      { from: 'them', text: 'Anytime! Good luck on the quiz.', time: '6:21 PM' }
    ]
  },
  {
    id: 4, name: 'Karim Adel', faculty: 'Faculty of Business',
    unread: 0, when: 'Mon', day: 'Monday',
    messages: [
      { from: 'me', text: 'Are we still meeting for the study group?', time: '2:05 PM' },
      { from: 'them', text: 'Yes! 5 PM at the study spot.', time: '2:10 PM' },
      { from: 'me', text: 'Perfect, see you there.', time: '2:11 PM' }
    ]
  }
];

/* Demo only: the "student" answers with one of these after you send a message */
const demoReplies = [
  'Sounds good!',
  'Perfect, thanks for letting me know.',
  'Let me check and get back to you.',
  'Haha, sure. See you soon!'
];
let replyCount = 0;

/* ---------- 2. ELEMENTS ---------- */
const phone        = document.querySelector('.phone');
const topBar       = document.getElementById('topBar');
const bottomNav    = document.getElementById('bottomNav');
const listView     = document.getElementById('listView');
const chatView     = document.getElementById('chatView');
const chatList     = document.getElementById('chatList');
const chatSearch   = document.getElementById('chatSearch');
const noResults    = document.getElementById('noResults');
const chatAvatar   = document.getElementById('chatAvatar');
const chatName     = document.getElementById('chatName');
const chatFaculty  = document.getElementById('chatFaculty');
const chatBody     = document.getElementById('chatBody');
const composer     = document.getElementById('composer');
const messageInput = document.getElementById('messageInput');
const backButton   = document.getElementById('backButton');
const profileBtn   = document.getElementById('profileBtn');

let openId = null;   // id of the conversation that is open (null = the list is showing)

/* ---------- 3. SMALL HELPERS ---------- */
function initials(name) {
  return name.split(' ').map(word => word[0]).join('').slice(0, 2).toUpperCase();
}

function nowLabel() {
  return new Date().toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' });
}

function find(id) {
  return conversations.find(c => c.id === id);
}

function lastMessage(conversation) {
  return conversation.messages[conversation.messages.length - 1];
}

/* ---------- 4. CHAT LIST ---------- */
function renderList() {
  const query = chatSearch.value.trim().toLowerCase();
  const shown = conversations.filter(c =>
    c.name.toLowerCase().includes(query) ||
    lastMessage(c).text.toLowerCase().includes(query)
  );

  chatList.replaceChildren();
  noResults.classList.toggle('hidden', shown.length > 0);

  shown.forEach(conversation => {
    const item = document.createElement('button');
    item.className = 'chat-item' + (conversation.unread ? ' unread' : '');
    item.addEventListener('click', () => openChat(conversation.id));

    const avatar = document.createElement('div');
    avatar.className = 'chat-avatar';
    avatar.textContent = initials(conversation.name);

    const text = document.createElement('div');
    text.className = 'chat-text';
    const name = document.createElement('strong');
    name.className = 'chat-name';
    name.textContent = conversation.name;
    const preview = document.createElement('span');
    preview.className = 'chat-preview';
    const last = lastMessage(conversation);
    preview.textContent = (last.from === 'me' ? 'You: ' : '') + last.text;
    text.append(name, preview);

    const side = document.createElement('div');
    side.className = 'chat-side';
    const time = document.createElement('span');
    time.className = 'chat-time';
    time.textContent = conversation.when;
    side.append(time);
    if (conversation.unread) {
      const badge = document.createElement('span');
      badge.className = 'badge';
      badge.textContent = conversation.unread;
      side.append(badge);
    }

    item.append(avatar, text, side);
    chatList.append(item);
  });
}

/* ---------- 5. CONVERSATION ---------- */
function bubble(message) {
  const div = document.createElement('div');
  div.className = 'bubble ' + message.from;
  div.append(message.text);                 // text only, so nothing typed can break the page
  const time = document.createElement('time');
  time.textContent = message.time;
  div.append(time);
  return div;
}

function renderChat(conversation) {
  chatAvatar.textContent = initials(conversation.name);
  chatName.textContent = conversation.name;
  chatFaculty.textContent = conversation.faculty;

  chatBody.replaceChildren();
  const day = document.createElement('span');
  day.className = 'day';
  day.textContent = conversation.day;
  chatBody.append(day);
  conversation.messages.forEach(message => chatBody.append(bubble(message)));
  phone.scrollTop = phone.scrollHeight;     // jump to the newest message
}

function showScreen(showChat) {
  listView.classList.toggle('hidden', showChat);
  topBar.classList.toggle('hidden', showChat);
  bottomNav.classList.toggle('hidden', showChat);
  chatView.classList.toggle('hidden', !showChat);
}

function openChat(id) {
  const conversation = find(id);
  openId = id;
  conversation.unread = 0;                  // opening a chat marks it as read
  showScreen(true);
  renderChat(conversation);
  messageInput.focus();
}

function closeChat() {
  openId = null;
  showScreen(false);
  renderList();
  phone.scrollTop = 0;
}

backButton.addEventListener('click', closeChat);

/* ---------- 6. SEND A MESSAGE ---------- */
composer.addEventListener('submit', (event) => {
  event.preventDefault();                   // stops the page from reloading
  const text = messageInput.value.trim();
  if (!text || openId === null) return;     // ignore empty messages

  const conversation = find(openId);
  conversation.messages.push({ from: 'me', text, time: nowLabel() });
  conversation.when = nowLabel();
  messageInput.value = '';
  renderChat(conversation);

  /* Demo: the student answers after a moment */
  const id = conversation.id;
  setTimeout(() => receiveReply(id), 1200);
});

function receiveReply(id) {
  const conversation = find(id);
  conversation.messages.push({
    from: 'them',
    text: demoReplies[replyCount % demoReplies.length],
    time: nowLabel()
  });
  replyCount++;
  conversation.when = nowLabel();

  if (openId === id) {
    renderChat(conversation);               // chat is open: show the reply right away
  } else {
    conversation.unread++;                  // chat is closed: show a badge in the list
    renderList();
  }
}

/* ---------- 7. SEARCH + NAVIGATION ---------- */
chatSearch.addEventListener('input', renderList);

/* The bottom menu (home, calendar, messages) is handled by nav.js */
profileBtn.addEventListener('click', () => {
  window.location.href = 'student-profile.html';
});

renderList();
