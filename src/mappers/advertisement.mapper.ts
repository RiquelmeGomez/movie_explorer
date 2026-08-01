// =========================================
// MAPPER — AnuncioDTO -> Anuncio
// =========================================

import { AdvertisementDTO } from "../dtos/advertisement.dto.js";

import { Advertisement } from "../entities/advertisement.entities.js";


export function mapAdvertisementDtoToEntity(dto: AdvertisementDTO): Advertisement {

    return {

        mensaje: dto.titulo,

    };

}


export function mapAdvertisementsDtoToEntity(dtos: AdvertisementDTO[]): Advertisement[] {

    return dtos.map(mapAdvertisementDtoToEntity);

}
