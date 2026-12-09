// ===== Progress bar for the sign-up form =====
// Each filled field adds 25% (4 fields = 100%); clearing a field removes 25%.

// Get the elements we need
const fields   = document.querySelectorAll("#signupForm input, #signupForm select");
const fill     = document.getElementById("progressFill");
const text     = document.getElementById("progressText");
const track    = document.getElementById("progressTrack");
const step     = 100 / fields.length;           // 25 for four fields

// Recount the filled fields and update the bar and text
function updateProgress() {
  let filled = 0;
  fields.forEach(function (field) {
    if (field.value.trim() !== "") {
      filled++;
    }
  });

  const percent = Math.round(filled * step);
  fill.style.width = percent + "%";
  track.setAttribute("aria-valuenow", percent);

  // At 100% show the final message, otherwise show the percentage
  if (percent === 100) {
    text.textContent = "Ready to submit!";
    fill.classList.add("done");
  } else {
    text.textContent = percent + "% complete";
    fill.classList.remove("done");
  }
}

// Listen for typing/choosing and for changes (covers the <select> and clearing)
fields.forEach(function (field) {
  field.addEventListener("input", updateProgress);
  field.addEventListener("change", updateProgress);
});

// Run once on load so the bar starts at 0%
updateProgress();
