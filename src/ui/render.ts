// =========================================
// RENDER DE TARJETAS DE PELÍCULAS
// =========================================

import { contenedor, sinResultados } from "./dom.js";

import { obtenerTextos } from "../i18n/texts.i18n.js";

import { esFavorito, IdiomaUI } from "../state/appState.js";

import { Movie } from "../entities/movie.entities.js";


export function renderPeliculas(lista: Movie[], idiomaUI: IdiomaUI): void {

    const t = obtenerTextos(idiomaUI);

    contenedor.innerHTML = "";

    if(!lista || lista.length === 0){

        contenedor.style.display = "none";

        sinResultados.style.display = "block";

        return;

    }

    sinResultados.style.display = "none";

    contenedor.style.display = "grid";


    lista.forEach((pelicula) => {

        const card = document.createElement("div");

        card.className = "card";

        card.dataset.movieId = String(pelicula.id);

        const favorito = esFavorito(pelicula.id);

        card.innerHTML = `

        <img
        src="${pelicula.posterUrl}"
        alt="${pelicula.titulo}">

        <div class="card-body">

            <h2>
                ${pelicula.titulo}
            </h2>

            <p>
                📅 ${pelicula.fechaEstreno || t.sinFecha}
            </p>

            <p>
                ⭐ ${pelicula.calificacion}
            </p>

            <div class="botones">

                <button class="btn-info">
                    ${t.verMas}
                </button>

                <button class="btn-like ${favorito ? "activo" : ""}">
                    ${favorito ? t.likeActivo : t.like}
                </button>

            </div>

        </div>

        `;

        contenedor.appendChild(card);

    });

}


interface EstadoServiciosSecundarios {

    reseñasOk: boolean;

    anunciosOk: boolean;

}


export function renderEstadoServicios(

    bannerEl: HTMLElement,
    estado: EstadoServiciosSecundarios,
    idiomaUI: IdiomaUI

): void {

    const t = obtenerTextos(idiomaUI);

    const partes: string[] = [];

    partes.push(

        `<span class="${estado.reseñasOk ? "estado-ok" : "estado-fail"}">` +
        (estado.reseñasOk ? t.reseñasOk : t.reseñasError) +
        `</span>`

    );

    partes.push(

        `<span class="${estado.anunciosOk ? "estado-ok" : "estado-fail"}">` +
        (estado.anunciosOk ? t.anunciosOk : t.anunciosError) +
        `</span>`

    );

    bannerEl.innerHTML = partes.join("");

}
