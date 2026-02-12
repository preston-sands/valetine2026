// Allow only one selection per question
document.querySelectorAll(".question-card").forEach(card => {
  const options = card.querySelectorAll(".option");

  options.forEach(option => {
    option.addEventListener("click", () => {
      options.forEach(o => o.classList.remove("selected"));
      option.classList.add("selected");
    });
  });
});

// Confirm button logic
document.getElementById("confirm-btn").addEventListener("click", () => {
  let allCorrect = true;

  document.querySelectorAll(".question-card").forEach(card => {
    const correct = card.dataset.correct;
    const selected = card.querySelector(".option.selected");

    if (!selected || selected.dataset.choice !== correct) {
      allCorrect = false;
    }
  });

  if (allCorrect) {
    window.location.href = "step2.html";
  } else {
    window.location.href = "no.html";
  }
});