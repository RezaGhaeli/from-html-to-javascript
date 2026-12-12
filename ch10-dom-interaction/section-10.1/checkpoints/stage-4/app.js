// ==================================================
//  The Trailhead Menu Board
//  Trailhead Coffee Roasters
//  Written by: Your Name
// ==================================================

// ---------- find the elements ----------
const menuGrid = document.getElementById("menuGrid");
const itemCountText = document.getElementById("itemCount");
const themeButton = document.getElementById("themeButton");

// ---------- Stage 2: add a "New" badge to one card ----------
function addBadge(card) {
  const badge = document.createElement("span");
  badge.textContent = "New";
  badge.classList.add("badge");
  const title = card.querySelector(".card-name");
  title.appendChild(badge);
}

// ---------- Stage 3: toggles ----------
function toggleDetails(event) {
  const button = event.target;
  const card = button.closest(".card");
  card.classList.toggle("open");
  if (card.classList.contains("open")) {
    button.textContent = "Hide details";
  } else {
    button.textContent = "Show details";
  }
}

function toggleTheme() {
  document.body.classList.toggle("dark");
  if (document.body.classList.contains("dark")) {
    themeButton.textContent = "Light mode";
  } else {
    themeButton.textContent = "Dark mode";
  }
}

// ---------- Stage 4: build one card from one menu item ----------
function makeCard(item) {
  const card = document.createElement("article");
  card.classList.add("card");
  card.dataset.index = menuItems.indexOf(item);
  card.innerHTML = `
    <h3 class="card-name">${item.name}</h3>
    <p class="card-info">${item.category} · $${item.price.toFixed(2)}</p>
    <button class="details-btn">Show details</button>
    <p class="details">${item.details}</p>
    <button class="fav-btn" aria-label="Favourite">♥</button>`;
  if (item.isNew) {
    addBadge(card);
  }
  return card;
}

// ---------- Stage 4: show the whole menu ----------
function showMenu() {
  menuGrid.innerHTML = "";
  for (const item of menuItems) {
    menuGrid.appendChild(makeCard(item));
  }
  itemCountText.textContent = `Showing ${menuItems.length} items`;
}

// ---------- start: connect the events ----------
const detailButtons = document.querySelectorAll(".details-btn");
for (const button of detailButtons) {
  button.addEventListener("click", toggleDetails);
}
themeButton.addEventListener("click", toggleTheme);

// Build the menu from the data when the page loads
showMenu();
