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

// ---------- Stage 3: ask the player ----------
let playerName = prompt("What is your name?");
console.log(`Good luck, ${playerName}!`);

// ---------- Stage 4: the secret number ----------
const secretNumber = Math.floor(Math.random() * maxBeans) + 1;
console.log(`(Testing) The secret number is ${secretNumber}`);

// Ask for one guess
const answer = prompt(`How many beans are in the jar? (1 to ${maxBeans})`);
const guess = Number(answer);
console.log(`You guessed ${guess}.`);
