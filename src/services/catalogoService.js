// =========================================
// SERVICIO: CATÁLOGO DE PELÍCULAS (real, vía TMDB)
// =========================================
// Este es el servicio "crítico": si falla, no hay
// películas que mostrar. Por eso NO lo tratamos igual
// que Reseñas/Anuncios; aun así, todo se orquesta junto
// con Promise.allSettled en main.js.

export async function obtenerCatalogo(url){

    const respuesta = await fetch(url);

    if(!respuesta.ok){

        throw new Error(`Catálogo de Películas respondió con estado ${respuesta.status}`);

    }

    const datos = await respuesta.json();

    return datos.results || [];

}


export async function obtenerGeneros(url){

    const respuesta = await fetch(url);

    if(!respuesta.ok){

        throw new Error(`Servicio de Géneros respondió con estado ${respuesta.status}`);

    }

    const datos = await respuesta.json();

    return datos.genres || [];

}
