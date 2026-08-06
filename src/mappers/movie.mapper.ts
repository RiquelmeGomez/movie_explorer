// =========================================
// MAPPER — Adaptador puro: DTO crudo -> Entidad saneada
// =========================================
// Funciones puras: mismo input siempre produce el mismo
// output, sin efectos secundarios ni llamadas a red.

import { MovieDTO, GeneroDTO } from "../dtos/movie.dto.js";

import { Movie, Genero, NewMovie } from "../entities/movie.entities.js";


const URL_BASE_POSTER = "https://image.tmdb.org/t/p/w500";

const POSTER_PLACEHOLDER = "https://via.placeholder.com/500x750?text=No+image";


function esRegistro(valor: unknown): valor is Record<string, unknown> {

    return typeof valor === "object" && valor !== null;

}


function obtenerTexto(valor: unknown, predeterminado: string): string {

    return typeof valor === "string" && valor.trim() !== ""
        ? valor.trim()
        : predeterminado;

}


function obtenerNumero(valor: unknown): number {

    return typeof valor === "number" && Number.isFinite(valor) ? valor : 0;

}


function obtenerFecha(valor: unknown): string | null {

    if(typeof valor !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(valor)){

        return null;

    }

    const fecha = new Date(`${valor}T00:00:00Z`);

    return Number.isNaN(fecha.getTime()) || fecha.toISOString().slice(0, 10) !== valor
        ? null
        : valor;

}


function obtenerGeneros(valor: unknown): number[] {

    if(!Array.isArray(valor)){

        return [];

    }

    return valor.filter((id): id is number =>
        typeof id === "number" && Number.isFinite(id)
    );

}


function normalizarMovieDto(valor: unknown): MovieDTO {

    return esRegistro(valor) ? valor : {};

}


export function mapMovieDtoToEntity(dto: MovieDTO | null | undefined): Movie {

    const datos: MovieDTO = dto ?? {};

    const posterPath = typeof datos.poster_path === "string"
        ? datos.poster_path.trim()
        : "";

    const peliculaSinId: NewMovie = {

        titulo: obtenerTexto(datos.title, "Título no disponible"),

        posterUrl: posterPath !== ""
            ? `${URL_BASE_POSTER}${posterPath}`
            : POSTER_PLACEHOLDER,

        fechaEstreno: obtenerFecha(datos.release_date),

        calificacion: obtenerNumero(datos.vote_average),

        popularidad: Math.round(obtenerNumero(datos.popularity)),

        descripcion: obtenerTexto(datos.overview, "Descripción no disponible"),

        idiomaOriginal: obtenerTexto(datos.original_language, "N/D").toUpperCase(),

        generoIds: obtenerGeneros(datos.genre_ids),

    };

    return {

        id: obtenerNumero(datos.id),

        ...peliculaSinId,

    };

}


export function mapMoviesDtoToEntity(dtos: unknown): Movie[] {

    return Array.isArray(dtos)
        ? dtos.map((dto) => mapMovieDtoToEntity(normalizarMovieDto(dto)))
        : [];

}


export function mapGeneroDtoAEntidad(dto: GeneroDTO): Genero {

    return {

        id: obtenerNumero(dto.id),

        nombre: obtenerTexto(dto.name, "Género no disponible"),

    };

}


export function mapGenerosDtoAEntidad(dtos: unknown): Genero[] {

    return Array.isArray(dtos)
        ? dtos
            .filter(esRegistro)
            .map(mapGeneroDtoAEntidad)
        : [];

}
