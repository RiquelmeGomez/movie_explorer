// =========================================
// REFERENCIAS AL DOM (tipadas y garantizadas no-nulas)
// =========================================
// obtenerElemento() lanza un error explícito si el id no
// existe, en vez de dejar que TypeScript infiera "posiblemente
// null" en cada uso posterior. Así satisfacemos "strict"
// (strictNullChecks) sin llenar el código de "!" por todos lados.

function obtenerElemento<T extends HTMLElement>(id: string): T {

    const elemento = document.getElementById(id);

    if(!elemento){

        throw new Error(`Elemento con id "${id}" no encontrado en el DOM`);

    }

    return elemento as T;

}


export const contenedor = obtenerElemento<HTMLDivElement>("movies");

export const spinner = obtenerElemento<HTMLDivElement>("spinner");

export const buscador = obtenerElemento<HTMLInputElement>("searchInput");

export const sinResultados = obtenerElemento<HTMLDivElement>("sinResultados");

export const contadorHTML = obtenerElemento<HTMLSpanElement>("contadorFavoritos");

export const selectCategoria = obtenerElemento<HTMLSelectElement>("categorySelect");

export const botonIdioma = obtenerElemento<HTMLButtonElement>("btnIdioma");

export const txtTitulo = obtenerElemento<HTMLSpanElement>("txtTitulo");

export const txtSubtitulo = obtenerElemento<HTMLParagraphElement>("txtSubtitulo");

export const txtFavoritos = obtenerElemento<HTMLSpanElement>("txtFavoritos");

export const txtCargando = obtenerElemento<HTMLParagraphElement>("txtCargando");

export const txtSinResultados = obtenerElemento<HTMLSpanElement>("txtSinResultados");

export const txtIdiomaActual = obtenerElemento<HTMLSpanElement>("txtIdiomaActual");

export const txtTraducirA = obtenerElemento<HTMLSpanElement>("txtTraducirA");

export const bannerEstadoServicios = obtenerElemento<HTMLDivElement>("estadoServicios");

// Modal

export const modal = obtenerElemento<HTMLDivElement>("modal");

export const cerrarModal = obtenerElemento<HTMLSpanElement>("cerrarModal");

export const modalPoster = obtenerElemento<HTMLImageElement>("modalPoster");

export const modalTitulo = obtenerElemento<HTMLHeadingElement>("modalTitulo");

export const modalFecha = obtenerElemento<HTMLParagraphElement>("modalFecha");

export const modalIdioma = obtenerElemento<HTMLParagraphElement>("modalIdioma");

export const modalCalificacion = obtenerElemento<HTMLParagraphElement>("modalCalificacion");

export const modalPopularidad = obtenerElemento<HTMLParagraphElement>("modalPopularidad");

export const modalDescripcion = obtenerElemento<HTMLParagraphElement>("modalDescripcion");
