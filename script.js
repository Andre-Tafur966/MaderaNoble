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


// =====================================
// MADERA NOBLE - OPINIONES (SUPABASE)
// =====================================

document.addEventListener("DOMContentLoaded", function () {

    // Si la librería de Supabase no cargó, no hacemos nada
    if (typeof supabase === "undefined") {
        console.error("No se cargó la librería de Supabase.");
        return;
    }

    // PEGA AQUÍ TUS DATOS (Configuración > Claves de API)
    const SUPABASE_URL = "https://sftgmlzulmpwqelmwivf.supabase.co";
    const SUPABASE_KEY = "sb_publishable_KK-535oInxZZbbVRRl92kg_I_QXKlpv";

    const clienteDB = supabase.createClient(SUPABASE_URL, SUPABASE_KEY);

    const contenedor = document.querySelector(".contenedor-testimonios");
    const formulario = document.getElementById("formularioOpiniones");

    // MOSTRAR OPINIONES
    async function cargarOpiniones() {
        if (!contenedor) return;

        const { data, error } = await clienteDB
            .from("opiniones")
            .select("nombre, comentario, calificacion, created_at")
            .eq("aprobado", true)
            .order("created_at", { ascending: false });

        if (error) {
            console.error("Error al cargar opiniones:", error);
            return;
        }

        // Si aún no hay opiniones aprobadas, se queda el mensaje "Aún no hay opiniones"
        if (!data || data.length === 0) return;

        contenedor.innerHTML = "";

        data.forEach(function (opinion) {
            const nombre = opinion.nombre || "Cliente";
            const nota = Math.min(Math.max(opinion.calificacion || 5, 1), 5);

            const tarjeta = document.createElement("article");
            tarjeta.className = "tarjeta-testimonio";

            const estrellas = document.createElement("div");
            estrellas.className = "estrellas";
            estrellas.textContent = "★".repeat(nota) + "☆".repeat(5 - nota);

            const comentario = document.createElement("p");
            comentario.className = "comentario";
            comentario.textContent = "\"" + (opinion.comentario || "") + "\"";

            const cliente = document.createElement("div");
            cliente.className = "cliente";

            const inicial = document.createElement("div");
            inicial.className = "inicial-cliente";
            inicial.textContent = nombre.charAt(0).toUpperCase();

            const info = document.createElement("div");
            const titulo = document.createElement("h3");
            titulo.textContent = nombre;
            info.appendChild(titulo);

            cliente.append(inicial, info);
            tarjeta.append(estrellas, comentario, cliente);
            contenedor.appendChild(tarjeta);
        });
    }

    // ENVIAR OPINIÓN
    if (formulario) {
        formulario.addEventListener("submit", async function (evento) {
            evento.preventDefault();

            const boton = formulario.querySelector("button[type='submit']");
            const seleccionada = formulario.querySelector(
                "input[name='calificacion']:checked"
            );

            if (!seleccionada) return;

            boton.disabled = true;

            const { error } = await clienteDB.from("opiniones").insert({
                nombre: document.getElementById("nombreOpinion").value.trim(),
                comentario: document.getElementById("comentarioOpinion").value.trim(),
                calificacion: Number(seleccionada.value)
            });

            boton.disabled = false;

            if (error) {
                console.error("Error al enviar opinión:", error);
                alert("No se pudo enviar tu opinión. Intenta de nuevo.");
                return;
            }

            formulario.reset();
            alert("¡Gracias por tu opinión! La publicaremos en cuanto la revisemos.");
        });
    }

    cargarOpiniones();

});


// =====================================
// MADERA NOBLE - FORMULARIOS A WHATSAPP
// =====================================

