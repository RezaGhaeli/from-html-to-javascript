// ==================================================
//  Bean Pop: Level Up solutions (1 to 3)
//  Trailhead Coffee Roasters
//  Written by: Your Name
// ==================================================

// ---------- find the elements ----------
const scoreText = document.getElementById("score");
const timeText = document.getElementById("time");
const messageText = document.getElementById("message");
const startButton = document.getElementById("startButton");
const field = document.getElementById("field");
const bestText = document.getElementById("best");

// ---------- the game's state ----------
let score = 0;
let timeLeft = 30;
let timerId = null;
let gameRunning = false;
let paused = false;   // Level Up 3
let beans = [];
let best = Number(localStorage.getItem("beanPopBest"));

// ---------- game settings ----------
const beanSize = 50;
const beanCount = 5;

// ---------- Stage 3: a random whole number from min to max ----------
function randomNumber(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

// ---------- Stage 4: the Bean class (the blueprint for every bean) ----------
class Bean {
  constructor() {
    this.x = randomNumber(0, field.clientWidth - beanSize);
    this.y = randomNumber(0, field.clientHeight - beanSize);
    this.speedX = randomNumber(-3, 3);
    this.speedY = randomNumber(-3, 3);
    this.points = 1;

    this.img = document.createElement("img");
    this.img.src = "images/bean.png";
    this.img.alt = "A coffee bean";
    this.img.classList.add("bean");
    field.appendChild(this.img);
    this.render();
  }

  render() {
    this.img.style.left = this.x + "px";
    this.img.style.top = this.y + "px";
  }

  move() {
    this.x = this.x + this.speedX;
    this.y = this.y + this.speedY;
    if (this.x < 0 || this.x > field.clientWidth - beanSize) {
      this.speedX = -this.speedX;
    }
    if (this.y < 0 || this.y > field.clientHeight - beanSize) {
      this.speedY = -this.speedY;
    }
    this.render();
  }

  pop() {
    this.img.classList.add("popped");
  }
}

// ---------- Stage 5: a golden bean is a Bean, with a few changes ----------
class GoldenBean extends Bean {
  constructor() {
    super();
    this.points = 5;
    this.speedX = this.speedX * 2;
    this.speedY = this.speedY * 2;
    this.img.src = "images/golden-bean.png";
    this.img.alt = "A golden coffee bean";
    this.img.classList.add("golden");
  }

  pop() {
    super.pop();
    messageText.textContent = "Golden bean! +5";
  }
}

// ---------- Level Up 2: a burnt bean costs 3 points ----------
class BurntBean extends Bean {
  constructor() {
    super();
    this.points = -3;
    this.img.src = "images/burnt-bean.png";
    this.img.alt = "A burnt coffee bean";
  }

  pop() {
    super.pop();
    messageText.textContent = "Burnt bean! -3";
  }
}

// ---------- Stage 5 + Level Up 2: make one new bean; golden or burnt, 1 in 6 each ----------
function makeBean() {
  const roll = randomNumber(1, 6);
  if (roll === 1) {
    return new GoldenBean();
  }
  if (roll === 2) {
    return new BurntBean();
  }
  return new Bean();
}

// ---------- Stage 1: the countdown ----------
function tick() {
  timeLeft = timeLeft - 1;
  timeText.textContent = timeLeft;
  if (timeLeft <= 5) {
    timeText.classList.add("hurry");
  }
  if (timeLeft === 10) {                    // Level Up 1: final sprint
    for (const bean of beans) {
      bean.speedX = bean.speedX * 2;
      bean.speedY = bean.speedY * 2;
    }
    messageText.textContent = "Final sprint!";
  }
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

  field.innerHTML = "";
  beans = [];
  for (let i = 0; i < beanCount; i++) {
    beans.push(makeBean());
  }

  gameRunning = true;
  timerId = setInterval(tick, 1000);
  requestAnimationFrame(gameLoop);
}

function endGame() {
  clearInterval(timerId);
  gameRunning = false;
  timeText.classList.remove("hurry");
  if (score > best) {
    best = score;
    localStorage.setItem("beanPopBest", best);
    bestText.textContent = best;
    messageText.textContent = `New best score: ${score}!`;
  } else {
    messageText.textContent = `Time's up! You scored ${score}.`;
  }
  startButton.disabled = false;
  startButton.textContent = "Play again";
}

// ---------- Stage 4: the animation loop moves every bean ----------
function gameLoop() {
  if (gameRunning) {
    for (const bean of beans) {
      bean.move();
    }
    requestAnimationFrame(gameLoop);
  }
}

// ---------- Stage 4: one listener on the field; which bean was clicked? ----------
function handleFieldClick(event) {
  if (gameRunning) {
    for (let i = 0; i < beans.length; i++) {
      if (beans[i].img === event.target) {
        beans[i].pop();
        score = score + beans[i].points;
        scoreText.textContent = score;
        beans[i] = makeBean();
      }
    }
  }
}

// ---------- Level Up 3: P pauses and resumes the game ----------
function handleKey(event) {
  if (event.key === "p" || event.key === "P") {
    if (gameRunning) {
      gameRunning = false;
      paused = true;
      clearInterval(timerId);
      messageText.textContent = "Paused. Press P to go on.";
    } else if (paused) {
      gameRunning = true;
      paused = false;
      timerId = setInterval(tick, 1000);
      requestAnimationFrame(gameLoop);
      messageText.textContent = "Go!";
    }
  }
}

// ---------- start: connect the events ----------
startButton.addEventListener("click", startGame);
field.addEventListener("click", handleFieldClick);
document.addEventListener("keydown", handleKey);   // Level Up 3

// Show the best score saved from earlier games
bestText.textContent = best;
