// ==================================================
//  Grand Opening Countdown (Level Up 4)
//  Trailhead Coffee Roasters
// ==================================================

// ---------- find the elements ----------
const daysText = document.getElementById("days");
const hoursText = document.getElementById("hours");
const minutesText = document.getElementById("minutes");
const secondsText = document.getElementById("seconds");
const messageText = document.getElementById("message");

// ---------- the date we count down to ----------
const openingDay = new Date("2027-01-15T08:00:00");
let countdownId = null;

// ---------- show the time that is left ----------
function updateCountdown() {
  const msLeft = openingDay - new Date();

  if (msLeft <= 0) {
    clearInterval(countdownId);
    daysText.textContent = 0;
    hoursText.textContent = 0;
    minutesText.textContent = 0;
    secondsText.textContent = 0;
    messageText.textContent = "We are open! Come in for a free coffee.";
  } else {
    const days = Math.floor(msLeft / (1000 * 60 * 60 * 24));
    const hours = Math.floor(msLeft / (1000 * 60 * 60)) % 24;
    const minutes = Math.floor(msLeft / (1000 * 60)) % 60;
    const seconds = Math.floor(msLeft / 1000) % 60;
    daysText.textContent = days;
    hoursText.textContent = hours;
    minutesText.textContent = minutes;
    secondsText.textContent = seconds;
  }
}

// ---------- start: show it now, then once every second ----------
updateCountdown();
countdownId = setInterval(updateCountdown, 1000);
