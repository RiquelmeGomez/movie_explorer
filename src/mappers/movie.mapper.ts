// =========================================
// MAPPER — Adaptador puro: DTO crudo -> Entidad saneada
// =========================================
// Funciones puras: mismo input siempre produce el mismo
// output, sin efectos secundarios ni llamadas a red.

import { MovieDTO, GeneroDTO } from "../dtos/movie.dto.js";

import { Movie, Genero } from "../entities/movie.entities.js";


const URL_BASE_POSTER = "https://image.tmdb.org/t/p/w500";

const POSTER_PLACEHOLDER = "https://via.placeholder.com/500x750?text=No+image";


export function mapMovieDtoToEntity(dto: MovieDTO): Movie {

    return {

        id: dto.id,

        titulo: dto.title,

        posterUrl: dto.poster_path
            ? `${URL_BASE_POSTER}${dto.poster_path}`
            : POSTER_PLACEHOLDER,

        fechaEstreno: dto.release_date || null,

        calificacion: dto.vote_average,

        popularidad: Math.round(dto.popularity),

        descripcion: dto.overview,

        idiomaOriginal: dto.original_language.toUpperCase(),

    };

}


export function mapMoviesDtoToEntity(dtos: MovieDTO[]): Movie[] {

    return dtos.map(mapMovieDtoToEntity);

}


export function mapGeneroDtoAEntidad(dto: GeneroDTO): Genero {

    return {

        id: dto.id,

        nombre: dto.name,

    };

}


export function mapGenerosDtoAEntidad(dtos: GeneroDTO[]): Genero[] {

    return dtos.map(mapGeneroDtoAEntidad);

}
