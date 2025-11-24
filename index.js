let hours = 1;     // الساعات
let minutes = 30;  // الدقائق
let seconds = 20;  // الثواني

function updateDisplay() {
    document.getElementById("hours").textContent = hours.toString().padStart(2, "0");
    document.getElementById("minutes").textContent = minutes.toString().padStart(2, "0");
    document.getElementById("seconds").textContent = seconds.toString().padStart(2, "0");
}

updateDisplay();

let timer = setInterval(function() {
    if (hours === 0 && minutes === 0 && seconds === 0) {
        clearInterval(timer);
        alert("Time is up!");
        return;
    }

    if (seconds === 0) {
        seconds = 59;

        if (minutes === 0) {
            minutes = 59;
            hours--;
        } else {
            minutes--;
        }

    } else {
        seconds--;
    }

    updateDisplay();
}, 1000);






























