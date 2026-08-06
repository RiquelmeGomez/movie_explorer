import {
    crearDocumental,
    crearSerie,
    Documentary,
    Series
} from "../entities/audiovisual.entities.js";

import { DataCatalogManager } from "../repositories/data-catalog.manager.js";


export const catalogoSeries = new DataCatalogManager<Series>([

    crearSerie("serie-demo-1", {

        titulo: "Serie de demostracion",

        temporadas: 1,

        enEmision: true,

    }),

]);


export const catalogoDocumentales = new DataCatalogManager<Documentary>([

    crearDocumental(1, {

        titulo: "Documental de demostracion",

        tema: "Cine",

        duracionMinutos: 90,

    }),

]);
