// Alterna a exibição do menu de navegação no formato mobile
const menuToggle = document.getElementById("menuToggle");
const nav = document.getElementById("nav");

if (menuToggle && nav) {
  menuToggle.addEventListener("click", function () {
    const aberto = nav.classList.toggle("aberto");
    menuToggle.setAttribute("aria-expanded", aberto);
  });
}
