const date = document.querySelector("#date");
const Hours = document.querySelector("#hours");
const Minutes = document.querySelector("#minutes");
const Seconds = document.querySelector("#seconds");
const Period = document.querySelector("#period");

function updateClock() {
    const now = new Date();
    const hours = now.getHours();
    const hours12 = hours % 12 || 12;

    Hours.textContent = String(hours12).padStart(2, "0");
    Minutes.textContent = String(now.getMinutes()).padStart(2, "0");
    Seconds.textContent = String(now.getSeconds()).padStart(2, "0");
    Period.textContent = hours >= 12 ? "PM" : "AM";

    date.textContent = now.toLocaleDateString("en-US", {
        weekday: "long", year: "numeric", month: "long", day: "numeric"
    });
}

updateClock();
setInterval(updateClock, 1000);