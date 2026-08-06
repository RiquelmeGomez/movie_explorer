export interface Series {

    id: string;

    titulo: string;

    temporadas: number;

    enEmision: boolean;

}


export interface Documentary {

    id: number;

    titulo: string;

    tema: string;

    duracionMinutos: number;

}


export type NewSeries = Omit<Series, "id">;

export type NewDocumentary = Omit<Documentary, "id">;


export function crearSerie(id: Series["id"], datos: NewSeries): Series {

    return { id, ...datos };

}


export function crearDocumental(id: Documentary["id"], datos: NewDocumentary): Documentary {

    return { id, ...datos };

}
