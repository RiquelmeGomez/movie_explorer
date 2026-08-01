// =========================================
// MODAL DE DETALLE DE PELÍCULA
// =========================================

import {
    modal, cerrarModal, modalPoster, modalTitulo,
    modalFecha, modalIdioma, modalCalificacion,
    modalPopularidad, modalDescripcion
} from "./dom.js";

import { obtenerTextos } from "../i18n/textos.js";


export function abrirModal(pelicula, idiomaUI){

    const t = obtenerTextos(idiomaUI);

    modalPoster.src = pelicula.poster_path
        ? "https://image.tmdb.org/t/p/w500" + pelicula.poster_path
        : "https://via.placeholder.com/500x750?text=No+image";

    modalTitulo.textContent = pelicula.title;

    modalFecha.innerHTML =
        `<strong>${t.estreno}</strong> ${pelicula.release_date || t.sinFecha}`;

    modalIdioma.innerHTML =
        `<strong>${t.idioma}</strong> ${pelicula.original_language.toUpperCase()}`;

    modalCalificacion.innerHTML =
        `<strong>${t.calificacion}</strong> ${pelicula.vote_average}`;

    modalPopularidad.innerHTML =
        `<strong>${t.popularidad}</strong> ${Math.round(pelicula.popularity)}`;

    modalDescripcion.textContent =
        pelicula.overview || t.sinDescripcion;

    modal.style.display = "flex";

}


export function inicializarCierreModal(){

    cerrarModal.addEventListener("click", () => {

        modal.style.display = "none";

    });

    window.addEventListener("click", (event) => {

        if(event.target === modal){

            modal.style.display = "none";

        }

    });

    document.addEventListener("keydown", (event) => {

        if(event.key === "Escape"){

            modal.style.display = "none";

        }

    });

}
