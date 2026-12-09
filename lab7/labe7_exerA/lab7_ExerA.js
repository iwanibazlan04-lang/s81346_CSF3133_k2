/* ---------- Slideshow ---------- */
let slideIndex = 0;
function showSlides() {
    // Fix 3: correct class name "slide"
    let slides = document.getElementsByClassName("slide");
    for (let i = 0; i < slides.length; i++) {
        slides[i].style.display = "none";
    }
    slideIndex++;
    if (slideIndex > slides.length) { slideIndex = 1; }
    // Fix 4: arrays start at 0, so use slideIndex - 1
    slides[slideIndex - 1].style.display = "block";
    // Fix 5: pass the function, do not call it
    setTimeout(showSlides, 3000);
}
showSlides();

/* ---------- Volunteer progress bar ---------- */
let progress = 0;
const joinBtn = document.getElementById("join");
const resetBtn = document.getElementById("reset");
const bar = document.getElementById("bar");
const percentText = document.getElementById("percent");
const message = document.getElementById("message");

// Update bar width, percentage text, message and button state
function updateProgress() {
    bar.style.width = progress + "%";            // Fix 8: add the % unit
    percentText.textContent = progress + "%";    // Part 2: percentage text
    if (progress >= 100) {
        message.textContent = "Registration full!";
        joinBtn.disabled = true;                 // Part 2: disable Join at 100%
    } else {
        message.textContent = "";
        joinBtn.disabled = false;
    }
}

// Fix 6: id is "join" (lowercase)
joinBtn.addEventListener("click", function () {
    if (progress < 100) {                        // Fix 7: stop at 100
        progress += 10;
        updateProgress();
    }
});

// Part 2: Reset button
resetBtn.addEventListener("click", function () {
    progress = 0;
    updateProgress();
});

/* ---------- FAQ (each item opens/closes independently) ---------- */
// Part 2: querySelectorAll so every question works
const buttons = document.querySelectorAll(".collapsible");   // Fix 9: dot added
buttons.forEach(function (btn) {
    btn.addEventListener("click", function () {
        // The answer panel directly after this button
        const panel = btn.nextElementSibling;
        if (panel.style.display === "block") {   // Fix 10: === not =
            panel.style.display = "none";
        } else {
            panel.style.display = "block";
        }
    });
});
