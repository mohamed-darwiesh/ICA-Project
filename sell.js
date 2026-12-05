// Find the elements we need
const form = document.getElementById("sell-form");
const photoInput = document.getElementById("photo");
const preview = document.getElementById("preview");
const nameInput = document.getElementById("item-name");
const priceInput = document.getElementById("price");
const conditionSelect = document.getElementById("condition");

const MAX_PHOTO_SIZE = 500 * 1024;   // biggest photo allowed: 500 KB
let photoData = "";                  // the chosen photo as text (empty at first)

// When the user chooses a photo
photoInput.addEventListener("change", function () {
  const file = photoInput.files[0];  // first chosen file

  if (file) {
    if (file.size > MAX_PHOTO_SIZE) {
      alert("Photo is too big. Choose one under 500 KB.");
      photoInput.value = "";         // forget the file (HTML "required" will ask again)
      photoData = "";
      preview.classList.add("hidden");
    } else {
      const reader = new FileReader();             // turns the file into text
      reader.addEventListener("load", function () {
        photoData = reader.result;                 // keep the photo as text
        preview.src = photoData;                   // show it in the box
        preview.classList.remove("hidden");
      });
      reader.readAsDataURL(file);                  // start reading
    }
  }
});

// This runs only AFTER the browser's own HTML checks have passed
form.addEventListener("submit", function (event) {
  event.preventDefault();            // we decide what happens next

  const name = nameInput.value.trim();   // trim removes spaces at the start and end
  const price = Number(priceInput.value);

  // Two checks that HTML cannot do
  if (name === "") {
    alert("Please enter the item name.");
    return;
  }
  if (price <= 0) {
    alert("Please enter a price greater than 0.");
    return;
  }

  // Build the new item
  const newItem = {
    id: Date.now(),          // unique number (milliseconds since 1970), different for every item
    name: name,
    price: price,
    condition: conditionSelect.value,
    photo: photoData
  };

  try {
    // Old list from storage, or an empty list if nothing is saved yet
    const savedItems = JSON.parse(localStorage.getItem("items")) || [];
    savedItems.push(newItem);                                  // add the new item
    localStorage.setItem("items", JSON.stringify(savedItems)); // save the list as text
    window.location.href = "buy.html";                         // go to the marketplace
  } catch (error) {
    alert("Could not save the item. Try a smaller photo.");
    console.error(error);
  }
});