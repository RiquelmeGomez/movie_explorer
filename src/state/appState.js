// =========================================
// ESTADO COMPARTIDO DE LA APLICACIÓN
// =========================================
// En vez de variables sueltas en el archivo global,
// centralizamos el estado mutable aquí y lo exponemos
// mediante funciones (get/set). Esto es exportado e
// importado con ESM real (import/export), no globals.

let idiomaActual = "es-ES";   // idioma de los DATOS de TMDB
let idiomaUI = "es";          // idioma de los TEXTOS fijos
let categoriaActual = "";     // género seleccionado actualmente
let peliculasActuales = [];   // últimas películas renderizadas
const favoritosIds = new Set(); // ids marcados como "Like"


export function getIdiomaActual(){
    return idiomaActual;
}

export function getIdiomaUI(){
    return idiomaUI;
}

export function alternarIdioma(){

    if(idiomaUI === "es"){

        idiomaUI = "en";

        idiomaActual = "en-US";

    }

    else{

        idiomaUI = "es";

        idiomaActual = "es-ES";

    }

    return { idiomaUI, idiomaActual };

}


export function getCategoriaActual(){
    return categoriaActual;
}

export function setCategoriaActual(idGenero){
    categoriaActual = idGenero;
}


export function getPeliculasActuales(){
    return peliculasActuales;
}

export function setPeliculasActuales(lista){
    peliculasActuales = lista;
}


export function esFavorito(idPelicula){
    return favoritosIds.has(idPelicula);
}

export function alternarFavorito(idPelicula){

    if(favoritosIds.has(idPelicula)){

        favoritosIds.delete(idPelicula);

        return false; // ya no es favorito

    }

    favoritosIds.add(idPelicula);

    return true; // ahora sí es favorito

}
