// Trailhead Dice Board: one possible solution (Level Up challenge 4)

const die1 = document.getElementById("die1");
const die2 = document.getElementById("die2");
const rollButton = document.getElementById("rollButton");
const totalText = document.getElementById("total");
const resultText = document.getElementById("result");
const todayText = document.getElementById("today");

// A random whole number from 1 to 6
function rollDie() {
  return Math.floor(Math.random() * 6) + 1;
}

function rollDice() {
  const a = rollDie();
  const b = rollDie();
  const total = a + b;

  die1.src = `images/dice${a}.png`;
  die1.alt = `Die showing ${a}`;
  die2.src = `images/dice${b}.png`;
  die2.alt = `Die showing ${b}`;
  totalText.textContent = `Total: ${total}`;

  resultText.classList.remove("won", "lost");
  if (total >= 8) {
    resultText.textContent = "You win a cookie!";
    resultText.classList.add("won");
  } else {
    resultText.textContent = "Not this time. Roll again!";
    resultText.classList.add("lost");
  }
}

function updateToday() {
  const now = new Date();
  const date = now.toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric", year: "numeric" });
  const time = now.toLocaleTimeString("en-US");
  todayText.textContent = `${date} | ${time}`;
}

rollButton.addEventListener("click", rollDice);
updateToday();
setInterval(updateToday, 1000);
