// ==================================================
//  The Trailhead Menu Board
//  Trailhead Coffee Roasters
//  Written by: Your Name
// ==================================================

// ---------- find the elements ----------
const menuGrid = document.getElementById("menuGrid");
const itemCountText = document.getElementById("itemCount");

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
