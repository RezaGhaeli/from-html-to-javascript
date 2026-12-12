// ==================================================
//  Bean Pop
//  Trailhead Coffee Roasters
//  Written by: Your Name
// ==================================================

// ---------- find the elements ----------
const scoreText = document.getElementById("score");
const timeText = document.getElementById("time");
const messageText = document.getElementById("message");
const startButton = document.getElementById("startButton");
const field = document.getElementById("field");
const beanImg = document.getElementById("bean");

// ---------- the game's state ----------
let score = 0;
let timeLeft = 30;
let timerId = null;
let gameRunning = false;
let x = 275;
let y = 155;
let speedX = 3;
let speedY = 2;

// ---------- game settings ----------
const beanSize = 50;

// ---------- Stage 3: a random whole number from min to max ----------
function randomNumber(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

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
  score = 0;
  scoreText.textContent = score;
  timeLeft = 30;
  timeText.textContent = timeLeft;
  messageText.textContent = "Go!";
  startButton.disabled = true;

  gameRunning = true;
  timerId = setInterval(tick, 1000);
  requestAnimationFrame(gameLoop);
}

function endGame() {
  clearInterval(timerId);
  gameRunning = false;
  messageText.textContent = `Time's up! You scored ${score}.`;
  startButton.disabled = false;
  startButton.textContent = "Play again";
}

// ---------- Stage 2: move the bean one small step ----------
function moveBean() {
  x = x + speedX;
  y = y + speedY;
  if (x < 0 || x > field.clientWidth - beanSize) {
    speedX = -speedX;
  }
  if (y < 0 || y > field.clientHeight - beanSize) {
    speedY = -speedY;
  }
  beanImg.style.left = x + "px";
  beanImg.style.top = y + "px";
}

// ---------- Stage 2: the animation loop, one step per frame ----------
function gameLoop() {
  if (gameRunning) {
    moveBean();
    requestAnimationFrame(gameLoop);
  }
}

// ---------- Stage 3: pop the bean, then bring it back somewhere else ----------
function popBean() {
  if (gameRunning) {
    score = score + 1;
    scoreText.textContent = score;
    beanImg.classList.add("popped");
    setTimeout(newBean, 400);
  }
}

function newBean() {
  x = randomNumber(0, field.clientWidth - beanSize);
  y = randomNumber(0, field.clientHeight - beanSize);
  beanImg.classList.remove("popped");
}

// ---------- start: connect the events ----------
startButton.addEventListener("click", startGame);
beanImg.addEventListener("click", popBean);
