// =========================================
// ESTADO COMPARTIDO DE LA APLICACIÓN
// =========================================

import { Movie } from "../entities/movie.entities.js";


export type IdiomaUI = "es" | "en";

export type IdiomaTMDB = "es-ES" | "en-US";


let idiomaActual: IdiomaTMDB = "es-ES";

let idiomaUI: IdiomaUI = "es";

let categoriaActual: string = "";

let peliculasActuales: Movie[] = [];

const favoritosIds = new Set<number>();


export function getIdiomaActual(): IdiomaTMDB {

    return idiomaActual;

}

export function getIdiomaUI(): IdiomaUI {

    return idiomaUI;

}

export function alternarIdioma(): { idiomaUI: IdiomaUI; idiomaActual: IdiomaTMDB } {

    if(idiomaUI === "es"){

        idiomaUI = "en";

        idiomaActual = "en-US";

    }

    else{

        idiomaUI = "es";

        idiomaActual = "es-ES";

    }

    return { idiomaUI, idiomaActual };

}


export function getCategoriaActual(): string {

    return categoriaActual;

}

export function setCategoriaActual(idGenero: string): void {

    categoriaActual = idGenero;

}


export function getPeliculasActuales(): Movie[] {

    return peliculasActuales;

}

export function setPeliculasActuales(lista: Movie[]): void {

    peliculasActuales = lista;

}


export function esFavorito(idPelicula: number): boolean {

    return favoritosIds.has(idPelicula);

}

export function alternarFavorito(idPelicula: number): boolean {

    if(favoritosIds.has(idPelicula)){

        favoritosIds.delete(idPelicula);

        return false; // ya no es favorito

    }

    favoritosIds.add(idPelicula);

    return true; // ahora sí es favorito

}
