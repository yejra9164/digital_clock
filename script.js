function updateClock() {
    let now = new Date();

    let hour = now.getHours();
    let minute = now.getMinutes();
    let second = now.getSeconds();
    let date = now.getDate();
    let month = now.getMonth() + 1;
    let year = now.getFullYear();

    // AM / PM
    let ampm = hour >= 12 ? "PM" : "AM";

    // Convert to 12-hour format
    hour = hour % 12;
    hour = hour ? hour : 12;

    // Formatting with 2 digits
    document.getElementById("hour").textContent = String(hour).padStart(2, '0');
    document.getElementById("minute").textContent = String(minute).padStart(2, '0');
    document.getElementById("second").textContent = String(second).padStart(2, '0');

    document.getElementById("ampm").textContent = ampm;

    document.getElementById("date").textContent = String(date).padStart(2, '0');
    document.getElementById("month").textContent = String(month).padStart(2, '0');
    document.getElementById("year").textContent = year;
}

// Update every second
setInterval(updateClock, 1000);
updateClock();
