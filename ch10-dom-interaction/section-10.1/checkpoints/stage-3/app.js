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

// ---------- Stage 2: work on every card at once ----------
const cards = document.querySelectorAll(".card");
for (const card of cards) {
  if (card.dataset.new === "yes") {
    addBadge(card);
  }
}
itemCountText.textContent = `Showing ${cards.length} items`;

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

// ---------- start: connect the events ----------
const detailButtons = document.querySelectorAll(".details-btn");
for (const button of detailButtons) {
  button.addEventListener("click", toggleDetails);
}
themeButton.addEventListener("click", toggleTheme);
