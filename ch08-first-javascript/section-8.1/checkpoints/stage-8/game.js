// ==================================================
//  The Bean Jar Challenge
//  A console game for Trailhead Coffee Roasters
//  Written by: Your Name
// ==================================================

// ---------- Stage 8: functions ----------
// Gives back a random whole number from 1 to max
function pickSecretNumber(max) {
  return Math.floor(Math.random() * max) + 1;
}

// Plays one whole game, from welcome to goodbye
function playGame() {
  // ---------- Stage 1: game settings ----------
  const gameName = "The Bean Jar Challenge";
  const maxBeans = 100;
  const maxTries = 7;

  let triesLeft = maxTries;
  let hasWon = false;
  let guesses = [];

  // ---------- Stage 2: welcome message ----------
  console.log(`*** Welcome to ${gameName}! ***`);
  console.log(`Trailhead filled a jar with 1 to ${maxBeans} coffee beans.`);
  console.log(`Guess how many in ${maxTries} tries and win a free latte!`);

  // ---------- Stage 3: ask the player ----------
  let playerName = prompt("What is your name?");
  if (playerName === null || playerName === "") {
    playerName = "Mystery Guest";
  }
  console.log(`Good luck, ${playerName}!`);

  // ---------- Stage 4: the secret number ----------
  const secretNumber = pickSecretNumber(maxBeans);
  // console.log(`(Testing) The secret number is ${secretNumber}`);

  // ---------- Stage 6: the game loop ----------
  while (triesLeft > 0 && hasWon === false) {
    const answer = prompt(`How many beans are in the jar? (1 to ${maxBeans}) Tries left: ${triesLeft}`);

    if (answer === null) {
      console.log("You left the game. See you next time!");
      break;
    }

    const guess = Number(answer);

    // ---------- Stage 5: check the guess ----------
    if (isNaN(guess) || guess < 1 || guess > maxBeans) {
      console.log(`"${answer}" is not a number from 1 to ${maxBeans}.`);
    } else {
      triesLeft = triesLeft - 1;
      guesses.push(guess);

      if (guess === secretNumber) {
        hasWon = true;
        console.log(`YES! The jar has ${secretNumber} beans. You win a free latte, ${playerName}!`);
      } else if (guess > secretNumber) {
        console.log(`${guess} is too many beans. Guess lower! (${triesLeft} tries left)`);
      } else {
        console.log(`${guess} is too few beans. Guess higher! (${triesLeft} tries left)`);
      }
    }
  }

  if (triesLeft === 0 && hasWon === false) {
    console.log(`Out of tries! The jar had ${secretNumber} beans. Better luck next time, ${playerName}.`);
  }

  // ---------- Stage 7: show every guess ----------
  console.log(`You made ${guesses.length} guesses:`);
  for (let i = 0; i < guesses.length; i++) {
    console.log(`Guess ${i + 1}: ${guesses[i]}`);
  }
}

// Start a game when the page loads
playGame();
console.log("Want to play again? Type playGame() below and press Enter.");
