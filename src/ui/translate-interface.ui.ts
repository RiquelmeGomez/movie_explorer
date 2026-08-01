// =========================================
// TRADUCIR TEXTOS FIJOS DE LA INTERFAZ
// =========================================

import {
    txtTitulo, txtSubtitulo, buscador, txtIdiomaActual,
    txtTraducirA, txtFavoritos, txtCargando, txtSinResultados,
    selectCategoria
} from "./dom.js";

import { obtenerTextos } from "../i18n/texts.i18n.js";

import { IdiomaUI } from "../state/appState.js";


export function traducirInterfaz(idiomaUI: IdiomaUI): void {

    const t = obtenerTextos(idiomaUI);

    txtTitulo.textContent = t.titulo;

    txtSubtitulo.textContent = t.subtitulo;

    buscador.placeholder = t.placeholderBuscar;

    txtIdiomaActual.textContent = t.idiomaActual;

    txtTraducirA.textContent = t.traducirA;

    txtFavoritos.textContent = t.favoritos;

    txtCargando.textContent = t.cargando;

    txtSinResultados.textContent = t.sinResultados;

    const primeraOpcion = selectCategoria.options.item(0);

    if(primeraOpcion){

        primeraOpcion.textContent = t.todasCategorias;

    }

    document.documentElement.lang = idiomaUI === "es" ? "es" : "en";

}
