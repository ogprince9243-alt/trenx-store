const navButtons = document.querySelectorAll("[data-page]");
const pages = document.querySelectorAll(".page");
const title = document.getElementById("pageTitle");
function showPage(id) {
  pages.forEach(p => p.classList.toggle("active", p.id === id));
  navButtons.forEach(b => b.classList.toggle("active", b.dataset.page === id));
  const active = document.querySelector(`[data-page="${id}"]`);
  title.textContent = active ? active.innerText.trim().replace(/^[^\w₹]+/, "") : id;
  document.getElementById("sidebar").classList.remove("open");
  window.scrollTo({top:0,behavior:"smooth"});
}
navButtons.forEach(b => b.addEventListener("click", () => showPage(b.dataset.page)));
document.querySelectorAll("[data-go]").forEach(b => b.addEventListener("click", () => showPage(b.dataset.go)));
document.getElementById("menuBtn").addEventListener("click", () => document.getElementById("sidebar").classList.toggle("open"));
document.querySelectorAll("[data-demo-form]").forEach(form => form.addEventListener("submit", e => {
  e.preventDefault();
  const msg = form.querySelector(".form-msg");
  msg.textContent = "Preview only — database save will be enabled in the next build.";
}));
