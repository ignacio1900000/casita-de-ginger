/* ==========================================================================
   La Casita de Ginger — Funcionalidades JavaScript (Evaluación N°3)
   Autor: José Ignacio Acuña Martínez — Ingeniería en Informática, IPLACEX

   Funcionalidades:
     1. Contador regresivo hacia la próxima Navidad       (DOMContentLoaded + setInterval)
     2. Buscador, filtro de tamaño y orden de la carta    (input, change)
     3. Cotizador y validación del formulario de pedido   (change, input, submit, click)
        + botones "Pedir esta torta" y copiar al portapapeles (click)
     4. Botón "volver arriba" y efecto de nieve            (scroll, click)
   ========================================================================== */

"use strict";

/* ---------- Configuración (datos que el emprendimiento debe confirmar) ---------- */
// Número de WhatsApp con código de país y sin "+" (ej.: "56912345678").
// Mientras esté vacío, el resumen del pedido se copia y se envía por Instagram.
const NUMERO_WHATSAPP = "";
const URL_INSTAGRAM = "https://www.instagram.com/lacasitadeginger_/";
const DIAS_ANTICIPACION = 1;            // días mínimos entre hoy y la fecha de retiro
const DIRECCION = "Yungay 95, esquina Iquique, Chillán, Región de Ñuble, Chile";

/* ---------- Utilidades ---------- */

// Da formato de peso chileno: 30000 -> "$30.000"
function formatoPesos(valor) {
    return "$" + valor.toLocaleString("es-CL");
}

// Quita tildes y pasa a minúsculas para comparar textos ("Piña" == "pina")
function normalizar(texto) {
    return texto.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();
}

// Muestra un aviso flotante durante unos segundos
let temporizadorAviso;
function mostrarAviso(mensaje) {
    const aviso = document.getElementById("aviso");
    if (!aviso) return;
    aviso.textContent = mensaje;
    aviso.classList.add("visible");
    clearTimeout(temporizadorAviso);
    temporizadorAviso = setTimeout(() => aviso.classList.remove("visible"), 2500);
}

// Copia texto al portapapeles, con alternativa para navegadores antiguos
async function copiarTexto(texto) {
    try {
        await navigator.clipboard.writeText(texto);
        return true;
    } catch (error) {
        const area = document.createElement("textarea");
        area.value = texto;
        area.style.position = "fixed";
        area.style.opacity = "0";
        document.body.appendChild(area);
        area.select();
        const ok = document.execCommand("copy");
        area.remove();
        return ok;
    }
}

// Fecha en formato AAAA-MM-DD según la hora local (para el input type="date")
function fechaISO(fecha) {
    const m = String(fecha.getMonth() + 1).padStart(2, "0");
    const d = String(fecha.getDate()).padStart(2, "0");
    return `${fecha.getFullYear()}-${m}-${d}`;
}


/* ==========================================================================
   1. CONTADOR REGRESIVO HACIA NAVIDAD
   ========================================================================== */
function iniciarContadorNavidad() {
    const dias = document.getElementById("cDias");
    if (!dias) return;
    const horas = document.getElementById("cHoras");
    const minutos = document.getElementById("cMinutos");
    const segundos = document.getElementById("cSegundos");
    const nota = document.getElementById("contadorNota");

    function actualizar() {
        const ahora = new Date();
        const anio = ahora.getFullYear();

        // El 25 de diciembre se muestra un saludo en lugar del contador
        if (ahora.getMonth() === 11 && ahora.getDate() === 25) {
            [dias, horas, minutos, segundos].forEach(el => (el.textContent = "0"));
            nota.textContent = "¡Feliz Navidad! Hoy celebramos en grande en nuestra casita.";
            return;
        }

        let navidad = new Date(anio, 11, 25, 0, 0, 0);
        if (ahora > navidad) navidad = new Date(anio + 1, 11, 25, 0, 0, 0);

        const diferencia = navidad - ahora; // milisegundos
        dias.textContent = Math.floor(diferencia / 86400000);
        horas.textContent = String(Math.floor((diferencia / 3600000) % 24)).padStart(2, "0");
        minutos.textContent = String(Math.floor((diferencia / 60000) % 60)).padStart(2, "0");
        segundos.textContent = String(Math.floor((diferencia / 1000) % 60)).padStart(2, "0");
    }

    actualizar();
    setInterval(actualizar, 1000);
}


/* ==========================================================================
   2. BUSCADOR, FILTRO DE TAMAÑO Y ORDEN DE LA CARTA
   ========================================================================== */
