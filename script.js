const clock = document.getElementById("clock-time");
const hoursMinutesDisplay = document.getElementById("hours-minutes");
const periodDisplay = document.getElementById("period");
const secondsDisplay = document.getElementById("seconds");
const secondsRing = document.getElementById("seconds-ring");
const dateDisplay = document.getElementById("date");
const greetingDisplay = document.getElementById("greeting");
const formatButtons = document.querySelectorAll("[data-format]");

let use24Hour = false;
let previousSecond = null;

const dateFormatter = new Intl.DateTimeFormat("en-IN", {
  weekday: "long",
  day: "numeric",
  month: "long",
  year: "numeric",
});

function twoDigits(value) {
  return String(value).padStart(2, "0");
}

function getTimeOfDay(hour) {
  if (hour < 5 || hour >= 21) {
    return { phase: "night", greeting: "Good night" };
  }

  if (hour < 12) {
    return { phase: "morning", greeting: "Good morning" };
  }

  if (hour < 17) {
    return { phase: "afternoon", greeting: "Good afternoon" };
  }

  return { phase: "evening", greeting: "Good evening" };
}

function updateClock() {
  const now = new Date();
  const hour = now.getHours();
  const minute = twoDigits(now.getMinutes());
  const second = now.getSeconds();
  const secondsText = twoDigits(second);
  const displayHour = use24Hour ? hour : hour % 12 || 12;

  hoursMinutesDisplay.textContent = `${twoDigits(displayHour)}:${minute}`;
  periodDisplay.textContent = hour < 12 ? "AM" : "PM";
  periodDisplay.hidden = use24Hour;
  clock.dateTime = `${twoDigits(hour)}:${minute}:${secondsText}`;
  dateDisplay.textContent = dateFormatter.format(now);

 
  if (second !== previousSecond) {
    secondsDisplay.textContent = secondsText;
    secondsRing.classList.toggle(
      "is-resetting",
      previousSecond === null || second < previousSecond
    );
    secondsRing.style.setProperty("--seconds-angle", `${second * 6}deg`);
    previousSecond = second;
  }

  const { phase, greeting } = getTimeOfDay(hour);
  document.body.dataset.phase = phase;
  greetingDisplay.textContent = greeting;
}

formatButtons.forEach((button) => {
  button.addEventListener("click", () => {
    use24Hour = button.dataset.format === "24";

    formatButtons.forEach((option) => {
      option.setAttribute("aria-pressed", String(option === button));
    });

    updateClock();
  });
});

updateClock();
setInterval(updateClock, 1000);