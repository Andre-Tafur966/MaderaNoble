// =====================================
// MADERA NOBLE - MENÚ RESPONSIVE
// =====================================

document.addEventListener("DOMContentLoaded", function () {

    const menuToggle = document.getElementById("menuToggle");
    const navegacion = document.getElementById("navegacion");

    if (!menuToggle || !navegacion) {
        console.error("No se encontró el botón o la navegación.");
        return;
    }

    // Cerrar el menú
    function cerrarMenu() {
        navegacion.classList.remove("activo");
        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.setAttribute("aria-label", "Abrir menú");
    }

    // Abrir y cerrar el menú
    function alternarMenu() {
        const abierto = navegacion.classList.toggle("activo");

        menuToggle.setAttribute("aria-expanded", String(abierto));
        menuToggle.setAttribute(
            "aria-label",
            abierto ? "Cerrar menú" : "Abrir menú"
        );
    }

    menuToggle.addEventListener("click", alternarMenu);

    // Cerrar al seleccionar una opción
    navegacion.querySelectorAll("a").forEach(function (enlace) {
        enlace.addEventListener("click", cerrarMenu);
    });

    // Cerrar al hacer clic fuera
    document.addEventListener("click", function (evento) {
        if (
            !navegacion.contains(evento.target) &&
            !menuToggle.contains(evento.target)
        ) {
            cerrarMenu();
        }
    });

    // Cerrar con Escape
    document.addEventListener("keydown", function (evento) {
        if (evento.key === "Escape") {
            cerrarMenu();
        }
    });

    cerrarMenu();


});
document.addEventListener("DOMContentLoaded", function () {

    const menuToggle = document.getElementById("menuToggle");
    const navegacion = document.getElementById("navegacion");

    menuToggle.addEventListener("click", function () {
        navegacion.classList.toggle("activo");
    });

    const enlaces = navegacion.querySelectorAll("a");

    enlaces.forEach(function (enlace) {
        enlace.addEventListener("click", function () {
            navegacion.classList.remove("activo");
        });
    });

})