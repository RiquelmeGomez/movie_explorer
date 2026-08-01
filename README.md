# 🎬 Movie Explorer

Aplicación web desarrollada en **JavaScript** que consume la API de **The Movie Database (TMDB)** para mostrar información de películas populares y permitir su búsqueda en tiempo real.

Este proyecto fue evolucionado utilizando **ECMAScript Modules (ESM)**, programación asíncrona y mecanismos de resiliencia para cumplir con los requerimientos de ingeniería de software de la **Tarea 3: Plataforma Cinematográfica Asíncrona Resiliente**.

---

## 🚀 Características

- 🔍 Búsqueda de películas por nombre.
- 🎬 Visualización de películas populares desde TMDB.
- 📄 Modal con información detallada de cada película.
- ❤️ Sistema de favoritos utilizando **Closures**.
- 🌎 Cambio de idioma (Español / Inglés).
- 📦 Arquitectura modular con **ECMAScript Modules (ESM)**.
- ⚡ Consumo de servicios asíncronos.
- 🛡️ Manejo resiliente de errores mediante **Promise.allSettled()**.
- 💾 Caché en memoria utilizando **Clausuras (Closures)**.

---

## 🛠️ Tecnologías utilizadas

- HTML5
- CSS3
- JavaScript (ES2022)
- ECMAScript Modules (import / export)
- The Movie Database API (TMDB)

---

## 📁 Estructura del proyecto

```text
movie_explorer/
│
├── index.html
├── styles.css
└── src/
    ├── main.js
    ├── services/
    ├── cache/
    ├── ui/
    └── ...
```

---

## ⚙️ Funcionalidades implementadas

### ✅ Consumo de API

La aplicación consume la API oficial de TMDB para obtener películas populares y realizar búsquedas dinámicas.

### ✅ Promise.allSettled()

Se implementó la carga concurrente de tres servicios simulados:

- Catálogo de películas
- Reseñas de usuarios
- Anuncios promocionales

Aunque los servicios secundarios fallen, el catálogo principal continúa funcionando correctamente.

### ✅ Sistema de Caché

Se desarrolló un sistema de caché privado mediante **Closures**, evitando consultas repetidas cuando el usuario realiza el mismo filtro varias veces.

### ✅ Arquitectura Modular

Toda la aplicación está organizada utilizando **ECMAScript Modules**, separando responsabilidades mediante `import` y `export`.

---

## ▶️ Ejecución

Clonar el repositorio:

```bash
git clone https://github.com/RiquelmeGomez/movie_explorer.git
```

Ingresar al proyecto:

```bash
cd movie_explorer
```

Ejecutar un servidor local (ejemplo):

```bash
npx serve .
```

o utilizar la extensión **Live Server** de Visual Studio Code.

---

## 👨‍💻 Autor

**Riquelme Gómez Mendoza**

Proyecto académico desarrollado como evidencia práctica de programación asíncrona, arquitectura modular y manejo resiliente de promesas utilizando JavaScript.