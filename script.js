const menuBtn = document.getElementById("menuBtn");
const submenu = document.getElementById("submenu");

menuBtn.addEventListener("click", () => {
    const abierto = menuBtn.getAttribute("aria-expanded") === "true";

    menuBtn.setAttribute("aria-expanded", String(!abierto));
    submenu.hidden = abierto;
});

menuBtn.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
        submenu.hidden = true;
        menuBtn.setAttribute("aria-expanded", "false");
        menuBtn.focus();
    }
});

// SLIDER DE IMAGENES

const imagenes = [
    {
        src: "img/roma.jpg",
        alt: "Coliseo Romano en Roma",
        texto: "Roma, la ciudad eterna."
    },
    {
        src: "img/florencia.jpg",
        alt: "Arquitectura histórica de Florencia",
        texto: "Florencia, cuna del Renacimiento."
    },
    {
        src: "img/venecia.jpg",
        alt: "Canales y góndolas de Venecia",
        texto: "Venecia, la ciudad de los canales."
    }
];

let indice = 0;

const sliderImg = document.getElementById("sliderImg");
const sliderTexto = document.getElementById("sliderTexto");

function mostrarImagen() {
    sliderImg.src = imagenes[indice].src;
    sliderImg.alt = imagenes[indice].alt;
    sliderTexto.textContent = imagenes[indice].texto;
}

document.getElementById("siguiente").addEventListener("click", function () {
    indice = (indice + 1) % imagenes.length;
    mostrarImagen();
});

document.getElementById("anterior").addEventListener("click", function () {
    indice = (indice - 1 + imagenes.length) % imagenes.length;
    mostrarImagen();
});


// CAMBIO DE IDIOMA

const traducciones = {
    es: {
        titulo: "Italia: Arte y Cultura",
    },

    it: {
        titulo: "Italia: Arte e Cultura",
    },

    en: {
        titulo: "Italy: Art and Culture",
    }
};

const selectorIdioma = document.getElementById("idioma");

selectorIdioma.addEventListener("change", function () {

    const idiomaSeleccionado = selectorIdioma.value;

    document.querySelectorAll("[data-i18n]").forEach(elemento => {

        const clave = elemento.getAttribute("data-i18n");

        elemento.textContent =
            traducciones[idiomaSeleccionado][clave];
    });

});
