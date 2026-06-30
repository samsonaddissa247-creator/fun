const days = [
    "SUNDAY",
    "MONDAY",
    "TUESDAY",
    "WEDNESDAY",
    "THURSDAY",
    "FRIDAY",
    "SATURDAY"
];

const months = [
    "JANUARY",
    "FEBRUARY",
    "MARCH",
    "APRIL",
    "MAY",
    "JUNE",
    "JULY",
    "AUGUST",
    "SEPTEMBER",
    "OCTOBER",
    "NOVEMBER",
    "DECEMBER"
];

function updateClock() {

    const now = new Date();

    const seconds = now.getSeconds();
    const minutes = now.getMinutes();
    const hours = now.getHours();

    const secondDeg = seconds * 6;
    const minuteDeg = minutes * 6 + seconds * 0.1;
    const hourDeg = (hours % 12) * 30 + minutes * 0.5;

    document.getElementById("seconds").style.transform =
        `rotate(${secondDeg}deg)`;

    document.getElementById("minutes").style.transform =
        `rotate(${minuteDeg}deg)`;

    document.getElementById("hours").style.transform =
        `rotate(${hourDeg}deg)`;

    let greeting = "";

    if (hours < 12) {
        greeting = "GOOD MORNING";
    } else if (hours < 18) {
        greeting = "GOOD AFTERNOON";
    } else {
        greeting = "GOOD EVENING";
    }

    document.querySelector(".center-preview").textContent = greeting;

    document.querySelector(".day-name-preview").textContent =
        days[now.getDay()];

    document.querySelector(".month-preview").textContent =
        months[now.getMonth()];

    document.querySelector(".date-preview").textContent =
        now.getDate();

    document.querySelector(".year-preview").textContent =
        now.getFullYear();
}

updateClock();

setInterval(updateClock, 1000);