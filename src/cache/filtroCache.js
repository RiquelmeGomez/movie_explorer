// =========================================
// CACHÉ ASÍNCRONO ENCAPSULADO MEDIANTE CLAUSURA
// =========================================
//
// crearFiltroPeliculas() es una función CONSTRUCTORA:
// cada vez que se invoca, crea un nuevo "cache" (objeto
// interno) que queda atrapado dentro de la clausura y
// NO es accesible desde fuera de esta función. Solo se
// puede interactuar con él a través de los métodos que
// devolvemos (filtrarPorGenero / limpiarCache).
//
// Si el mismo género se pide dos veces, la segunda vez
// NO se dispara la promesa asíncrona (no hay fetch real);
// se devuelve el dato ya guardado de forma inmediata.


export function crearFiltroPeliculas(funcionFetchDescubrir){

    // ---- Variable privada (el "caché") ----
    // Solo vive aquí dentro; nadie de afuera puede leerla
    // ni modificarla directamente.

    const cache = {};


    async function filtrarPorGenero(idGenero, idiomaActual){

        const clave = `${idGenero}_${idiomaActual}`;


        // ¿Ya lo tenemos guardado? -> NO se llama la API

        if(cache[clave]){

            console.log(

                `📦 CACHE HIT -> género ${idGenero} (${idiomaActual}). ` +
                `No se dispara ninguna petición asíncrona nueva.`

            );

            return cache[clave];

        }


        // No estaba en caché -> se dispara la promesa real

        console.log(

            `🌐 CACHE MISS -> género ${idGenero} (${idiomaActual}). ` +
            `Se consulta el servicio (Promise real)...`

        );

        const resultado = await funcionFetchDescubrir(idiomaActual, idGenero);

        cache[clave] = resultado;

        return resultado;

    }


    function limpiarCache(){

        for(const clave in cache){

            delete cache[clave];

        }

        console.log("🧹 Caché de filtros limpiado.");

    }


    function tamañoCache(){

        return Object.keys(cache).length;

    }


    // Solo exponemos estos 3 métodos; "cache" en sí
    // queda inaccesible desde afuera (encapsulamiento real).

    return {

        filtrarPorGenero,

        limpiarCache,

        tamañoCache,

    };

}
