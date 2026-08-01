// =========================================
// PUNTO DE ENTRADA (ESM) — Movie Explorer
// Riquelme Gómez
// =========================================

import { urlPopulares, urlBuscar, urlGeneros, urlDescubrirPorGenero } from "./config.js";

import { obtenerCatalogo, obtenerGeneros } from "./services/catalogoService.js";

import { obtenerReseñas, obtenerAnuncios } from "./services/serviciosSimulados.js";

import { crearFiltroPeliculas } from "./cache/filtroCache.js";

import { obtenerTextos } from "./i18n/textos.js";

import { traducirInterfaz } from "./ui/traducirInterfaz.js";

import { renderPeliculas, renderEstadoServicios } from "./ui/render.js";

import { abrirModal, inicializarCierreModal } from "./ui/modal.js";

import {
    contenedor, spinner, buscador, sinResultados,
    contadorHTML, selectCategoria, botonIdioma,
    bannerEstadoServicios
} from "./ui/dom.js";

import {
    getIdiomaActual, getIdiomaUI, alternarIdioma,
    getCategoriaActual, setCategoriaActual,
    getPeliculasActuales, setPeliculasActuales,
    alternarFavorito
} from "./state/appState.js";


// -----------------------------------------
// CACHÉ CON CLAUSURA para el filtro por género
// (requisito 2 de la tarea). Se crea UNA sola vez,
// aquí en main.js, y se reutiliza durante toda la sesión.
// -----------------------------------------

const filtroPeliculas = crearFiltroPeliculas(

    (idiomaActual, idGenero) =>
        obtenerCatalogo(urlDescubrirPorGenero(idiomaActual, idGenero))

);


let temporizadorBusqueda = null;


// -----------------------------------------
// CARGA PRINCIPAL CON Promise.allSettled
// (requisito 1 de la tarea)
// -----------------------------------------
// Consumimos en PARALELO 3 servicios independientes:
//   1) Catálogo de Películas  (real, TMDB)
//   2) Reseñas de Usuarios    (simulado, puede fallar)
//   3) Anuncios Promocionales (simulado, puede fallar)
//
// Con Promise.allSettled, un rechazo de Reseñas o
// Anuncios NUNCA interrumpe el renderizado del catálogo.

async function cargarCatalogoConResiliencia(url){

    const idiomaUI = getIdiomaUI();

    const t = obtenerTextos(idiomaUI);

    spinner.style.display = "flex";

    contenedor.style.display = "none";

    contenedor.innerHTML = "";

    sinResultados.style.display = "none";

    bannerEstadoServicios.innerHTML = "";


    const resultados = await Promise.allSettled([

        obtenerCatalogo(url),        // [0] crítico
        obtenerReseñas(),            // [1] opcional
        obtenerAnuncios(),           // [2] opcional

    ]);

    const [ catalogoR, reseñasR, anunciosR ] = resultados;


    // ---- 1) Catálogo (crítico) ----

    if(catalogoR.status === "fulfilled"){

        setPeliculasActuales(catalogoR.value);

        renderPeliculas(catalogoR.value, idiomaUI);

    }

    else{

        console.error("❌ Catálogo de Películas falló:", catalogoR.reason);

        alert(t.errorCargar);

        contenedor.style.display = "none";

    }


    // ---- 2) Reseñas (no crítico) ----

    if(reseñasR.status === "fulfilled"){

        console.log("✅ Reseñas de Usuarios:", reseñasR.value);

    }

    else{

        console.warn("⚠️ Reseñas de Usuarios falló (controlado):", reseñasR.reason.message);

    }


    // ---- 3) Anuncios (no crítico) ----

    if(anunciosR.status === "fulfilled"){

        console.log("✅ Anuncios Promocionales:", anunciosR.value);

    }

    else{

        console.warn("⚠️ Anuncios Promocionales falló (controlado):", anunciosR.reason.message);

    }


    renderEstadoServicios(bannerEstadoServicios, {

        reseñasOk: reseñasR.status === "fulfilled",

        anunciosOk: anunciosR.status === "fulfilled",

    }, idiomaUI);


    spinner.style.display = "none";

}


function cargarPopulares(){

    cargarCatalogoConResiliencia(urlPopulares(getIdiomaActual()));

}


