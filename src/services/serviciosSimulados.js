// =========================================
// SERVICIOS FICTICIOS INDEPENDIENTES
// (simulan microservicios de backend que a veces caen)
// =========================================
//
// Ambos devuelven una Promise que:
//  - Espera un pequeño delay (simula latencia de red real)
//  - Tiene una probabilidad de FALLAR aleatoriamente
//    (para que en el screencast se pueda forzar el error
//     recargando varias veces, o bajando PROBABILIDAD_FALLO a 1)
//
// Exportamos también PROBABILIDAD_FALLO para poder
// subirla a 1 en vivo durante la demo y forzar el error
// desde la consola: cambia el valor y recarga.


export const PROBABILIDAD_FALLO = 1; // (0.4) 40% de probabilidad de error simulado
                                     //Luego lo pase a (1) 100% de probabilidad del error simulado

function esperar(ms){

    return new Promise((resolve)=> setTimeout(resolve, ms));

}


// -----------------------------------------
// SERVICIO: RESEÑAS DE USUARIOS (simulado)
// -----------------------------------------

export async function obtenerReseñas(){

    await esperar(500 + Math.random() * 700);

    if(Math.random() < PROBABILIDAD_FALLO){

        throw new Error("Fallo simulado: el servicio de Reseñas de Usuarios no respondió (timeout / 500)");

    }

    return [

        { usuario:"Ana", comentario:"Muy buena, la recomiendo." },

        { usuario:"Luis", comentario:"El final me sorprendió." },

        { usuario:"Marta", comentario:"Buena fotografía y ritmo." },

    ];

}


// -----------------------------------------
// SERVICIO: ANUNCIOS PROMOCIONALES (simulado)
// -----------------------------------------

export async function obtenerAnuncios(){

    await esperar(400 + Math.random() * 600);

    if(Math.random() < PROBABILIDAD_FALLO){

        throw new Error("Fallo simulado: el servicio de Anuncios Promocionales cayó (503)");

    }

    return [

        { titulo:"🍿 Combo palomitas + refresco 2x1 este fin de semana" },

        { titulo:"🎟️ 20% de descuento en boletos comprando en línea" },

    ];

}
