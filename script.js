// =================================
// MENSAJES PARA TU PAREJA
// =================================

const mensajes = [

    // DÍA 1
    `Mi amor ❤️

    Hoy comienza este pequeño calendario
    que preparé especialmente para ti.

    Quiero que durante estos 24 regalos
    recuerdes lo importante que eres para mí.

    Espero que cada sorpresa te saque
    una sonrisa.

    Te amo muchísimo mi amor lindo. ❤️`,

    // DÍA 2
    `¿Sabes algo? 💕

    Desde que llegaste a mi vida,
    muchas cosas se sienten diferentes.

    Los días bonitos son todavía más bonitos
    cuando puedo compartirlos contigo.`,

    // DÍA 3
    `Hoy quiero recordarte algo:

    Eres una persona increíble.

    Nunca olvides lo mucho que vales
    y lo especial que eres para mí y lo mucho que te amo. ❤️`,

    // DÍA 4
    `Si pudiera pedir un deseo...

    Pediría tener muchos más momentos
    a tu lado.

    Porque contigo hasta las cosas
    más pequeñas son especiales. 💗`,

    // DÍA 5
    `Una cosa que me encanta de ti...

    Es esa manera tan tuya
    de hacerme sonreír.

    Gracias por existir. ❤️`,

    // DÍA 6
    `Hoy te regalo un abrazo virtual. 🫂

    De esos que duran mucho tiempo.

    De esos que hacen sentir
    que todo estará bien.`,

    // DÍA 7
    `Llevamos siete sorpresas. ❤️

    Y todavía me quedan muchísimas
    cosas bonitas que quiero decirte.

    Gracias por formar parte de mi vida.`,

    // DÍA 8
    `Si nuestra historia fuera un libro...

    Guardaría cada página con muchísimo cariño.

    Porque todos nuestros recuerdos
    tienen un lugar especial en mi corazón. 💌`,

    // DÍA 9
    `Hoy quiero darte las gracias.

    Por los momentos bonitos.

    Por las risas.

    Por los recuerdos.

    Y simplemente por ser tú. ❤️`,

    // DÍA 10
    `Diez días de sorpresas. 🎁

    Y todavía no encuentro suficientes
    palabras para explicar
    lo mucho que significas para mí.`,

    // DÍA 11
    `Ojalá pudiera detener el tiempo...

    En esos momentos en los que
    estamos felices.

    Para guardarlos para siempre
    en mi corazón. 💕`,

    // DÍA 12
    `Hoy quiero recordarte que...

    No necesitas ser perfecto.

    Me gusta la persona que eres.

    Con tus ocurrencias,
    tus sueños y tu forma de ser. ❤️`,

    // DÍA 13
    `Si pudiera regalarte una estrella...

    Elegiría la más brillante.

    Aunque ninguna brillaría tanto
    como los momentos bonitos
    que compartimos. ✨`,

    // DÍA 14
    `Mi persona especial. 💗

    Espero que hoy tengas
    muchísimas razones para sonreír.

    Y si el día se pone difícil,
    recuerda que te quiero.`,

    // DÍA 15
    `Hoy te regalo una promesa.

    Seguir valorando cada momento bonito
    que compartamos.

    Porque nuestra historia
    merece recuerdos preciosos. ❤️`,

    // DÍA 16
    `A veces pienso en lo bonito
    que fue conocerte.

    Entre tantas personas
    y tantos caminos...

    Qué alegría que nuestros
    caminos se encontraran. 💕`,

    // DÍA 17
    `Hoy quiero decirte algo sencillo:

    Me haces feliz.

    Y espero que yo también
    pueda hacerte feliz
    de muchas maneras. ❤️`,

    // DÍA 18
    `Si pudiera guardar algo en una cajita...

    Guardaría nuestras risas.

    Nuestros abrazos.

    Nuestros momentos especiales.

    Y cada recuerdo contigo. 🎁`,

    // DÍA 19
    `No importa cuántos días pasen.

    Siempre habrá algo bonito
    que quiera compartir contigo.

    Eres alguien muy especial
    en mi vida. ❤️`,

    // DÍA 20
    `Ya casi llegamos a Navidad. 🎄

    Y quiero que sepas
    que uno de mis regalos favoritos
    es poder compartir mi cariño contigo.`,

    // DÍA 21
    `Hoy solo quiero decirte...

    Gracias por cada sonrisa.

    Gracias por cada conversación.

    Gracias por cada instante
    que se convierte en recuerdo. 💕`,

    // DÍA 22
    `Faltan muy poquitos regalos. 🎁

    Pero mi cariño por ti
    no termina cuando termine
    este calendario.

    Eso quiero que lo recuerdes siempre. ❤️`,

    // DÍA 23
    `Mañana es Navidad. 🎄

    Y antes de llegar al último regalo,
    quiero darte las gracias.

    Gracias por formar parte
    de mi historia.

    Te quiero muchísimo. 💗`,

    // DÍA 24
    `¡FELIZ NAVIDAD, MI AMOR! 🎄❤️

    Llegamos al último regalo.

    Durante estos 24 días
    intenté demostrarte con palabras
    una pequeña parte de lo mucho
    que significas para mí.

    Ojalá este calendario
    te haya hecho sonreír.

    Quiero seguir creando recuerdos,
    compartiendo momentos
    y escribiendo capítulos bonitos
    de nuestra historia.

    Gracias por ser alguien
    tan especial en mi vida.

    Este calendario termina aquí...

    Pero mi cariño por ti continúa.

    Te quiero muchísimo. ❤️`

];

