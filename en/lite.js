(() => {
  "use strict";
  // Лёгкий скрипт для английской версии: меню и год в подвале.
  const btn = document.getElementById("menu-btn");
  const set = (open) => { document.body.classList.toggle("menu-open", open); btn.setAttribute("aria-expanded", String(open)); };
  btn.addEventListener("click", () => set(!document.body.classList.contains("menu-open")));
  document.querySelectorAll("#nav a").forEach((a) => a.addEventListener("click", () => set(false)));
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") set(false); });
  const y = document.getElementById("year"); if (y) y.textContent = new Date().getFullYear();
})();
