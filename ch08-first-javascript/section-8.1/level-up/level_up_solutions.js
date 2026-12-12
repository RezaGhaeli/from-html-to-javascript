// ==================================================
//  The Bean Jar Challenge: Level Up solutions (instructor copy)
//  One possible answer for each optional challenge, marked [C1] to [C5].
// ==================================================

let bestScore = 0; // [C5] lives outside playGame() so it survives between games

function pickSecretNumber(max) {
  return Math.floor(Math.random() * max) + 1;
}

function playGame() {
  const gameName = "The Bean Jar Challenge";
  let maxBeans = 100;
  const maxTries = 7;

  let triesLeft = maxTries;
  let hasWon = false;
  let guesses = [];

  // [C1] difficulty level
  const level = prompt("Choose a level: easy, normal, or hard");
  if (level === "easy") {
    maxBeans = 50;
  } else if (level === "hard") {
    maxBeans = 200;
  }

  console.log(`*** Welcome to ${gameName}! ***`);
  console.log(`Trailhead filled a jar with 1 to ${maxBeans} coffee beans.`);
  console.log(`Guess how many in ${maxTries} tries and win a free latte!`);

  let playerName = prompt("What is your name?");
  if (playerName === null || playerName === "") {
    playerName = "Mystery Guest";
  }
  console.log(`Good luck, ${playerName}!`);

  const secretNumber = pickSecretNumber(maxBeans);

  while (triesLeft > 0 && hasWon === false) {
    const answer = prompt(`How many beans are in the jar? (1 to ${maxBeans}) Tries left: ${triesLeft}`);

    if (answer === null) {
      console.log("You left the game. See you next time!");
      break;
    }

    const guess = Number(answer);

    if (isNaN(guess) || guess < 1 || guess > maxBeans) {
      console.log(`"${answer}" is not a number from 1 to ${maxBeans}.`);
    } else if (guesses.includes(guess)) {
      // [C2] repeated guess: no try is used
      console.log(`You already guessed ${guess}. Try a different number.`);
    } else {
      triesLeft = triesLeft - 1;
      guesses.push(guess);

      // [C3] "1 try" vs "2 tries"
      let tryWord = "tries";
      if (triesLeft === 1) {
        tryWord = "try";
      }

      if (guess === secretNumber) {
        hasWon = true;
        console.log(`YES! The jar has ${secretNumber} beans. You win a free latte, ${playerName}!`);
      } else if (guess > secretNumber) {
        console.log(`${guess} is too many beans. Guess lower! (${triesLeft} ${tryWord} left)`);
      } else {
        console.log(`${guess} is too few beans. Guess higher! (${triesLeft} ${tryWord} left)`);
      }
    }
  }

  if (triesLeft === 0 && hasWon === false) {
    console.log(`Out of tries! The jar had ${secretNumber} beans. Better luck next time, ${playerName}.`);
  }

  console.log(`You made ${guesses.length} guesses:`);
  for (let i = 0; i < guesses.length; i++) {
    console.log(`Guess ${i + 1}: ${guesses[i]}`);
  }

  // [C5] score: 10 points for the winning guess and for every try you did not need
  if (hasWon) {
    const score = (triesLeft + 1) * 10;
    console.log(`Your score: ${score}`);
    if (score > bestScore) {
      bestScore = score;
      console.log("That is a new best score!");
    }
    console.log(`Best score so far: ${bestScore}`);
  }
}

// [C4] play again with confirm()
let playAgain = true;
while (playAgain) {
  playGame();
  playAgain = confirm("Play again?");
}
console.log("Thanks for playing The Bean Jar Challenge!");
