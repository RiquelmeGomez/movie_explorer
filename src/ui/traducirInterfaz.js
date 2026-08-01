// =========================================
// TRADUCIR TEXTOS FIJOS DE LA INTERFAZ
// =========================================

import {
    txtTitulo, txtSubtitulo, buscador, txtIdiomaActual,
    txtTraducirA, txtFavoritos, txtCargando, txtSinResultados,
    selectCategoria
} from "./dom.js";

import { obtenerTextos } from "../i18n/textos.js";


export function traducirInterfaz(idiomaUI){

    const t = obtenerTextos(idiomaUI);

    txtTitulo.textContent = t.titulo;

    txtSubtitulo.textContent = t.subtitulo;

    buscador.placeholder = t.placeholderBuscar;

    txtIdiomaActual.textContent = t.idiomaActual;

    txtTraducirA.textContent = t.traducirA;

    txtFavoritos.textContent = t.favoritos;

    txtCargando.textContent = t.cargando;

    txtSinResultados.textContent = t.sinResultados;

    if(selectCategoria.options.length > 0){

        selectCategoria.options[0].textContent = t.todasCategorias;

    }

    document.documentElement.lang = idiomaUI === "es" ? "es" : "en";

}
