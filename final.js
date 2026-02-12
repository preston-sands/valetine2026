const button = document.getElementById("celebrate-btn");
const heartsContainer = document.getElementById("hearts-container");

// 🔐 Track completions
const KEY = "valentine_completed";
let count = parseInt(localStorage.getItem(KEY)) || 0;
count++;
localStorage.setItem(KEY, count);

// 💖 Heart variations
const HEARTS = ["❤️", "💖", "💕", "💘", "💗", "💓", "💞", "🩷", "💌", "❣️"];

button.addEventListener("click", () => {
  for (let i = 0; i < 50; i++) {
    spawnHeart();
  }
});

function spawnHeart() {
  const heart = document.createElement("div");
  heart.className = "heart";
  heart.textContent = HEARTS[Math.floor(Math.random() * HEARTS.length)];

  const left = Math.random() * 100;
  const size = 18 + Math.random() * 22;
  const duration = 3 + Math.random() * 2;
  const drift = (Math.random() - 0.5) * 60;

  heart.style.left = `${left}vw`;
  heart.style.fontSize = `${size}px`;
  heart.style.animationDuration = `${duration}s`;
  heart.style.transform = `translateX(${drift}px)`;

  heartsContainer.appendChild(heart);

  setTimeout(() => {
    heart.remove();
  }, duration * 1000);
}