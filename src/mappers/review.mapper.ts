// =========================================
// MAPPER — ResenaDTO -> Resena
// =========================================

import { ReviewDTO } from "../dtos/review.dto.js";

import { Review } from "../entities/review.entities.js";


export function mapReviewDtoToEntity(dto: ReviewDTO): Review {

    return {

        autor: dto.usuario,

        texto: dto.comentario,

    };

}


export function mapReviewsDtoToEntity(dtos: ReviewDTO[]): Review[] {

    return dtos.map(mapReviewDtoToEntity);

}
