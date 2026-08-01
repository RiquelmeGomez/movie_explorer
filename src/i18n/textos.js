// =========================================
// TEXTOS DE LA INTERFAZ (ES / EN)
// =========================================

export const TEXTOS = {

    es:{

        titulo:"Explorador de Películas",

        subtitulo:"Consumiendo la API de The Movie Database (TMDB)",

        placeholderBuscar:"Buscar película...",

        todasCategorias:"🎭 Todas las categorías",

        idiomaActual:"Idioma: Español",

        traducirA:"Traducir a: Inglés",

        favoritos:"Favoritos de la sesión:",

        cargando:"Cargando películas...",

        sinResultados:"No se encontraron películas.",

        like:"🤍 Like",

        likeActivo:"❤️ Agregado",

        verMas:"ℹ Ver más",

        sinFecha:"Sin fecha",

        sinDescripcion:"Sin descripción disponible.",

        estreno:"📅 Estreno:",

        idioma:"🌎 Idioma:",

        calificacion:"⭐ Calificación:",

        popularidad:"🔥 Popularidad:",

        errorCargar:"Error al cargar el catálogo de películas",

        errorCategoria:"Error al cargar la categoría",

        reseñasOk:"✅ Reseñas de usuarios cargadas correctamente",

        reseñasError:"⚠️ Servicio de Reseñas no disponible en este momento",

        anunciosOk:"✅ Anuncios promocionales cargados",

        anunciosError:"⚠️ Servicio de Anuncios no disponible en este momento",

    },


    en:{

        titulo:"Movie Explorer",

        subtitulo:"Powered by The Movie Database (TMDB) API",

        placeholderBuscar:"Search for a movie...",

        todasCategorias:"🎭 All categories",

        idiomaActual:"Language: English",

        traducirA:"Translate to: Spanish",

        favoritos:"Session favorites:",

        cargando:"Loading movies...",

        sinResultados:"No movies found.",

        like:"🤍 Like",

        likeActivo:"❤️ Added",

        verMas:"ℹ More info",

        sinFecha:"No date",

        sinDescripcion:"No description available.",

        estreno:"📅 Release date:",

        idioma:"🌎 Language:",

        calificacion:"⭐ Rating:",

        popularidad:"🔥 Popularity:",

        errorCargar:"Error loading the movie catalog",

        errorCategoria:"Error loading category",

        reseñasOk:"✅ User reviews loaded successfully",

        reseñasError:"⚠️ Reviews service is currently unavailable",

        anunciosOk:"✅ Promotional ads loaded",

        anunciosError:"⚠️ Ads service is currently unavailable",

    }

};


export function obtenerTextos(idiomaUI){
    return TEXTOS[idiomaUI];
}
