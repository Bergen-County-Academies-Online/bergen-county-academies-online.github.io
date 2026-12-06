function createRow(columnText) {
    let row = document.createElement("tr");

    for (let i = 0; i < columnText.length; i++) {
        let column = document.createElement("th");
        column.textContent = columnText[i];
        row.appendChild(column);
    }

    document.getElementById("periodTable").appendChild(row);
}

function generateTable(columnTextLists) {
    for (let i = 0; i < columnTextLists.length; i++) {
        createRow(columnTextLists[i]);
    }
}

let periodTable = [
    ["Period 1", "8:00 - 8:50"],
    ["IGS", "8:54 - 8:58"],
    ["Period 2", "9:02 - 9:52"],
    ["Period 3", "9:56 - 10:46"],
    ["Period 4", "10:50 - 11:40"],
    ["Period 5", "1:44 - 12:34"],
    ["Period 6", "12:38 - 1:28"],
    ["Period 7", "1:32 - 2:22"],
    ["Period 8", "2:26 - 3:16"],
    ["Period 9", "3:20 - 4:10"],
];

console.log(periodTable.length)

generateTable(periodTable);