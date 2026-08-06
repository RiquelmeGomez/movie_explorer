// =========================================
// ESTADO COMPARTIDO DE LA APLICACIÓN
// =========================================

import { Movie, MovieIdentifier } from "../entities/movie.entities.js";

import { DataCatalogManager } from "../repositories/data-catalog.manager.js";


export type IdiomaUI = "es" | "en";

export type IdiomaTMDB = "es-ES" | "en-US";


let idiomaActual: IdiomaTMDB = "es-ES";

let idiomaUI: IdiomaUI = "es";

let categoriaActual: string = "";

const catalogoPeliculas = new DataCatalogManager<Movie>();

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

    return catalogoPeliculas.obtenerTodos();

}

export function setPeliculasActuales(lista: Movie[]): void {

    catalogoPeliculas.reemplazarTodos(lista);

}


export function getPeliculaActual(identificador: MovieIdentifier): Movie | undefined {

    return catalogoPeliculas.buscarPorIdentificador(identificador);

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
