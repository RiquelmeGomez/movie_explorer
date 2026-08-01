// =========================================
// MODAL DE DETALLE DE PELÍCULA
// =========================================

import {
    modal, cerrarModal, modalPoster, modalTitulo,
    modalFecha, modalIdioma, modalCalificacion,
    modalPopularidad, modalDescripcion
} from "./dom.js";

import { obtenerTextos } from "../i18n/texts.i18n.js";

import { IdiomaUI } from "../state/appState.js";

import { Movie } from "../entities/movie.entities.js";


export function abrirModal(pelicula: Movie, idiomaUI: IdiomaUI): void {

    const t = obtenerTextos(idiomaUI);

    modalPoster.src = pelicula.posterUrl;

    modalTitulo.textContent = pelicula.titulo;

    modalFecha.innerHTML =
        `<strong>${t.estreno}</strong> ${pelicula.fechaEstreno || t.sinFecha}`;

    modalIdioma.innerHTML =
        `<strong>${t.idioma}</strong> ${pelicula.idiomaOriginal}`;

    modalCalificacion.innerHTML =
        `<strong>${t.calificacion}</strong> ${pelicula.calificacion}`;

    modalPopularidad.innerHTML =
        `<strong>${t.popularidad}</strong> ${pelicula.popularidad}`;

    modalDescripcion.textContent =
        pelicula.descripcion || t.sinDescripcion;

    modal.style.display = "flex";

}


export function inicializarCierreModal(): void {

    cerrarModal.addEventListener("click", () => {

        modal.style.display = "none";

    });

    window.addEventListener("click", (event: MouseEvent) => {

        if(event.target === modal){

            modal.style.display = "none";

        }

    });

    document.addEventListener("keydown", (event: KeyboardEvent) => {

        if(event.key === "Escape"){

            modal.style.display = "none";

        }

    });

}