function iniciarFiltroCarta() {
    const lista = document.getElementById("listaTortas");
    if (!lista) return;
    const buscador = document.getElementById("buscarTorta");
    const selectTamano = document.getElementById("tamanoCarta");
    const selectOrden = document.getElementById("ordenCarta");
    const resultado = document.getElementById("resultadoCarta");
    const sinResultados = document.getElementById("sinResultados");

    // Se guarda el orden original de la carta para poder volver a él
    const tortas = Array.from(lista.querySelectorAll(".torta-col"));
    tortas.forEach((col, i) => (col.dataset.orden = i));

    function aplicarFiltros() {
        const texto = normalizar(buscador.value.trim());
        const tamano = selectTamano.value; // "20" o "30"
        const orden = selectOrden.value;
        let visibles = 0;

        // a) Actualiza el precio mostrado según el tamaño elegido
        tortas.forEach(col => {
            const precio = Number(col.dataset["p" + tamano]);
            col.querySelector(".torta__precio").textContent = formatoPesos(precio);
        });

        // b) Muestra solo las tortas cuyo nombre o ingredientes coinciden
        tortas.forEach(col => {
            const contenido = normalizar(col.textContent);
            const coincide = texto === "" || contenido.includes(texto);
            col.classList.toggle("d-none", !coincide);
            if (coincide) visibles++;
        });

        // c) Ordena las tarjetas
        const ordenadas = [...tortas].sort((a, b) => {
            const pa = Number(a.dataset["p" + tamano]);
            const pb = Number(b.dataset["p" + tamano]);
            if (orden === "precio-asc") return pa - pb;
            if (orden === "precio-desc") return pb - pa;
            if (orden === "nombre") return a.dataset.nombre.localeCompare(b.dataset.nombre, "es");
            return a.dataset.orden - b.dataset.orden;
        });
        ordenadas.forEach(col => lista.appendChild(col)); // appendChild mueve el nodo existente

        // d) Mensajes de resultado
        resultado.textContent = `Mostrando ${visibles} de ${tortas.length} tortas · precios para ${tamano} personas`;
        sinResultados.classList.toggle("d-none", visibles > 0);
    }

    buscador.addEventListener("input", aplicarFiltros);     // evento al escribir
    selectTamano.addEventListener("change", () => {          // evento al cambiar el tamaño
        aplicarFiltros();
        // El tamaño de la carta se sincroniza con el formulario de pedido
        const radio = document.getElementById("tam" + selectTamano.value);
        if (radio) {
            radio.checked = true;
            radio.dispatchEvent(new Event("change", { bubbles: true }));
        }
    });
    selectOrden.addEventListener("change", aplicarFiltros);  // evento al cambiar el orden

    aplicarFiltros();
}


/* ==========================================================================
   3. COTIZADOR Y VALIDACIÓN DEL FORMULARIO DE PEDIDO
   ========================================================================== */
