// Find the Buy form (the form inside the pop-up) and the confirmation box
const buyForm = document.querySelector(".model form");
const success = document.getElementById("success");

// The item's key: data-id on the form (original items), or ?id=... in the address (new items)
const urlParams = new URLSearchParams(window.location.search);
const key = buyForm.dataset.id || urlParams.get("id");

buyForm.addEventListener("submit", function (event) {
  event.preventDefault();                       // stay on the page

  // Read the list of sold items (empty list if nothing was sold yet)
  const soldItems = JSON.parse(localStorage.getItem("soldItems")) || [];

  // Add this item's key, unless it is already there
  if (!soldItems.includes(key)) {
    soldItems.push(key);
    localStorage.setItem("soldItems", JSON.stringify(soldItems));
  }

  success.classList.remove("hidden");           // show "Item bought!"
});