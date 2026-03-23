let h = document.getElementById("hours");
let m = document.getElementById("mins");
let s = document.getElementById("seconds");

let hours = 0, mins = 0, seconds = 0;
let timer;

// Update UI
function updateDisplay() {
    h.textContent = String(hours).padStart(2,'0');
    m.textContent = String(mins).padStart(2,'0');
    s.textContent = String(seconds).padStart(2,'0');
}

// ----------- PLUS BUTTONS -----------

function addHour() {
    hours++;
    updateDisplay();
}

function addMin() {
    mins++;
    if (mins == 60) {
        mins = 0;
        hours++;
    }
    updateDisplay();
}

function addSec() {
    seconds++;
    if (seconds == 60) {
        seconds = 0;
        mins++;
    }
    if (mins == 60) {
        mins = 0;
        hours++;
    }
    updateDisplay();
}

// ----------- SUBTRACT BUTTONS -----------

function subHour() {
    if (hours > 0) hours--;
    updateDisplay();
}

function subMin() {
    if (mins > 0) {
        mins--;
    } else if (hours > 0) {
        hours--;
        mins = 59;
    }
    updateDisplay();
}

function subSec() {
    if (hours === 0 && mins === 0 && seconds === 0) return;

    if (seconds > 0) {
        seconds--;
    } else if (mins > 0) {
        mins--;
        seconds = 59;
    } else if (hours > 0) {
        hours--;
        mins = 59;
        seconds = 59;
    }

    updateDisplay();
}

// ----------- COUNTDOWN -----------

function countdown() {
    if (seconds > 0) {
        seconds--;
    } else if (mins > 0) {
        mins--;
        seconds = 59;
    } else if (hours > 0) {
        hours--;
        mins = 59;
        seconds = 59;
    } else {
        clearInterval(timer);
    }
    updateDisplay();
}

// ----------- CONTROLS -----------

function start() {
    if (!timer) {
        timer = setInterval(countdown, 1000);
    }
}

function stop() {
    clearInterval(timer);
    timer = null;
}

function reset() {
    stop();
    hours = mins = seconds = 0;
    updateDisplay();
}

// Init
updateDisplay();