function iniciarFormularioPedido() {
    const form = document.getElementById("formPedido");
    if (!form) return;

    const campos = {
        nombre: document.getElementById("nombre"),
        telefono: document.getElementById("telefono"),
        torta: document.getElementById("tortaPedido"),
        cantidad: document.getElementById("cantidad"),
        fecha: document.getElementById("fechaRetiro"),
        comentario: document.getElementById("comentario"),
    };
    const total = document.getElementById("totalPedido");
    const cajaTotal = total.closest(".total");
    const contadorCaracteres = document.getElementById("contadorCaracteres");
    const resumen = document.getElementById("resumenPedido");
    const resumenTexto = document.getElementById("resumenTexto");
    const linkWhatsapp = document.getElementById("linkWhatsapp");
    const notaEnvio = document.getElementById("notaEnvio");

    // a) Las opciones del <select> se generan a partir de la carta (una sola fuente de datos)
    const tortas = Array.from(document.querySelectorAll("#listaTortas .torta-col")).map(col => ({
        nombre: col.dataset.nombre,
        p20: Number(col.dataset.p20),
        p30: Number(col.dataset.p30),
    }));
    tortas.forEach(t => {
        const opcion = document.createElement("option");
        opcion.value = t.nombre;
        opcion.textContent = `${t.nombre} (${formatoPesos(t.p20)} / ${formatoPesos(t.p30)})`;
        campos.torta.appendChild(opcion);
    });

    // b) La fecha mínima de retiro se calcula a partir de hoy
    const minima = new Date();
    minima.setDate(minima.getDate() + DIAS_ANTICIPACION);
    campos.fecha.min = fechaISO(minima);

    const tamanoElegido = () => form.querySelector('input[name="tamano"]:checked').value;

    // c) Cálculo del total
    function calcularTotal() {
        const torta = tortas.find(t => t.nombre === campos.torta.value);
        const cantidad = Math.min(Math.max(parseInt(campos.cantidad.value, 10) || 0, 0), 5);
        const valor = torta ? torta["p" + tamanoElegido()] * cantidad : 0;
        total.textContent = formatoPesos(valor);
        cajaTotal.classList.remove("actualizado");
        void cajaTotal.offsetWidth; // reinicia la animación CSS
        cajaTotal.classList.add("actualizado");
        return valor;
    }

    // d) Reglas de validación de cada campo
    const validaciones = {
        nombre: () => campos.nombre.value.trim().length >= 3,
        telefono: () => {
            const digitos = campos.telefono.value.replace(/\D/g, "");
            return /^(56)?9\d{8}$/.test(digitos); // celular chileno: 9 XXXX XXXX
        },
        torta: () => campos.torta.value !== "",
        cantidad: () => {
            const n = Number(campos.cantidad.value);
            return Number.isInteger(n) && n >= 1 && n <= 5;
        },
        fecha: () => campos.fecha.value !== "" && campos.fecha.value >= campos.fecha.min,
    };

    function validarCampo(nombre) {
        const valido = validaciones[nombre]();
        campos[nombre].classList.toggle("is-invalid", !valido);
        campos[nombre].classList.toggle("is-valid", valido);
        return valido;
    }

    // e) Eventos del formulario
    form.addEventListener("change", evento => {           // cambia torta, tamaño, cantidad o fecha
        calcularTotal();
        const id = Object.keys(campos).find(k => campos[k] === evento.target);
        if (id && validaciones[id] && evento.target.classList.contains("is-invalid")) validarCampo(id);
    });

    campos.cantidad.addEventListener("input", calcularTotal);

    campos.comentario.addEventListener("input", () => {  // contador de caracteres en vivo
        contadorCaracteres.textContent = campos.comentario.value.length;
    });

    // Al salir de un campo se valida, para dar retroalimentación inmediata
    Object.keys(validaciones).forEach(k => campos[k].addEventListener("blur", () => validarCampo(k)));

    // Si un campo ya tiene error, se revalida MIENTRAS se escribe (evento input).
    // Corrección tras las pruebas: antes el mensaje de error desaparecía recién en el
    // "blur"; al ocultarse, el formulario se movía hacia arriba y el clic del usuario
    // sobre el siguiente control (por ejemplo, el botón "30 pers.") no llegaba a su destino.
    Object.keys(validaciones).forEach(k => campos[k].addEventListener("input", () => {
        if (campos[k].classList.contains("is-invalid")) validarCampo(k);
    }));

    form.addEventListener("submit", evento => {
        evento.preventDefault(); // evita recargar la página

        const resultados = Object.keys(validaciones).map(validarCampo);
        if (resultados.includes(false)) {
            const primerError = form.querySelector(".is-invalid");
            primerError.focus();
            mostrarAviso("Revisa los campos marcados en rojo");
            return;
        }

        const valor = calcularTotal();
        const [a, m, d] = campos.fecha.value.split("-");
        const lineas = [
            "¡Hola, Casita de Ginger! Quiero hacer un pedido:",
            "",
            `• Torta: ${campos.torta.value}`,
            `• Tamaño: ${tamanoElegido()} personas`,
            `• Cantidad: ${campos.cantidad.value}`,
            `• Fecha de retiro: ${d}-${m}-${a}`,
            `• Total estimado: ${formatoPesos(valor)}`,
        ];
        if (campos.comentario.value.trim()) lineas.push(`• Comentario: ${campos.comentario.value.trim()}`);
        lineas.push("", `Nombre: ${campos.nombre.value.trim()}`, `Teléfono: ${campos.telefono.value.trim()}`);
        const mensaje = lineas.join("\n");

        resumenTexto.textContent = mensaje;
        if (NUMERO_WHATSAPP) {
            linkWhatsapp.href = `https://wa.me/${NUMERO_WHATSAPP}?text=${encodeURIComponent(mensaje)}`;
        } else {
            // Sin número configurado: se ofrece Instagram para no publicar un enlace roto
            linkWhatsapp.href = URL_INSTAGRAM;
            linkWhatsapp.innerHTML = '<i class="bi bi-instagram"></i> Enviar por Instagram';
            linkWhatsapp.classList.replace("btn-whatsapp", "btn-instagram");
            notaEnvio.classList.remove("d-none");
        }
        form.classList.add("d-none");
        resumen.classList.remove("d-none");
        resumen.focus();
        resumen.scrollIntoView({ behavior: "smooth", block: "center" });
    });

    document.getElementById("btnCopiarResumen").addEventListener("click", async () => {
        const ok = await copiarTexto(resumenTexto.textContent);
        mostrarAviso(ok ? "Resumen copiado al portapapeles" : "No se pudo copiar el resumen");
    });

    document.getElementById("btnNuevoPedido").addEventListener("click", () => {
        form.reset();
        form.querySelectorAll(".is-valid, .is-invalid").forEach(el => el.classList.remove("is-valid", "is-invalid"));
        contadorCaracteres.textContent = "0";
        calcularTotal();
        resumen.classList.add("d-none");
        form.classList.remove("d-none");
        campos.nombre.focus();
    });

    // f) Botones "Pedir esta torta" de la carta: eligen la torta en el formulario
    document.getElementById("listaTortas").addEventListener("click", evento => {
        const boton = evento.target.closest(".btn-pedir");
        if (!boton) return; // delegación de eventos: un solo escuchador para las 11 tortas
        const col = boton.closest(".torta-col");
        campos.torta.value = col.dataset.nombre;
        const tamanoCarta = document.getElementById("tamanoCarta").value;
        document.getElementById("tam" + tamanoCarta).checked = true;
        validarCampo("torta");
        calcularTotal();

        document.querySelectorAll(".torta.resaltada").forEach(t => t.classList.remove("resaltada"));
        col.querySelector(".torta").classList.add("resaltada");
        mostrarAviso(`${col.dataset.nombre} agregada a tu pedido`);
        document.getElementById("pedido").scrollIntoView({ behavior: "smooth" });
    });

    // g) Copiar la dirección del local
    const btnDireccion = document.getElementById("btnCopiarDireccion");
    if (btnDireccion) {
        btnDireccion.addEventListener("click", async () => {
            const ok = await copiarTexto(DIRECCION);
            mostrarAviso(ok ? "Dirección copiada" : "No se pudo copiar la dirección");
        });
    }

    calcularTotal();
}