document.addEventListener("DOMContentLoaded", function () {

    const NUMERO_WHATSAPP = "51929386785"; // Cambia esto por tu número de WhatsApp con código de país

    // Lee un campo y le quita espacios al inicio y al final
    function leer(id) {
        const campo = document.getElementById(id);
        return campo ? campo.value.trim() : "";
    }

    // Abre WhatsApp con el mensaje ya escrito
    function enviarAWhatsApp(mensaje) {
        const url = "https://wa.me/" + NUMERO_WHATSAPP +
            "?text=" + encodeURIComponent(mensaje);

        const ventana = window.open(url, "_blank");

        if (ventana) {
            ventana.opener = null;
        } else {
            // Si el navegador bloquea la ventana nueva, abrimos en la misma
            window.location.href = url;
        }
    }

    // COTIZADOR PERSONALIZADO
    const formularioCotizador = document.getElementById("formularioCotizador");

    if (formularioCotizador) {
        formularioCotizador.addEventListener("submit", function (evento) {
            evento.preventDefault();

            const mensaje =
                "*Nueva cotización - Madera Noble*\n\n" +
                "Nombre: " + leer("nombreCliente") + "\n" +
                "Mueble: " + leer("tipoMueble") + "\n" +
                "Medidas (ancho x alto x profundidad): " +
                leer("ancho") + " x " + leer("alto") + " x " +
                leer("profundidad") + " cm\n" +
                "Acabado: " + leer("material") + "\n\n" +
                "Detalles del proyecto:\n" + leer("detalles");

            enviarAWhatsApp(mensaje);
            formularioCotizador.reset();
        });
    }

    // FORMULARIO DE CONTACTO
    const formularioContacto = document.getElementById("formulario");

    if (formularioContacto) {
        formularioContacto.addEventListener("submit", function (evento) {
            evento.preventDefault();

            const mensaje =
                "*Nuevo mensaje - Madera Noble*\n\n" +
                "Nombre: " + leer("nombre") + "\n" +
                "Correo: " + leer("correo") + "\n\n" +
                "Mensaje:\n" + leer("mensaje");

            enviarAWhatsApp(mensaje);
            formularioContacto.reset();
        });
    }

});



// =====================================
// MADERA NOBLE - ANIMACIONES AL HACER SCROLL
// =====================================

document.addEventListener("DOMContentLoaded", function () {

    // Si la persona prefiere menos movimiento, o el navegador es muy
    // antiguo, no animamos nada y todo se ve normal
    const prefiereMenosMovimiento =
        window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefiereMenosMovimiento || !("IntersectionObserver" in window)) {
        return;
    }

    // Qué elementos aparecen al llegar a ellos
    const SELECTOR = [
        ".titulo-seccion",
        ".titulo-contacto",
        ".tarjeta",
        ".imagen-galeria",
        ".producto",
        ".nosotros-imagen",
        ".nosotros-contenido",
        ".filosofia-card",
        ".tarjeta-testimonio",
        ".formulario-cotizador",
        ".info-contacto",
        ".formulario-contacto",
        ".formulario-opiniones"
    ].join(", ");

    // Al terminar la animación quitamos las clases, para que el
    // efecto al pasar el mouse funcione normal
    function terminar(elemento) {
        elemento.classList.remove("animar-entrada", "visible");
        elemento.style.removeProperty("--retraso");
    }

    const observador = new IntersectionObserver(function (entradas) {
        entradas.forEach(function (entrada) {
            if (!entrada.isIntersecting) return;

            const elemento = entrada.target;
            observador.unobserve(elemento);
            elemento.classList.add("visible");

            const retraso =
                parseInt(elemento.style.getPropertyValue("--retraso"), 10) || 0;

            setTimeout(function () {
                terminar(elemento);
            }, 700 + retraso);
        });
    }, {
        threshold: 0.12,
        rootMargin: "0px 0px -6% 0px"
    });

    // Prepara los elementos: los esconde y los escalona (80 ms entre
    // hermanos, en grupos de 3)
    function preparar(elementos) {
        elementos.forEach(function (elemento) {
            if (elemento.dataset.animado) return;
            elemento.dataset.animado = "si";

            const hermanos = Array.from(elemento.parentElement.children)
                .filter(function (hermano) {
                    return hermano.matches(SELECTOR);
                });

            const posicion = hermanos.indexOf(elemento) % 3;

            elemento.style.setProperty("--retraso", posicion * 80 + "ms");
            elemento.classList.add("animar-entrada");
            observador.observe(elemento);
        });
    }

    preparar(document.querySelectorAll(SELECTOR));

    // Las opiniones llegan después desde Supabase: también las animamos
    const contenedorOpiniones = document.querySelector(".contenedor-testimonios");

    if (contenedorOpiniones) {
        new MutationObserver(function () {
            preparar(contenedorOpiniones.querySelectorAll(".tarjeta-testimonio"));
        }).observe(contenedorOpiniones, { childList: true });
    }

});