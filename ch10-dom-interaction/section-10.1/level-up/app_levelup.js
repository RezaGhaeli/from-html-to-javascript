// ==================================================
//  The Trailhead Menu Board: Level Up solutions (1 to 4)
//  Trailhead Coffee Roasters
//  Written by: Your Name
// ==================================================

// ---------- find the elements ----------
const menuGrid = document.getElementById("menuGrid");
const itemCountText = document.getElementById("itemCount");
const themeButton = document.getElementById("themeButton");
const favCountText = document.getElementById("favCount");
const filterButtons = document.querySelectorAll(".filter-btn");
const prevButton = document.getElementById("prevButton");
const nextButton = document.getElementById("nextButton");
const pageInfoText = document.getElementById("pageInfo");
const searchBox = document.getElementById("searchBox");       // Level Up 2
const pageNumbers = document.getElementById("pageNumbers");   // Level Up 3

// ---------- what the page is showing right now ----------
let currentCategory = "all";
let currentPage = 1;
const itemsPerPage = 4;
let searchText = "";   // Level Up 2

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
  if (item.favourite) {
    card.classList.add("fav");
  }
  return card;
}

// ---------- Stage 7: show one page of the chosen category ----------
function showMenu() {
  const visible = getVisibleItems();
  const totalPages = Math.max(1, Math.ceil(visible.length / itemsPerPage));
  const start = (currentPage - 1) * itemsPerPage;
  const pageItems = visible.slice(start, start + itemsPerPage);

  menuGrid.innerHTML = "";
  for (const item of pageItems) {
    menuGrid.appendChild(makeCard(item));
  }

  itemCountText.textContent = `Showing ${pageItems.length} of ${visible.length} items`;
  pageInfoText.textContent = `Page ${currentPage} of ${totalPages}`;
  prevButton.disabled = currentPage === 1;
  nextButton.disabled = currentPage === totalPages;

  // Level Up 3: one numbered button per page
  pageNumbers.innerHTML = "";
  for (let page = 1; page <= totalPages; page++) {
    const button = document.createElement("button");
    button.textContent = page;
    button.dataset.page = page;
    if (page === currentPage) {
      button.classList.add("active");
    }
    pageNumbers.appendChild(button);
  }
}

// ---------- Stage 5: favourites ----------
function toggleFavourite(event) {
  const button = event.target;
  const card = button.closest(".card");
  const item = menuItems[card.dataset.index];
  item.favourite = !item.favourite;
  card.classList.toggle("fav");
  updateFavCount();
  if (currentCategory === "favourites") {   // Level Up 4: the list of favourites changed
    showMenu();
  }
}

function updateFavCount() {
  let count = 0;
  for (const item of menuItems) {
    if (item.favourite) {
      count = count + 1;
    }
  }
  favCountText.textContent = count;
}

// ---------- Stage 5: one listener for the whole menu ----------
function handleMenuClick(event) {
  if (event.target.classList.contains("details-btn")) {
    toggleDetails(event);
  }
  if (event.target.classList.contains("fav-btn")) {
    toggleFavourite(event);
  }
}

// ---------- Stage 6: filter by category ----------
function getVisibleItems() {
  const visible = [];
  for (const item of menuItems) {
    const inCategory = currentCategory === "all" || item.category === currentCategory
      || (currentCategory === "favourites" && item.favourite);                  // Level Up 4
    const matchesSearch = item.name.toLowerCase().includes(searchText);           // Level Up 2
    if (inCategory && matchesSearch) {
      visible.push(item);
    }
  }
  return visible;
}

function chooseCategory(event) {
  const clicked = event.target;
  for (const button of filterButtons) {
    button.classList.remove("active");
  }
  clicked.classList.add("active");
  currentCategory = clicked.dataset.category;
  currentPage = 1;
  showMenu();
}

// ---------- Stage 7: move between pages ----------
function goToNextPage() {
  currentPage = currentPage + 1;
  showMenu();
}

function goToPrevPage() {
  currentPage = currentPage - 1;
  showMenu();
}

// ---------- Level Up 1: Escape closes every open card ----------
function handleKey(event) {
  if (event.key === "Escape") {
    const openCards = document.querySelectorAll(".card.open");
    for (const card of openCards) {
      card.classList.remove("open");
      card.querySelector(".details-btn").textContent = "Show details";
    }
  }
}

// ---------- Level Up 2: search as you type ----------
function handleSearch() {
  searchText = searchBox.value.trim().toLowerCase();
  currentPage = 1;
  showMenu();
}

// ---------- Level Up 3: click a page number ----------
function choosePage(event) {
  if (event.target.dataset.page) {
    currentPage = Number(event.target.dataset.page);
    showMenu();
  }
}

// ---------- start: connect the events ----------
menuGrid.addEventListener("click", handleMenuClick);
themeButton.addEventListener("click", toggleTheme);
for (const button of filterButtons) {
  button.addEventListener("click", chooseCategory);
}
prevButton.addEventListener("click", goToPrevPage);
nextButton.addEventListener("click", goToNextPage);
document.addEventListener("keydown", handleKey);          // Level Up 1
searchBox.addEventListener("input", handleSearch);        // Level Up 2
pageNumbers.addEventListener("click", choosePage);        // Level Up 3

// Build the menu from the data when the page loads
showMenu();
