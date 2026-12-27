// Menu "Seguir para" e abas do curso.
document.querySelectorAll("[data-seguir]").forEach(function (menu) {
  menu.hidden = false;
  menu.addEventListener("change", function () {
    if (menu.value) location.href = menu.value;
  });
});

// Em telas estreitas, deixa visível a aba da seção atual.
(function () {
  const abas = document.querySelector(".abas");
  const ativa = abas && abas.querySelector("[aria-current], .ativa");
  if (ativa) abas.scrollLeft = ativa.offsetLeft - 20;
})();
