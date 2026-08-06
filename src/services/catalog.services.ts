// =========================================
// SERVICIO: CATÁLOGO DE PELÍCULAS (real, vía TMDB)
// =========================================
// Este es el servicio "crítico": recibe el DTO crudo de
// TMDB y lo sanea con el mapper antes de entregarlo a la UI.

import { CatalogResponseDTO, RespuestaGenerosDTO } from "../dtos/movie.dto.js";

import { Movie, Genero } from "../entities/movie.entities.js";

import { mapMoviesDtoToEntity, mapGenerosDtoAEntidad } from "../mappers/movie.mapper.js";


export async function obtenerCatalogo(url: string): Promise<Movie[]> {

    const respuesta = await fetch(url);

    if(!respuesta.ok){

        throw new Error(`Catálogo de Películas respondió con estado ${respuesta.status}`);

    }

    const datos: unknown = await respuesta.json();

    if(typeof datos !== "object" || datos === null){

        return [];

    }

    const respuestaCatalogo: CatalogResponseDTO = datos;

    return mapMoviesDtoToEntity(respuestaCatalogo.results);

}


export async function obtenerGeneros(url: string): Promise<Genero[]> {

    const respuesta = await fetch(url);

    if(!respuesta.ok){

        throw new Error(`Servicio de Géneros respondió con estado ${respuesta.status}`);

    }

    const datos: unknown = await respuesta.json();

    if(typeof datos !== "object" || datos === null){

        return [];

    }

    const respuestaGeneros: RespuestaGenerosDTO = datos;

    return mapGenerosDtoAEntidad(respuestaGeneros.genres);

}