/* ==========================================================================
   4. BOTÓN "VOLVER ARRIBA" Y EFECTO DE NIEVE
   ========================================================================== */
function iniciarBotonArriba() {
    const boton = document.getElementById("btnArriba");
    if (!boton) return;
    const revisar = () => boton.classList.toggle("visible", window.scrollY > 500);
    window.addEventListener("scroll", revisar, { passive: true });
    boton.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
    revisar();
}

function iniciarNieve() {
    const boton = document.getElementById("btnNieve");
    if (!boton) return;
    let capa = null;

    function crearNieve() {
        capa = document.createElement("div");
        capa.className = "capa-nieve";
        capa.setAttribute("aria-hidden", "true");
        const cantidad = window.innerWidth < 600 ? 25 : 50;
        for (let i = 0; i < cantidad; i++) {
            const copo = document.createElement("span");
            copo.className = "copo";
            copo.textContent = "❄";
            copo.style.left = Math.random() * 100 + "vw";
            copo.style.fontSize = 0.6 + Math.random() * 1.2 + "rem";
            copo.style.opacity = 0.5 + Math.random() * 0.5;
            copo.style.animationDuration = 6 + Math.random() * 8 + "s";
            copo.style.animationDelay = -Math.random() * 10 + "s";
            copo.style.setProperty("--deriva", Math.round(Math.random() * 80 - 40) + "px");
            capa.appendChild(copo);
        }
        document.body.appendChild(capa);
    }

    boton.addEventListener("click", () => {
        const activa = boton.getAttribute("aria-pressed") === "true";
        if (activa) {
            capa.remove();
            capa = null;
        } else {
            crearNieve();
        }
        boton.setAttribute("aria-pressed", String(!activa));
        boton.title = activa ? "Activar nieve" : "Desactivar nieve";
        mostrarAviso(activa ? "Nieve desactivada" : "¡Está nevando en la casita! ❄");
    });
}


/* ==========================================================================
   INICIO: se ejecuta cuando el HTML terminó de cargar
   ========================================================================== */
document.addEventListener("DOMContentLoaded", () => {
    iniciarContadorNavidad();
    iniciarFiltroCarta();
    iniciarFormularioPedido();
    iniciarBotonArriba();
    iniciarNieve();
});
