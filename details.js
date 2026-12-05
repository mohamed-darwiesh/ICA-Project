// Condition codes -> words to show (same list as in script.js)
const conditionNames = {
  "new": "New",
  "like-new": "Like New",
  "good": "Good",
  "fair": "Fair"
};

// Read the id from the address, for example details.html?id=1733400000000
const params = new URLSearchParams(window.location.search);
const id = Number(params.get("id"));

// Read the saved list (or an empty list if nothing is saved)
const savedItems = JSON.parse(localStorage.getItem("items")) || [];

// find gives the FIRST item whose id matches (or undefined if none does)
const saved = savedItems.find(function (item) {
  return item.id === id;
});
const soldItems = JSON.parse(localStorage.getItem("soldItems")) || [];
if (saved === undefined || soldItems.includes(String(id))) {
  // Unknown item: go back to the marketplace
  window.location.href = "buy.html";
} else {
  const condition = conditionNames[saved.condition];
  const price = "EGP " + saved.price.toLocaleString("en-US");

  // Fill the card in the background
  document.getElementById("bg-photo").src = saved.photo;
  document.getElementById("bg-photo").alt = saved.name;
  document.getElementById("bg-name").textContent = saved.name;
  document.getElementById("bg-condition").textContent = condition;
  document.getElementById("bg-price").textContent = price;

  // Fill the pop-up
  document.getElementById("pop-photo").src = saved.photo;
  document.getElementById("pop-photo").alt = saved.name;
  document.getElementById("pop-condition").textContent = condition;
  document.getElementById("pop-price").textContent = price;
}