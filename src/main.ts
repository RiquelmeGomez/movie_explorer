// =========================================
// PUNTO DE ENTRADA (ESM + TypeScript) — Movie Explorer
// Riquelme Gómez
// =========================================

import { urlPopulares, urlBuscar, urlGeneros, urlDescubrirPorGenero } from "./config.js";

import { obtenerCatalogo, obtenerGeneros } from "./services/catalog.services.js";

import { obtenerResenas, obtenerAnuncios } from "./services/simulated.services.js";

import { crearFiltroPeliculas, FiltroPeliculas } from "./cache/filter.cache.js";

import { obtenerTextos } from "./i18n/texts.i18n.js";

import { traducirInterfaz } from "./ui/translate-interface.ui.js";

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
    getPeliculaActual, setPeliculasActuales,
    alternarFavorito
} from "./state/appState.js";

import { Movie } from "./entities/movie.entities.js";

import { Documentary, Series } from "./entities/audiovisual.entities.js";

import { DataCatalogManager } from "./repositories/data-catalog.manager.js";

import { catalogoDocumentales, catalogoSeries } from "./state/mediaCatalogs.js";


// -----------------------------------------
// Ampliamos el objeto Window para exponer el filtro con
// caché de forma segura y tipada durante el screencast.
// -----------------------------------------

declare global {

    interface Window {

        __filtroPeliculas: FiltroPeliculas<Movie>;

        __catalogosPolimorficos: {

            series: DataCatalogManager<Series>;

            documentales: DataCatalogManager<Documentary>;

        };

    }

}


// -----------------------------------------
// CACHÉ CON CLAUSURA para el filtro por género
// -----------------------------------------

const filtroPeliculas: FiltroPeliculas<Movie> = crearFiltroPeliculas<Movie>(

    (idiomaActual, idGenero) =>
        obtenerCatalogo(urlDescubrirPorGenero(idiomaActual, idGenero))

);


let temporizadorBusqueda: ReturnType<typeof setTimeout> | undefined;


// -----------------------------------------
// CARGA PRINCIPAL CON Promise.allSettled
// -----------------------------------------

async function cargarCatalogoConResiliencia(url: string): Promise<void> {

    const idiomaUI = getIdiomaUI();

    const t = obtenerTextos(idiomaUI);

    spinner.style.display = "flex";

    contenedor.style.display = "none";

    contenedor.innerHTML = "";

    sinResultados.style.display = "none";

    bannerEstadoServicios.innerHTML = "";


    const resultados = await Promise.allSettled([

        obtenerCatalogo(url),   // [0] crítico
        obtenerResenas(),       // [1] opcional
        obtenerAnuncios(),      // [2] opcional

    ]);

    const [ catalogoR, resenasR, anunciosR ] = resultados;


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

    if(resenasR.status === "fulfilled"){

        console.log("✅ Reseñas de Usuarios:", resenasR.value);

    }

    else{

        console.warn("⚠️ Reseñas de Usuarios falló (controlado):", (resenasR.reason as Error).message);

    }


    // ---- 3) Anuncios (no crítico) ----

    if(anunciosR.status === "fulfilled"){

        console.log("✅ Anuncios Promocionales:", anunciosR.value);

    }

    else{

        console.warn("⚠️ Anuncios Promocionales falló (controlado):", (anunciosR.reason as Error).message);

    }


    renderEstadoServicios(bannerEstadoServicios, {

        reseñasOk: resenasR.status === "fulfilled",

        anunciosOk: anunciosR.status === "fulfilled",

    }, idiomaUI);


    spinner.style.display = "none";

}


function cargarPopulares(): void {

    cargarCatalogoConResiliencia(urlPopulares(getIdiomaActual()));

}


async function cargarPorCategoria(idGenero: string): Promise<void> {

    const idiomaUI = getIdiomaUI();

    spinner.style.display = "flex";

    contenedor.style.display = "none";

    sinResultados.style.display = "none";

    try{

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


async function buscarPeliculas(nombre: string): Promise<void> {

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


async function cargarCategorias(): Promise<void> {

    try{

        const generos = await obtenerGeneros(urlGeneros(getIdiomaActual()));

        const t = obtenerTextos(getIdiomaUI());

        selectCategoria.innerHTML = `<option value="">${t.todasCategorias}</option>`;

        generos.forEach((genero) => {

            const opcion = document.createElement("option");

            opcion.value = String(genero.id);

            opcion.textContent = genero.nombre;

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


contenedor.addEventListener("click", (event: MouseEvent) => {

    const objetivo = event.target as HTMLElement | null;

    if(!objetivo) return;

    const tarjeta = objetivo.closest<HTMLElement>(".card");

    if(!tarjeta) return;

    const idPelicula = Number(tarjeta.dataset.movieId);

    const pelicula: Movie | undefined = getPeliculaActual({ id: idPelicula });

    if(!pelicula) return;


    if(objetivo.classList.contains("btn-like")){

        const t = obtenerTextos(getIdiomaUI());

        const ahoraEsFavorito = alternarFavorito(pelicula.id);

        if(ahoraEsFavorito){

            objetivo.innerHTML = t.likeActivo;

            objetivo.classList.add("activo");

        }

        else{

            objetivo.innerHTML = t.like;

            objetivo.classList.remove("activo");

        }

        contadorHTML.textContent =

            String(document.querySelectorAll(".btn-like.activo").length);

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

async function iniciar(): Promise<void> {

    traducirInterfaz(getIdiomaUI());

    await cargarCategorias();

    cargarPopulares();

}


iniciar();


console.log("✅ Movie Explorer (TypeScript + ESM + DTO/Mapper) iniciado correctamente");


// Exponemos el filtro con caché SOLO para poder demostrar
// en vivo, desde la consola, cuántas entradas tiene el caché:
// > window.__filtroPeliculas.tamañoCache()

window.__filtroPeliculas = filtroPeliculas;

window.__catalogosPolimorficos = {

    series: catalogoSeries,

    documentales: catalogoDocumentales,

};
