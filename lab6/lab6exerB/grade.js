// ===== Error list =====
// Error 1 (grade.html, Line 9):  onsubmit="checkMark()" -> "return checkMark()"
// Error 2 (grade.html, Line 17): showtable() -> showTable()
// Error 3 (grade.html, Line 19): grades.js -> grade.js
// Error 4 (grade.js, Line 5):    name = "" (assignment) -> name === "" (comparison)
// Error 5 (grade.js, Line 14):   mark < 0 && mark > 100 (never true) -> mark < 0 || mark > 100
// Error 6 (grade.js, Line 28):   getElementByID -> getElementById
// Error 7 (grade.js, Line 30):   style.colour -> style.color
// Error 8 (grade.js, Line 31):   return true -> return false (true lets the form submit and reload, wiping the result)
// Error 9 (grade.js, Line 38):   let i = 1 -> let i = 0 (the "A" row was skipped)
// Error 10 (grade.js, Line 42):  innerHtml -> innerHTML

function checkMark() {
    let name = document.forms["gradeForm"]["name"].value;
    let mark = document.forms["gradeForm"]["mark"].value;

    if (name === "") {                       // fixed (Error 4)
        alert("Name must be filled out.");
        return false;
    }
    // Extension (Task 5): empty mark check, must come before isNaN
    // because isNaN("") is false (an empty string converts to 0)
    if (mark.trim() === "") {
        alert("Mark field cannot be empty.");
        return false;
    }
    if (isNaN(mark)) {
        alert("Please enter a valid numeric value.");
        return false;
    }
    mark = parseInt(mark);
    if (mark < 0 || mark > 100) {            // fixed (Error 5)
        alert("Mark must be between 0 and 100.");
        return false;
    }
    let grade;
    // Extension (Task 6): colour chosen according to the grade
    let colour;
    if (mark >= 80) {
        grade = "A";
        colour = "green";
    } else if (mark >= 65) {
        grade = "B";
        colour = "green";
    } else if (mark >= 50) {
        grade = "C";
        colour = "orange";
    } else {
        grade = "F";
        colour = "red";
    }
    document.getElementById("result").innerHTML =
        name + " got grade " + grade;        // fixed (Error 6)
    document.getElementById("result").style.color = colour;  // fixed (Error 7)

    // Extension (Task 8): show the date and time of the check using Date()
    document.getElementById("checkedOn").innerHTML = "Checked on: " + new Date();

    return false;                            // fixed (Error 8): stay on the page
}

// Extension (Task 7): put a random whole number from 0 to 100 into the mark field
function randomMark() {
    document.getElementById("mark").value = Math.floor(Math.random() * 101);
}

function showTable() {
    let grades = ["A", "B", "C", "F"];
    let ranges = ["80-100", "65-79", "50-64", "0-49"];
    let tableHTML = "<table><tr><th>Grade</th><th>Mark range</th></tr>"; // header row added for styling
    for (let i = 0; i < grades.length; i++) {   // fixed (Error 9)
        tableHTML += "<tr><td>" + grades[i] + "</td><td>" + ranges[i] + "</td></tr>";
    }
    tableHTML += "</table>";
    document.getElementById("tableContainer").innerHTML = tableHTML;  // fixed (Error 10)
}
