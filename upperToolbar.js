
var periodTimesFormatted = [];

const PERIOD_TIMES = [
    [toSecondsInit(8, 0), toSecondsInit(8, 50)],
    [toSecondsInit(9, 2), toSecondsInit(9, 52)],
    [toSecondsInit(9, 56), toSecondsInit(10, 46)],
    [toSecondsInit(10, 50), toSecondsInit(11, 40)],
    [toSecondsInit(11, 44), toSecondsInit(12, 34)],
    [toSecondsInit(12, 38), toSecondsInit(13, 28)],
    [toSecondsInit(13, 32), toSecondsInit(14, 22)],
    [toSecondsInit(14, 26), toSecondsInit(15, 16)],
    [toSecondsInit(15, 20), toSecondsInit(16, 10)]
];

var firstTime = true;

function onOffPeriodDisplay() {
    document.getElementById("periodDisplay")
        .classList.toggle("periodDisplayHidden");
}

document.getElementById("time").innerHTML = "";

function toSeconds(hrs, mins, secs) {
    if (mins == null) mins = 0;
    if (secs == null) secs = 0;

    return hrs * 3600 + mins * 60 + secs;
}

function toSecondsInit(hrs, mins, secs) {
    periodTimesFormatted.push(
        String(hrs + ":" + String(mins).padStart(2, "0"))
    );
    return toSeconds(hrs, mins, secs);
}

function dateToSeconds(date) {
    return toSeconds(
        date.getHours(),
        date.getMinutes(),
        date.getSeconds()
    );
}

function createCol(text, row) {
    let column = document.createElement("th");
    column.textContent = text;
    row.appendChild(column);
}

function createTable(row) {
    let rowEl = document.createElement("tr");

    if (row == 1) {
        createCol("IGS", rowEl);
    } else {
        createCol("Period " + (row + 1), rowEl);
    }

    createCol(
        periodTimesFormatted[row * 2] + " - " +
        periodTimesFormatted[row * 2 + 1],
        rowEl
    );

    document.getElementById("periodTable").appendChild(rowEl);
}

function updateTime() {
    let currentFullDate = new Date();
    let currentTime = dateToSeconds(currentFullDate);

    document.getElementById("time").textContent =
        currentFullDate.toLocaleTimeString();

    let currentPeriod = 0;

    if (
        currentTime >= PERIOD_TIMES[0][0] &&
        currentTime <= PERIOD_TIMES[PERIOD_TIMES.length - 1][1]
    ) {
        for (let row = 0; row < PERIOD_TIMES.length; row++) {

            if (firstTime) {
                createTable(row);
            }

            let rows = document.getElementsByTagName("tr");

            rows[row].style.backgroundColor = "white";

            if (
                currentTime >= PERIOD_TIMES[row][0] &&
                currentTime <= PERIOD_TIMES[row][1]
            ) {
                currentPeriod = row + 1;

                document.getElementById("togglePeriodDisplay")
                    .textContent = "Period " + (row + 1);

                rows[row].style.backgroundColor = "lightgray";
            }
        }

        firstTime = false;

        if (currentPeriod == 2) {
            document.getElementById("togglePeriodDisplay")
                .textContent = "IGS";
        } else if (currentPeriod == 0) {
            document.getElementById("togglePeriodDisplay")
                .textContent = "Walk, walk, run to next period!";
        }

    } else {
        if (firstTime) {
            for (let i = 0; i < PERIOD_TIMES.length; i++) {
                createTable(i);
            }
        }

        firstTime = false;

        if (currentTime < PERIOD_TIMES[0][0]) {
            document.getElementById("togglePeriodDisplay")
                .textContent = "Before school lock-in!";
        } else {
            document.getElementById("togglePeriodDisplay")
                .textContent = "After-hours lock-in!";
        }
    }

    setTimeout(updateTime, 1000);
}

if (
    new Date().getDay() == 0 ||
    new Date().getDay() == 6
) {
    document.getElementById("time").textContent =
        "Enjoy your weekend!";

    document.getElementById("togglePeriodDisplay").style.display =
        "none";
} else {
    updateTime();
}
