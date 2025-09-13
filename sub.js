// Seleccionamos todos los LI que tienen submenú
const itemsWithSubmenu = document.querySelectorAll("nav ul li");

itemsWithSubmenu.forEach(item => {
  const submenu = item.querySelector(".submenu");

  if (submenu) { // Solo si tiene submenú
    item.addEventListener("click", (e) => {
      e.stopPropagation(); // Evita cerrar todo al hacer click dentro

      // Cerrar otros submenús antes de abrir este
      document.querySelectorAll(".submenu").forEach(sm => {
        if (sm !== submenu) sm.style.display = "none";
      });

      // Alternar visibilidad
      submenu.style.display = submenu.style.display === "block" ? "none" : "block";
    });
  }
});

// Cerrar submenús si se hace click fuera
document.addEventListener("click", () => {
  document.querySelectorAll(".submenu").forEach(sm => sm.style.display = "none");
});
