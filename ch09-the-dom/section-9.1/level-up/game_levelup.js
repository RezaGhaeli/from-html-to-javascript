// ==================================================
//  The Bean Jar Challenge: Web Edition
//  Trailhead Coffee Roasters
//  Level Up solutions, marked [C1] to [C3]
//  Written by: Your Name
// ==================================================

// Gives back a random whole number from 1 to max (from Module 8)
function pickSecretNumber(max) {
  return Math.floor(Math.random() * max) + 1;
}

// ---------- game settings ----------
const maxBeans = 100;
const maxTries = 7;
let triesLeft = maxTries;
let secretNumber = pickSecretNumber(maxBeans);
console.log("(Testing) The secret number is " + secretNumber);

// ---------- find the elements ----------
const introText = document.getElementById("intro");
const messageText = document.getElementById("message");
const triesText = document.getElementById("triesLeft");
const jarImage = document.getElementById("jarImage");
const guessInput = document.getElementById("guessInput");
const guessButton = document.getElementById("guessButton");
const guessList = document.getElementById("guessList");
const newGameButton = document.getElementById("newGameButton");
const clockText = document.getElementById("clock");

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

// ---------- Stage 5: check the guess ----------
function checkGuess() {
  const guess = Number(guessInput.value);

  if (guessInput.value === "" || guess < 1 || guess > maxBeans) {
    showResult(`Please type a number from 1 to ${maxBeans}.`, "info");
  } else if (alreadyGuessed(guess)) {
    // [C3] a repeated guess does not use a try
    showResult(`You already guessed ${guess}. Try another number.`, "info");
  } else {
    triesLeft = triesLeft - 1;
    triesText.textContent = triesLeft;
    if (guess === secretNumber) {
      addToGuessList(guess, "win");
      showResult(`Yes! There are ${secretNumber} beans. You win a free latte!`, "win");
      endGame();
    } else if (triesLeft === 0) {
      addToGuessList(guess, guess > secretNumber ? "too-many" : "too-few");
      showResult(`Out of tries! The jar had ${secretNumber} beans.`, "lose");
      endGame();
    } else if (guess > secretNumber) {
      addToGuessList(guess, "too-many");
      showResult(`${guess} is too many beans. Go lower!`, "too-many");
    } else {
      addToGuessList(guess, "too-few");
      showResult(`${guess} is too few beans. Go higher!`, "too-few");
    }
  }

  guessInput.value = "";
  guessInput.focus();
}

// Stops the game: the box and the Guess button no longer work
function endGame() {
  guessInput.disabled = true;
  guessButton.disabled = true;
}

// ---------- Stage 6: add a guess to the list ----------
// [C2] the type ("too-many", "too-few", "win") becomes a class, so each item gets the colour of its hint
function addToGuessList(guess, type) {
  const item = document.createElement("li");
  item.textContent = guess;
  item.classList.add(type);
  guessList.appendChild(item);
}

// [C3] true if the number is already in the list on the page
function alreadyGuessed(guess) {
  const items = guessList.querySelectorAll("li");
  for (let i = 0; i < items.length; i++) {
    if (Number(items[i].textContent) === guess) {
      return true;
    }
  }
  return false;
}

// ---------- Stage 7: start a new game ----------
function startNewGame() {
  secretNumber = pickSecretNumber(maxBeans);
  console.log("(Testing) The secret number is " + secretNumber);
  triesLeft = maxTries;
  triesText.textContent = triesLeft;
  guessList.innerHTML = "";
  guessInput.disabled = false;
  guessButton.disabled = false;
  showResult("A new jar! Type a number and click Guess.", "info");
  guessInput.focus();
}

// ---------- Stage 8: the live clock ----------
function updateClock() {
  const now = new Date();
  const date = now.toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" });
  const time = now.toLocaleTimeString("en-US");
  clockText.textContent = `${date} | ${time}`;
}

// ---------- start: connect the events ----------
guessButton.addEventListener("click", checkGuess);
newGameButton.addEventListener("click", startNewGame);

// [C1] pressing Enter in the box works like clicking Guess
guessInput.addEventListener("keydown", function (event) {
  if (event.key === "Enter") {
    checkGuess();
  }
});

// Show the time now, then update it every 1000 ms (1 second)
updateClock();
setInterval(updateClock, 1000);
