// Find the search box in the page (by its id)
const searchBox = document.getElementById("search");

// Find the "No items found" message
const noResults = document.getElementById("no-results");


// A function = a block of code we can run again and again
function filterItems() {
  // Take what the user typed, remove extra spaces, make it lowercase
  const items = document.querySelectorAll(".item");
  // Ask for the cards every time, so newly added cards are included too
  const text = searchBox.value.trim().toLowerCase();

  // Counts how many cards match (starts at 0)
  let visibleCount = 0;

  // Go through the cards one by one
  items.forEach(function (item) {
    // The product name (the h1, h2 or h3 inside the card)
    const name = item.querySelector("h1, h2, h3").textContent;

    // The details line (the first <p> inside the card)
    const details = item.querySelector("p").textContent;

    // true if the name or the details contain what the user typed
    const matches = (name + " " + details).toLowerCase().includes(text);

    // Add class "hidden" when it does NOT match, remove it when it does
    item.classList.toggle("hidden", !matches);

    // If it matched, add 1 to the counter
    if (matches) {
      visibleCount = visibleCount + 1;
    }
  });

  // Show the "No items found" message only when 0 cards matched
  noResults.classList.toggle("hidden", visibleCount > 0);
}

// Run filterItems every time the user types or deletes a letter
searchBox.addEventListener("input", filterItems);


// The Sell page saves the condition as a short code; this object turns the code into the words to show
const conditionNames = {
  "new": "New",
  "like-new": "Like New",
  "good": "Good",
  "fair": "Fair"
};

// Small helper: makes a tag (like "h2") that contains some text
function makeElement(tag, text) {
  const element = document.createElement(tag);   // create an empty tag
  element.textContent = text;                    // put the text inside it
  return element;                                // give it back
}

function showSavedItems() {
  // The empty box we added in buy.html
  const container = document.getElementById("my-items");

  // Read the saved list (or an empty list if nothing was saved)
  const savedItems = JSON.parse(localStorage.getItem("items")) || [];

  // Flip the list so the newest item comes first
  savedItems.reverse();

  // Build one card for each saved item
  savedItems.forEach(function (saved) {
    // The card itself: <div class="item">
    const card = document.createElement("div");
    card.className = "item";
    card.dataset.id = saved.id;     // remember which item this card is

    // The photo
    const photo = document.createElement("img");
    photo.src = saved.photo;
    photo.alt = saved.name;

    // The condition line: <p><em>Like New</em></p>
    const conditionLine = document.createElement("p");
    conditionLine.append(makeElement("em", conditionNames[saved.condition]));

    // The price line: <p><b>EGP 1,000</b></p>
    const priceLine = document.createElement("p");
    priceLine.append(makeElement("b", "EGP " + saved.price.toLocaleString("en-US")));
    
    // A link to the details page; the id says WHICH item to open
    const link = document.createElement("a");
    link.className = "btn";
    link.href = "details.html?id=" + saved.id;
    link.textContent = "View Details";

    // Put everything inside the card, in the same order as the other cards
    card.append(
      photo,
      makeElement("h2", saved.name),
      makeElement("p", "New listing"),
      conditionLine,
      priceLine,
      link
    );

    // Add the finished card to the page
    container.appendChild(card);
  });
}

// Run it once when the page opens
showSavedItems();
// Remove every card whose key is in the sold list
function removeSoldItems() {
  const soldItems = JSON.parse(localStorage.getItem("soldItems")) || [];

  document.querySelectorAll(".item").forEach(function (item) {
    if (soldItems.includes(item.dataset.id)) {
      item.remove();                // deletes the card from the page
    }
  });
}

removeSoldItems();

// Show a message when there are no cards left on the page
function showEmptyMessage() {
  // How many cards are still on the page?
  const remaining = document.querySelectorAll(".item");

  // The message we added in buy.html
  const emptyMessage = document.getElementById("empty-message");

  // Hide the message if at least 1 card remains; show it when there are 0
  emptyMessage.classList.toggle("hidden", remaining.length > 0);
}

showEmptyMessage();
