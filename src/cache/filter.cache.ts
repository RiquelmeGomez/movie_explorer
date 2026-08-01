// =========================================
// CACHÉ ASÍNCRONO ENCAPSULADO MEDIANTE CLAUSURA
// =========================================

export interface FiltroPeliculas<T> {

    filtrarPorGenero(idGenero: string, idiomaActual: string): Promise<T[]>;

    limpiarCache(): void;

    tamañoCache(): number;

}


type FuncionFetchDescubrir<T> = (idiomaActual: string, idGenero: string) => Promise<T[]>;


export function crearFiltroPeliculas<T>(

    funcionFetchDescubrir: FuncionFetchDescubrir<T>

): FiltroPeliculas<T> {

    // ---- Variable privada (el "caché") ----
    // Solo vive aquí dentro; nadie de afuera puede leerla
    // ni modificarla directamente.

    const cache: Record<string, T[]> = {};


    async function filtrarPorGenero(idGenero: string, idiomaActual: string): Promise<T[]> {

        const clave = `${idGenero}_${idiomaActual}`;

        const encontrado = cache[clave];

        if(encontrado){

            console.log(

                `📦 CACHE HIT -> género ${idGenero} (${idiomaActual}). ` +
                `No se dispara ninguna petición asíncrona nueva.`

            );

            return encontrado;

        }

        console.log(

            `🌐 CACHE MISS -> género ${idGenero} (${idiomaActual}). ` +
            `Se consulta el servicio (Promise real)...`

        );

        const resultado = await funcionFetchDescubrir(idiomaActual, idGenero);

        cache[clave] = resultado;

        return resultado;

    }


    function limpiarCache(): void {

        for(const clave in cache){

            delete cache[clave];

        }

        console.log("🧹 Caché de filtros limpiado.");

    }


    function tamañoCache(): number {

        return Object.keys(cache).length;

    }


    return {

        filtrarPorGenero,

        limpiarCache,

        tamañoCache,

    };

}
