const menu = document.querySelector(".menu");
document.addEventListener("click", (event) => {
  if (!event.target.closest("summary")) menu.open = false;
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && menu.open) {
    menu.open = false;
    menu.querySelector("summary").focus();
  }
});
const items = [...document.querySelectorAll("main section")];
function updateNav() {
  const active =
    items.filter((item) => item.getBoundingClientRect().top <= 110).pop() ||
    items[0];
  document
    .querySelectorAll("nav a")
    .forEach((a) => a.classList.toggle("active", a.hash === "#" + active.id));
}
window.addEventListener("scroll", updateNav, { passive: true });
updateNav();
for (const img of document.querySelectorAll("[data-card]")) {
  function fallback() {
    img.parentElement.querySelector("source").srcset =
      "assets/" + img.dataset.card + "-mobile.svg";
    img.src = "assets/" + img.dataset.card + ".svg";
    document.querySelector("#note").textContent =
      "Showing a saved snapshot. See GitHub for the latest activity.";
  }
  img.addEventListener("error", fallback, { once: true });
  if (img.complete && !img.naturalWidth) fallback();
}
