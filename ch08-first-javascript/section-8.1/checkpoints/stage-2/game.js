// ==================================================
//  The Bean Jar Challenge
//  A console game for Trailhead Coffee Roasters
//  Written by: Your Name
// ==================================================

// ---------- Stage 1: game settings ----------
const gameName = "The Bean Jar Challenge";
const maxBeans = 100;
const maxTries = 7;

let triesLeft = maxTries;
let hasWon = false;

// ---------- Stage 2: welcome message ----------
console.log(`*** Welcome to ${gameName}! ***`);
console.log(`Trailhead filled a jar with 1 to ${maxBeans} coffee beans.`);
console.log(`Guess how many in ${maxTries} tries and win a free latte!`);
