// =========================================
// RENDER DE TARJETAS DE PELÍCULAS
// =========================================

import { contenedor, sinResultados } from "./dom.js";

import { obtenerTextos } from "../i18n/textos.js";

import { esFavorito } from "../state/appState.js";


export function renderPeliculas(lista, idiomaUI){

    const t = obtenerTextos(idiomaUI);

    contenedor.innerHTML = "";


    if(!lista || lista.length === 0){

        contenedor.style.display = "none";

        sinResultados.style.display = "block";

        return;

    }


    sinResultados.style.display = "none";

    // El grid empieza oculto (display:none en CSS);
    // lo activamos aquí en cuanto hay datos.

    contenedor.style.display = "grid";


    lista.forEach((pelicula, index) => {

        const card = document.createElement("div");

        card.className = "card";

        card.dataset.index = index;

        const favorito = esFavorito(pelicula.id);

        const poster = pelicula.poster_path
            ? `https://image.tmdb.org/t/p/w500${pelicula.poster_path}`
            : "https://via.placeholder.com/500x750?text=No+image";

        card.innerHTML = `

        <img
        src="${poster}"
        alt="${pelicula.title}">

        <div class="card-body">

            <h2>
                ${pelicula.title}
            </h2>

            <p>
                📅 ${pelicula.release_date || t.sinFecha}
            </p>

            <p>
                ⭐ ${pelicula.vote_average}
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


export function renderEstadoServicios(bannerEl, { reseñasOk, anunciosOk }, idiomaUI){

    const t = obtenerTextos(idiomaUI);

    const partes = [];

    partes.push(

        `<span class="${reseñasOk ? "estado-ok" : "estado-fail"}">` +
        (reseñasOk ? t.reseñasOk : t.reseñasError) +
        `</span>`

    );

    partes.push(

        `<span class="${anunciosOk ? "estado-ok" : "estado-fail"}">` +
        (anunciosOk ? t.anunciosOk : t.anunciosError) +
        `</span>`

    );

    bannerEl.innerHTML = partes.join("");

}
