// =========================================
// SERVICIOS FICTICIOS INDEPENDIENTES
// (simulan microservicios de backend que a veces caen)
// =========================================

import { ReviewDTO } from "../dtos/review.dto.js";

import { AdvertisementDTO } from "../dtos/advertisement.dto.js";

import { Review } from "../entities/review.entities.js";

import { Advertisement } from "../entities/advertisement.entities.js";

import { mapReviewsDtoToEntity } from "../mappers/review.mapper.js";

import { mapAdvertisementsDtoToEntity } from "../mappers/advertisement.mapper.js";


export const PROBABILIDAD_FALLO: number = 0.4; // 40% de probabilidad de error simulado


function esperar(ms: number): Promise<void> {

    return new Promise((resolve) => setTimeout(resolve, ms));

}


// -----------------------------------------
// SERVICIO: RESEÑAS DE USUARIOS (simulado)
// -----------------------------------------

export async function obtenerResenas(): Promise<Review[]> {

    await esperar(500 + Math.random() * 700);

    if(Math.random() < PROBABILIDAD_FALLO){

        throw new Error("Fallo simulado: el servicio de Reseñas de Usuarios no respondió (timeout / 500)");

    }

    const dtosCrudos: ReviewDTO[] = [

        { usuario: "Ana", comentario: "Muy buena, la recomiendo." },

        { usuario: "Luis", comentario: "El final me sorprendió." },

        { usuario: "Marta", comentario: "Buena fotografía y ritmo." },

    ];

    return mapReviewsDtoToEntity(dtosCrudos);

}


// -----------------------------------------
// SERVICIO: ANUNCIOS PROMOCIONALES (simulado)
// -----------------------------------------

export async function obtenerAnuncios(): Promise<Advertisement[]> {

    await esperar(400 + Math.random() * 600);

    if(Math.random() < PROBABILIDAD_FALLO){

        throw new Error("Fallo simulado: el servicio de Anuncios Promocionales cayó (503)");

    }

    const dtosCrudos: AdvertisementDTO[] = [

        { titulo: "🍿 Combo palomitas + refresco 2x1 este fin de semana" },

        { titulo: "🎟️ 20% de descuento en boletos comprando en línea" },

    ];

    return mapAdvertisementsDtoToEntity(dtosCrudos);

}
