// =========================================
// ENTIDAD — Pelicula (saneada, lista para la UI)
// =========================================

export interface Movie {

    id: number;

    titulo: string;

    posterUrl: string;

    fechaEstreno: string | null;

    calificacion: number;

    popularidad: number;

    descripcion: string;

    idiomaOriginal: string;

}


export interface Genero {

    id: number;

    nombre: string;

}
