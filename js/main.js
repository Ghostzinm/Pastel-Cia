/* =====================================================================
   PASTEL & CIA — main.js
   Interações gerais do site: navbar, menu mobile, scroll suave e
   revelação de elementos ao rolar a página.
   ===================================================================== */
(function () {
  "use strict";

  /* ---------- Navbar: sombra ao rolar ---------- */
  var navbar = document.getElementById("navbar");
  function atualizarNavbar() {
    if (!navbar) return;
    if (window.scrollY > 12) {
      navbar.classList.add("rolou");
    } else {
      navbar.classList.remove("rolou");
    }
  }
  window.addEventListener("scroll", atualizarNavbar, { passive: true });
  atualizarNavbar();

  /* ---------- Menu mobile ---------- */
  var menuToggle = document.getElementById("menuToggle");
  var navMenu = document.getElementById("navMenu");

  if (menuToggle && navMenu) {
    menuToggle.addEventListener("click", function () {
      var aberto = navMenu.classList.toggle("aberto");
      menuToggle.setAttribute("aria-expanded", aberto ? "true" : "false");
    });

    // fecha o menu mobile ao clicar em um link
    navMenu.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        navMenu.classList.remove("aberto");
        menuToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  /* ---------- Revelação suave ao rolar (fade + slide) ---------- */
  var elementosRevelar = document.querySelectorAll(
    ".revelar, .cartao-diferencial, .cartao-avaliacao"
  );

  if ("IntersectionObserver" in window) {
    var observador = new IntersectionObserver(
      function (entradas) {
        entradas.forEach(function (entrada) {
          if (entrada.isIntersecting) {
            entrada.target.classList.add("mostrar");
            observador.unobserve(entrada.target);
          }
        });
      },
      { threshold: 0.15, rootMargin: "0px 0px -40px 0px" }
    );

    elementosRevelar.forEach(function (elemento) {
      observador.observe(elemento);
    });
  } else {
    // navegadores sem suporte: apenas exibe tudo
    elementosRevelar.forEach(function (elemento) {
      elemento.classList.add("mostrar");
    });
  }

  /* ---------- Ano atual no rodapé ---------- */
  var anoAtual = document.getElementById("anoAtual");
  if (anoAtual) {
    anoAtual.textContent = new Date().getFullYear();
  }
})();
