const grid = document.getElementById("grid");
const confirmBtn = document.getElementById("confirm-btn");
const progressBar = document.querySelector(".progress-bar");

/* ---------- IMAGE POOLS ---------- */

// Correct images
const usImages = Array.from({ length: 13 }, (_, i) =>
  `images/us/imageus${i + 1}.png`
);

// Incorrect images
const otherImages = Array.from({ length: 13 }, (_, i) =>
  `images/other/imageother${i + 1}.png`
);

/* ---------- UTIL ---------- */
function shuffle(array) {
  return [...array].sort(() => Math.random() - 0.5);
}

/* ---------- SELECT 12 IMAGES ---------- */

const cards = shuffle([
  ...shuffle(usImages).slice(0, 6).map(src => ({ src, correct: true })),
  ...shuffle(otherImages).slice(0, 6).map(src => ({ src, correct: false }))
]);

/* ---------- RENDER GRID ---------- */

cards.forEach(cardData => {
  const card = document.createElement("div");
  card.className = "card";
  card.dataset.correct = cardData.correct;

  card.innerHTML = `
    <div class="card-inner">
      <div class="card-face card-front">
        <img src="${cardData.src}" alt="memory image">
      </div>
      <div class="card-face card-back">
        <!-- SAME CHECKBOX AS STEP 2 -->
        <label class="heart-checkbox">
          <input type="checkbox">
          <span class="heart"></span>
        </label>
      </div>
    </div>
  `;

  grid.appendChild(card);
});

/* ---------- PROGRESS BAR FIX ---------- */

// Force starting state
progressBar.style.transition = "none";
progressBar.style.width = "100%";

// Trigger animation on next frame
requestAnimationFrame(() => {
  requestAnimationFrame(() => {
    progressBar.style.transition = "width 5s linear";
    progressBar.style.width = "0%";
  });
});

/* ---------- FLIP AFTER TIMER ---------- */

setTimeout(() => {
  document.querySelectorAll(".card").forEach(card => {
    card.classList.add("hidden");
  });
  confirmBtn.disabled = false;
}, 5000);

/* ---------- CONFIRM VALIDATION ---------- */

confirmBtn.addEventListener("click", () => {
  let passed = true;

  document.querySelectorAll(".card").forEach(card => {
    const checked = card.querySelector("input").checked;
    const correct = card.dataset.correct === "true";

    if (checked !== correct) {
      passed = false;
    }
  });

  window.location.href = passed ? "final.html" : "no.html";
});