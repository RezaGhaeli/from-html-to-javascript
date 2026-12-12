// ==================================================
//  The Bean Jar Challenge: Web Edition
//  Trailhead Coffee Roasters
//  Written by: Your Name
// ==================================================

// ---------- game settings ----------
const maxBeans = 100;
const maxTries = 7;
let triesLeft = maxTries;

// ---------- find the elements ----------
const introText = document.getElementById("intro");
const messageText = document.getElementById("message");
const triesText = document.getElementById("triesLeft");
const jarImage = document.getElementById("jarImage");

// ---------- write on the page ----------
introText.textContent = `Guess how many beans are in the jar, from 1 to ${maxBeans}. You have ${maxTries} tries.`;
triesText.textContent = triesLeft;

// ---------- Stage 3: show a result on the page ----------
function showResult(text, type) {
  messageText.textContent = text;
  messageText.classList.remove("info", "too-many", "too-few", "win", "lose");
  messageText.classList.add(type);
  jarImage.src = `images/${type}.png`;
  jarImage.alt = text;
}
