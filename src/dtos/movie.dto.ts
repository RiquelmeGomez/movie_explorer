// =========================================
// DTO — Respuesta CRUDA del endpoint de Catálogo (TMDB)
// =========================================
// Representa exactamente los campos que llegan del backend,
// sin sanear. Nunca se usa directamente en la UI.

interface CompleteMovieDTO {

    id: unknown;

    title: unknown;

    poster_path: unknown;

    release_date: unknown;

    vote_average: unknown;

    popularity: unknown;

    overview: unknown;

    original_language: unknown;

    genre_ids: unknown;

}


export type MovieDTO = Partial<CompleteMovieDTO>;


export interface CatalogResponseDTO {

    results?: unknown;

}


export interface GeneroDTO {

    id?: unknown;

    name?: unknown;

}


export interface RespuestaGenerosDTO {

    genres?: unknown;

}
