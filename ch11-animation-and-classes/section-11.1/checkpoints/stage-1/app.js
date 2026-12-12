// ==================================================
//  Bean Pop
//  Trailhead Coffee Roasters
//  Written by: Your Name
// ==================================================

// ---------- find the elements ----------
const timeText = document.getElementById("time");
const messageText = document.getElementById("message");
const startButton = document.getElementById("startButton");

// ---------- the game's state ----------
let timeLeft = 30;
let timerId = null;
let gameRunning = false;

// ---------- Stage 1: the countdown ----------
function tick() {
  timeLeft = timeLeft - 1;
  timeText.textContent = timeLeft;
  if (timeLeft === 0) {
    endGame();
  }
}

// ---------- Stage 1: start and end a game ----------
function startGame() {
  timeLeft = 30;
  timeText.textContent = timeLeft;
  messageText.textContent = "Go!";
  startButton.disabled = true;

  gameRunning = true;
  timerId = setInterval(tick, 1000);
}

function endGame() {
  clearInterval(timerId);
  gameRunning = false;
  messageText.textContent = "Time's up!";
  startButton.disabled = false;
  startButton.textContent = "Play again";
}

// ---------- start: connect the events ----------
startButton.addEventListener("click", startGame);
