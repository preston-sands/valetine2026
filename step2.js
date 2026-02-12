const rows = document.querySelectorAll(".song-row");
let currentAudio = null;
let currentButton = null;

// ---------- AUDIO PLAY / PAUSE ----------
rows.forEach(row => {
  const btn = row.querySelector(".play-btn");
  const audio = row.querySelector("audio");

  btn.addEventListener("click", () => {
    // If clicking the same button while playing → pause
    if (audio === currentAudio && !audio.paused) {
      audio.pause();
      btn.textContent = "▶";
      return;
    }

    // Stop any currently playing audio
    if (currentAudio && currentAudio !== audio) {
      currentAudio.pause();
      currentAudio.currentTime = 0;
      if (currentButton) currentButton.textContent = "▶";
    }

    // Play selected audio
    currentAudio = audio;
    currentButton = btn;

    audio.currentTime = 0;
    audio.play();
    btn.textContent = "⏸";

    // Auto-stop after 10 seconds
    setTimeout(() => {
      audio.pause();
      audio.currentTime = 0;
      btn.textContent = "▶";
      currentAudio = null;
      currentButton = null;
    }, 10000);
  });
});

// ---------- CONFIRM VALIDATION ----------
document.getElementById("confirm-btn").addEventListener("click", () => {
  let valid = true;

  rows.forEach(row => {
    const checked = row.querySelector("input").checked;
    const correct = row.dataset.correct === "true";

    if (checked !== correct) valid = false;
  });

  window.location.href = valid ? "step3.html" : "no.html";
});