const openMenuicon = document.getElementById("open-menu");
const closeMenuicon = document.getElementById("close-menu");
const navLinks = document.getElementById("menu");

function openMenu() {
  navLinks.classList.add("open");
  openMenuicon.setAttribute("aria-expanded", "true");
}

function closeMenu() {
  navLinks.classList.remove("open");
  openMenuicon.setAttribute("aria-expanded", "false");
}

openMenuicon.addEventListener("click", openMenu);
closeMenuicon.addEventListener("click", closeMenu);