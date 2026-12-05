// =====================================
// MADERA NOBLE - MENÚ RESPONSIVE
// =====================================

document.addEventListener("DOMContentLoaded", function () {

    const menuToggle = document.getElementById("menuToggle");
    const navegacion = document.getElementById("navegacion");

    if (!menuToggle || !navegacion) return;

    // CERRAR MENÚ
    function cerrarMenu() {
        navegacion.classList.remove("activo");
        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.setAttribute("aria-label", "Abrir menú");
    }

    // ABRIR Y CERRAR MENÚ
    function alternarMenu() {
        const abierto = navegacion.classList.toggle("activo");

        menuToggle.setAttribute("aria-expanded", String(abierto));
        menuToggle.setAttribute(
            "aria-label",
            abierto ? "Cerrar menú" : "Abrir menú"
        );
    }

    // CLIC EN EL BOTÓN
    menuToggle.addEventListener("click", function (evento) {
        evento.stopPropagation();
        alternarMenu();
    });

    // CERRAR AL SELECCIONAR UNA OPCIÓN
    navegacion.querySelectorAll("a").forEach(function (enlace) {
        enlace.addEventListener("click", cerrarMenu);
    });

    // CERRAR AL HACER CLIC FUERA
    document.addEventListener("click", function (evento) {
        if (
            !navegacion.contains(evento.target) &&
            !menuToggle.contains(evento.target)
        ) {
            cerrarMenu();
        }
    });

    // CERRAR CON ESCAPE
    document.addEventListener("keydown", function (evento) {
        if (evento.key === "Escape") {
            cerrarMenu();
        }
    });

    cerrarMenu();

});
