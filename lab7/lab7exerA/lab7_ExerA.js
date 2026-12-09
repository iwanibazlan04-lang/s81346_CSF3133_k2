/* ---------- Slideshow (fixes errors 3, 4 and 5) ---------- */
let slideIndex = 0;

function showSlides() {
    const slides = document.getElementsByClassName("slide"); // was "slides"

    // Hide every slide
    for (let i = 0; i < slides.length; i++) {
        slides[i].style.display = "none";
    }

    slideIndex++;
    if (slideIndex > slides.length) {
        slideIndex = 1;
    }

    slides[slideIndex - 1].style.display = "block"; // was slides[slideIndex]
    setTimeout(showSlides, 3000);                   // was showSlides() (called immediately)
}
showSlides();

/* ---------- Registration progress (fixes errors 6, 7 and 8) ---------- */
let progress = 0;

const joinBtn = document.getElementById("join");   // was "Join"
const resetBtn = document.getElementById("reset");
const bar = document.getElementById("bar");
const percentText = document.getElementById("percent");
const message = document.getElementById("message");

// Part 2: update bar width, percentage text and full-registration state
function updateProgress() {
    bar.style.width = progress + "%";              // was progress (no unit)
    percentText.textContent = progress + "%";

    if (progress >= 100) {
        message.textContent = "Registration full!";
        joinBtn.disabled = true;
    } else {
        message.textContent = "";
        joinBtn.disabled = false;
    }
}

joinBtn.addEventListener("click", function () {
    if (progress < 100) {                          // was <= 100
        progress += 10;
        updateProgress();
    }
});

// Part 2: Reset button returns everything to the start
resetBtn.addEventListener("click", function () {
    progress = 0;
    updateProgress();
});

/* ---------- FAQ (fixes errors 9 and 10, Part 2: independent items) ---------- */
// querySelectorAll finds every FAQ button, so each one works on its own
const buttons = document.querySelectorAll(".collapsible");

buttons.forEach(function (btn) {
    btn.addEventListener("click", function () {
        const panel = btn.nextElementSibling;      // the answer right after this button
        if (panel.style.display === "block") {     // was = (assignment)
            panel.style.display = "none";
        } else {
            panel.style.display = "block";
        }
    });
});