// =====================================
// ELEMENTOS DEL CALENDARIO
// =====================================

const calendario = document.getElementById("calendario");

const modal = document.getElementById("modal");

const titulo = document.getElementById("titulo");

const mensaje = document.getElementById("mensaje");

const cerrar = document.getElementById("cerrar");

const efectos = document.getElementById("efectos");

const contenedorImagen =
    document.getElementById("contenedor-imagen");

const imagenRegalo =
    document.getElementById("imagen-regalo");

const contenedorMusica =
    document.getElementById("contenedor-musica");

const audioRegalo =
    document.getElementById("audio-regalo");

const avisoMedia =
    document.getElementById("aviso-media");


// =====================================
// FOTOGRAFÍAS ESPECIALES
// =====================================

const fotos = {

    3: "imagenes/imagenuno.jpg",

    9: "imagenes/imagendos.jpg",

    16: "imagenes/imagentres.jpg",

    19: "imagenes/foto3.jpg"

};


// =====================================
// CANCIONES ESPECIALES
// =====================================

const canciones = {

    4: "musica/cancion1.mp3",

    13: "musica/cancion2.mp3"

};


// =====================================
// GUARDAR PROGRESO
// =====================================

const claveProgreso = "advientoParejaProgreso";

const progresoGuardado = Number(
    localStorage.getItem(claveProgreso)
);

let progreso = Number.isInteger(progresoGuardado)
    ? Math.max(0, Math.min(24, progresoGuardado))
    : 0;


// =====================================
// CREAR LOS 24 REGALOS
// =====================================

function crearCalendario() {

    calendario.innerHTML = "";

    for (let i = 1; i <= 24; i++) {

        const dia = document.createElement("button");

        dia.type = "button";

        dia.classList.add("dia");

        let icono = "";

        if (i <= progreso) {

            dia.classList.add("abierto");

            icono = "❤️";

        } else if (i === progreso + 1) {

            dia.classList.add("disponible");

            icono = "🎁";

        } else {

            dia.classList.add("bloqueado");

            icono = "🔒";

            dia.disabled = true;

        }

        dia.innerHTML = `
            <span class="icono">${icono}</span>
            <span>${i}</span>
        `;

        dia.setAttribute(
            "aria-label",
            `Regalo ${i}`
        );

        dia.addEventListener("click", () => {

            abrirRegalo(i);

        });

        calendario.appendChild(dia);

    }

}


// =====================================
// SONIDO MÁGICO AL ABRIR
// =====================================

// Generamos una pequeña melodía sin
// necesitar un archivo de sonido.

let contextoAudio = null;

