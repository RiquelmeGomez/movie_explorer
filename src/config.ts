// =========================================
// CONFIGURACIÓN TMDB
// =========================================

export const API_KEY: string = "1620a7995ddf046fd3de487cc48a6b8b";


export function urlPopulares(idiomaActual: string): string {

    return `https://api.themoviedb.org/3/movie/popular?api_key=${API_KEY}&language=${idiomaActual}&page=1`;

}

//export function urlBuscar(idiomaActual, query): string {
export function urlBuscar(idiomaActual: string, query: string): string {

    return `https://api.themoviedb.org/3/search/movie?api_key=${API_KEY}&language=${idiomaActual}&query=${encodeURIComponent(query)}`;

}


export function urlGeneros(idiomaActual: string): string {

    return `https://api.themoviedb.org/3/genre/movie/list?api_key=${API_KEY}&language=${idiomaActual}`;

}


export function urlDescubrirPorGenero(idiomaActual: string, idGenero: string): string {

    return `https://api.themoviedb.org/3/discover/movie?api_key=${API_KEY}&language=${idiomaActual}&with_genres=${idGenero}`;

}
