// ===== Scroll-up Button =====
const scrollBtn = document.createElement("button");
scrollBtn.textContent = "⬆";
scrollBtn.classList.add("scroll-up");
document.body.appendChild(scrollBtn);

scrollBtn.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

window.addEventListener("scroll", () => {
  scrollBtn.style.display = window.scrollY > 200 ? "block" : "none";
});
