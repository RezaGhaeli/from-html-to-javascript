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

// ---------- write on the page ----------
introText.textContent = `Guess how many beans are in the jar, from 1 to ${maxBeans}. You have ${maxTries} tries.`;
triesText.textContent = triesLeft;
