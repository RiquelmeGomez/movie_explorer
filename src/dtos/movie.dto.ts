// =========================================
// DTO — Respuesta CRUDA del endpoint de Catálogo (TMDB)
// =========================================
// Representa exactamente los campos que llegan del backend,
// sin sanear. Nunca se usa directamente en la UI.

export interface MovieDTO {

    id: number;

    title: string;

    poster_path: string | null;

    release_date: string;

    vote_average: number;

    popularity: number;

    overview: string;

    original_language: string;

}


export interface CatalogResponseDTO {

    results: MovieDTO[];

}


export interface GeneroDTO {

    id: number;

    name: string;

}


export interface RespuestaGenerosDTO {

    genres: GeneroDTO[];

}
