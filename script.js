const counter = document.getElementById("Counter");
const alerter = document.getElementById("next-alert");

const btn1 = document.getElementById("remove-4");
const btn2 = document.getElementById("remove-2");
const btn3 = document.getElementById("remove-3");

const hour = new Date().getHours();

let count = Number(localStorage.getItem("count"));

// if (isNaN(count)) {
//     count = 50864;
// }

const today = new Date().toDateString();
const lastDate = localStorage.getItem("lastDate");

if (lastDate) {
    const oldDate = new Date(lastDate);
    const newDate = new Date(today);

    const daysPassed = Math.floor(
        (newDate - oldDate) / (1000 * 60 * 60 * 24)
    );

    if (daysPassed > 0) {
        count += daysPassed * 17;
    }
}

localStorage.setItem("count", count);
localStorage.setItem("lastDate", today);

function updateCounter() {
    counter.textContent = count;
    localStorage.setItem("count", count);
}

updateCounter();

btn1.addEventListener("click", () => {
    count -= 4;
    updateCounter();
});

btn2.addEventListener("click", () => {
    count -= 2;
    updateCounter();
});

btn3.addEventListener("click", () => {
    count -= 3;
    updateCounter();
});

if (hour >= 4 && hour < 6) {
    alerter.textContent = "🌅 Time for Fajr";
} else if (hour >= 12 && hour < 15) {
    alerter.textContent = "☀️ Time for Dhuhr";
} else if (hour >= 16 && hour < 18) {
    alerter.textContent = "🌤️ Time for Asr";
} else if (hour >= 19 && hour < 20) {
    alerter.textContent = "🌇 Time for Maghrib";
} else if (hour >= 20 && hour < 22) {
    alerter.textContent = "🌙 Time for Isha";
} else {
    alerter.textContent = "No prayer time currently";
}

// localStorage.setItem("count", 50864);


//backup 

const backupBtn = document.getElementById("backup-btn");

backupBtn.addEventListener("click", () => {

    const backup = {
        count: count,
        lastUpdated: new Date().toLocaleString()
    };

    const blob = new Blob(
        [JSON.stringify(backup, null, 4)],
        { type: "application/json" }
    );

    const url = URL.createObjectURL(blob);

    const a = document.createElement("a");
    a.href = url;
    a.download = "kza_backup.json";
    a.click();

    URL.revokeObjectURL(url);
});