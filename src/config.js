// =========================================
// CONFIGURACIÓN TMDB
// =========================================

export const API_KEY = "1620a7995ddf046fd3de487cc48a6b8b";


export function urlPopulares(idiomaActual){

    return `https://api.themoviedb.org/3/movie/popular?api_key=${API_KEY}&language=${idiomaActual}&page=1`;

}


export function urlBuscar(idiomaActual, query){

    return `https://api.themoviedb.org/3/search/movie?api_key=${API_KEY}&language=${idiomaActual}&query=${encodeURIComponent(query)}`;

}


export function urlGeneros(idiomaActual){

    return `https://api.themoviedb.org/3/genre/movie/list?api_key=${API_KEY}&language=${idiomaActual}`;

}


export function urlDescubrirPorGenero(idiomaActual, idGenero){

    return `https://api.themoviedb.org/3/discover/movie?api_key=${API_KEY}&language=${idiomaActual}&with_genres=${idGenero}`;

}
