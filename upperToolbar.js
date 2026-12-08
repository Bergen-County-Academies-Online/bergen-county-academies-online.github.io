var periodTimesFormatted = [];

const PERIOD_TIMES = [
    [toSecondsInit(8, 0), toSecondsInit(8, 50)],
    [toSecondsInit(9, 2), toSecondsInit(9, 52)],
    [toSecondsInit(9, 56), toSecondsInit(10, 46)],
    [toSecondsInit(10, 50), toSecondsInit(11, 40)],
    [toSecondsInit(1, 44), toSecondsInit(12, 34)],
    [toSecondsInit(12, 38), toSecondsInit(13, 28)],
    [toSecondsInit(13, 32), toSecondsInit(14, 22)],
    [toSecondsInit(14, 26), toSecondsInit(15, 16)],
    [toSecondsInit(15, 20), toSecondsInit(16, 10)]
]

var firstTime = true;

function onOffPeriodDisplay() {
    document.getElementById("periodDisplay").classList.toggle("periodDisplayHidden");
}


document.getElementById("time").innerHTML = "";
let previousSecond = 0;

function toSeconds(hrs, mins, secs) {
    if (mins == null) {
        mins = 0;
    }
    if (secs == null) {
        secs = 0;
    }

    return hrs * Math.pow(60, 3) + mins * 60 + secs;
}

function toSecondsInit(hrs, mins, secs) {
    periodTimesFormatted.push(String(hrs + ":" + mins));
    return toSeconds(hrs, mins, secs);
}

function dateToSeconds(date) {
    return toSeconds(date.getHours(), date.getMinutes(), date.getSeconds());
}

function createCol(text, row) {
    let column = document.createElement("th");
    column.textContent = text;
    row.appendChild(column);
}


function createTable(row) {
    let rowEl = document.createElement("tr");
    if (row == 0) {
        createCol("Period 1", rowEl)
    }
    else if (row == 1) {
        createCol("IGS", rowEl)
    }
    else {
        createCol("Period " + row, rowEl);
    }
    createCol(periodTimesFormatted[row * 2], rowEl)
    
    document.getElementById("periodTable").appendChild(rowEl);
}


function updateTime() {
    let currentFullDate =  new Date();
    if (currentFullDate.getSeconds() > previousSecond) {
        document.getElementById("time").textContent = currentFullDate.toLocaleTimeString();

        var currentPeriod = 0;

        if ((dateToSeconds(currentFullDate) > PERIOD_TIMES[0][0]) || 
           (dateToSeconds(currentFullDate) < PERIOD_TIMES[PERIOD_TIMES.length - 1][1])) {
            for (let row = 0, doneSearch = false;
                row < PERIOD_TIMES.length && (firstTime || !doneSearch);
                row++) {
                var periodDisplayText = "Period " + row;
                if (firstTime) {
                    createTable(row);
                }
                console.log("DTM " + dateToSeconds(currentFullDate))
                console.log("Period1 " + PERIOD_TIMES[row][0])
                console.log("Period2 " + PERIOD_TIMES[row][1])
                document.getElementsByTagName("tr")[row].style.backgroundColor = "white";
                if (dateToSeconds(currentFullDate) >= PERIOD_TIMES[row][0] && 
                    dateToSeconds(currentFullDate) <= PERIOD_TIMES[row][1]) {
                        currentPeriod = row + 1;
                        document.getElementById("togglePeriodDisplay").textContent = periodDisplayText;
                        document.getElementsByTagName("tr")[row].style.backgroundColor = "lightgray";
                        console.log(periodDisplayText)
                        doneSearch = true;
                }
                if (doneSearch == false) {
                    document.getElementById("togglePeriodDisplay").textContent = "Walk, walk, run to next period!";
                }
            }
            firstTime = false;


            if (currentPeriod == 2) {
                document.getElementById("togglePeriodDisplay").textContent = "IGS";
            }
        }
        else {
            for(let i=0; firstTime == true && i < PERIOD_TIMES.length; i++) {
                createTable(i)
            }
            firstTime = false;
            document.getElementById("togglePeriodDisplay").textContent = "After-hours lock-in!";
            requestAnimationFrame(updateTime);
        }
        previousSecond = currentFullDate.getSeconds();
    }
    requestAnimationFrame(updateTime);
}

if (1 == 5 && (new Date().getDay() == 7 || new Date().getDay() == 0)) { 
    document.getElementById("time").textContent = "Enjoy your weekend!";
    document.getElementById("togglePeriodDisplay").style.display = "none";
}
else {
    requestAnimationFrame(updateTime);
}