function sonidoMagico() {

    const AudioContextDisponible =
        window.AudioContext || window.webkitAudioContext;

    if (!AudioContextDisponible) {
        return;
    }

    try {

        if (!contextoAudio) {
            contextoAudio = new AudioContextDisponible();
        }

        if (contextoAudio.state === "suspended") {
            contextoAudio.resume();
        }

        const notas = [523.25, 659.25, 783.99];

        notas.forEach((frecuencia, indice) => {

            const oscilador =
                contextoAudio.createOscillator();

            const volumen =
                contextoAudio.createGain();

            oscilador.type = "sine";

            oscilador.frequency.value = frecuencia;

            const inicio =
                contextoAudio.currentTime + indice * 0.13;

            volumen.gain.setValueAtTime(
                0.0001,
                inicio
            );

            volumen.gain.exponentialRampToValueAtTime(
                0.08,
                inicio + 0.03
            );

            volumen.gain.exponentialRampToValueAtTime(
                0.0001,
                inicio + 0.35
            );

            oscilador.connect(volumen);

            volumen.connect(contextoAudio.destination);

            oscilador.start(inicio);

            oscilador.stop(inicio + 0.36);

        });

    } catch (error) {

        console.warn(
            "No se pudo reproducir el sonido.",
            error
        );

    }

}


// =====================================
// CORAZONES FLOTANTES
// =====================================

const movimientoReducido = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
);

function lanzarCorazones() {

    if (movimientoReducido.matches) {
        return;
    }

    const simbolos = ["❤️", "💕", "💖", "✨", "💗"];

    for (let i = 0; i < 18; i++) {

        const corazon = document.createElement("span");

        corazon.classList.add("corazon-flotante");

        corazon.textContent =
            simbolos[Math.floor(Math.random() * simbolos.length)];

        corazon.style.left =
            Math.random() * 100 + "%";

        corazon.style.animationDelay =
            Math.random() * 0.8 + "s";

        efectos.appendChild(corazon);

        setTimeout(() => {

            corazon.remove();

        }, 4000);

    }

}


// =====================================
// MOSTRAR FOTOGRAFÍAS
// =====================================

function mostrarFoto(numero) {

    contenedorImagen.style.display = "none";

    imagenRegalo.removeAttribute("src");

    if (fotos[numero]) {

        imagenRegalo.src = fotos[numero];

        imagenRegalo.onload = () => {

            contenedorImagen.style.display = "block";

        };

        imagenRegalo.onerror = () => {

            avisoMedia.textContent =
                "No se encontró la fotografía de este regalo.";

        };

    }

}


// =====================================
// MOSTRAR MÚSICA
// =====================================

function mostrarMusica(numero) {

    audioRegalo.pause();

    audioRegalo.removeAttribute("src");

    audioRegalo.load();

    contenedorMusica.style.display = "none";

    if (canciones[numero]) {

        audioRegalo.src = canciones[numero];

        contenedorMusica.style.display = "block";

        audioRegalo.load();

    }

}

audioRegalo.addEventListener("error", () => {

    avisoMedia.textContent =
        "No se pudo cargar la canción. Revisa el archivo MP3.";

});


// =====================================
// ABRIR REGALO
// =====================================

function abrirRegalo(numero) {

    // Bloquear regalos fuera de orden

    if (numero < 1 || numero > progreso + 1) {
        return;
    }

    const esNuevo = numero === progreso + 1;

    // Guardar progreso

    if (esNuevo) {

        progreso = numero;

        localStorage.setItem(
            claveProgreso,
            String(progreso)
        );

    }

    // Preparar contenido

    titulo.textContent =
        `Regalo ${numero} ❤️`;

    mensaje.textContent =
        mensajes[numero - 1];

    avisoMedia.textContent = "";

    mostrarFoto(numero);

    mostrarMusica(numero);

    // Mostrar carta

    modal.style.display = "flex";

    // Reiniciar animación

    const contenido =
        modal.querySelector(".modal-contenido");

    contenido.style.animation = "none";

    void contenido.offsetWidth;

    contenido.style.animation = "";

    // Efectos especiales

    if (esNuevo) {

        sonidoMagico();

        lanzarCorazones();

    }

    crearCalendario();

}


// =====================================
// CERRAR CARTA
// =====================================

function cerrarModal() {

    modal.style.display = "none";

    audioRegalo.pause();

    efectos.replaceChildren();

}


// Cerrar con botón

cerrar.addEventListener("click", cerrarModal);


// Cerrar pulsando fuera

modal.addEventListener("click", (evento) => {

    if (evento.target === modal) {

        cerrarModal();

    }

});


// Cerrar con Escape

document.addEventListener("keydown", (evento) => {

    if (evento.key === "Escape") {

        cerrarModal();

    }

});


// =====================================
// INICIAR CALENDARIO
// =====================================

crearCalendario();