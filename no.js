// Push a fake history state so back button does nothing
history.pushState(null, "", location.href);

window.addEventListener("popstate", () => {
  history.pushState(null, "", location.href);
});

// Disable backspace navigation
window.addEventListener("keydown", (e) => {
  if (e.key === "Backspace") {
    e.preventDefault();
  }
});