async function cargarPorCategoria(idGenero){

    const idiomaUI = getIdiomaUI();

    spinner.style.display = "flex";

    contenedor.style.display = "none";

    sinResultados.style.display = "none";

    try{

        // Usa el caché con clausura: la 2da vez que se pide
        // el mismo género, NO dispara una nueva promesa/fetch.

        const datos = await filtroPeliculas.filtrarPorGenero(

            idGenero,
            getIdiomaActual()

        );

        setPeliculasActuales(datos);

        renderPeliculas(datos, idiomaUI);

    }

    catch(error){

        console.error(error);

        alert(obtenerTextos(idiomaUI).errorCategoria);

    }

    finally{

        spinner.style.display = "none";

    }

}


async function buscarPeliculas(nombre){

    const idiomaUI = getIdiomaUI();

    if(nombre.trim() === ""){

        const categoria = getCategoriaActual();

        if(categoria !== ""){

            cargarPorCategoria(categoria);

        }

        else{

            cargarPopulares();

        }

        return;

    }

    spinner.style.display = "flex";

    contenedor.style.display = "none";

    sinResultados.style.display = "none";

    try{

        const datos = await obtenerCatalogo(

            urlBuscar(getIdiomaActual(), nombre)

        );

        setPeliculasActuales(datos);

        renderPeliculas(datos, idiomaUI);

    }

    catch(error){

        console.error(error);

    }

    finally{

        spinner.style.display = "none";

    }

}


async function cargarCategorias(){

    try{

        const generos = await obtenerGeneros(urlGeneros(getIdiomaActual()));

        const t = obtenerTextos(getIdiomaUI());

        selectCategoria.innerHTML = `<option value="">${t.todasCategorias}</option>`;

        generos.forEach((genero) => {

            const opcion = document.createElement("option");

            opcion.value = genero.id;

            opcion.textContent = genero.name;

            selectCategoria.appendChild(opcion);

        });

    }

    catch(error){

        console.error("❌ Servicio de Géneros falló:", error);

    }

}


// -----------------------------------------
// EVENTOS
// -----------------------------------------

buscador.addEventListener("input", () => {

    clearTimeout(temporizadorBusqueda);

    const valor = buscador.value;

    temporizadorBusqueda = setTimeout(() => {

        buscarPeliculas(valor);

    }, 450);

});


selectCategoria.addEventListener("change", () => {

    const idGenero = selectCategoria.value;

    setCategoriaActual(idGenero);

    buscador.value = "";

    if(idGenero === ""){

        cargarPopulares();

    }

    else{

        cargarPorCategoria(idGenero);

    }

});


contenedor.addEventListener("click", (event) => {

    const tarjeta = event.target.closest(".card");

    if(!tarjeta) return;

    const pelicula = getPeliculasActuales()[Number(tarjeta.dataset.index)];

    if(event.target.classList.contains("btn-like")){

        const t = obtenerTextos(getIdiomaUI());

        const ahoraEsFavorito = alternarFavorito(pelicula.id);

        if(ahoraEsFavorito){

            event.target.innerHTML = t.likeActivo;

            event.target.classList.add("activo");

        }

        else{

            event.target.innerHTML = t.like;

            event.target.classList.remove("activo");

        }

        contadorHTML.textContent =

            document.querySelectorAll(".btn-like.activo").length;

        return;

    }

    abrirModal(pelicula, getIdiomaUI());

});


botonIdioma.addEventListener("click", async () => {

    alternarIdioma();

    const idiomaUI = getIdiomaUI();

    traducirInterfaz(idiomaUI);

    await cargarCategorias();

    selectCategoria.value = getCategoriaActual();

    if(buscador.value.trim() !== ""){

        buscarPeliculas(buscador.value);

    }

    else if(getCategoriaActual() !== ""){

        cargarPorCategoria(getCategoriaActual());

    }

    else{

        cargarPopulares();

    }

});


inicializarCierreModal();


// -----------------------------------------
// INICIO DE LA APLICACIÓN
// -----------------------------------------

async function iniciar(){

    traducirInterfaz(getIdiomaUI());

    await cargarCategorias();

    cargarPopulares();

}


iniciar();


console.log("✅ Movie Explorer (modular ESM) iniciado correctamente");


// Exponemos el filtro con caché en window SOLO para que,
// durante el screencast, se pueda demostrar en vivo desde
// la consola cuántas entradas tiene el caché:
// > window.__filtroPeliculas.tamañoCache()

window.__filtroPeliculas = filtroPeliculas;
