# Despliegue de HG CAPITAL (sitio estático)

Este proyecto es un sitio web estático (HTML + CSS + JS) listo para desplegar gratis en **Vercel**, **Netlify** o **GitHub Pages**.

## Opción A — Desplegar en Vercel (recomendado)

1. Sube este proyecto a un repositorio en GitHub.
2. Entra en [vercel.com](https://vercel.com), importa el repositorio.
3. Vercel detectará que es un sitio estático y desplegará automáticamente.
4. Tu web estará en `https://tu-proyecto.vercel.app`.

Archivo de configuración incluido: `vercel.json`.

## Opción B — Desplegar en Netlify

1. Sube este proyecto a GitHub.
2. Entra en [netlify.com](https://www.netlify.com), "Add new site" → "Import from Git".
3. Selecciona tu repositorio y desplega.

Archivo de configuración incluido: `netlify.toml`.

## Opción C — GitHub Pages

1. Sube el código a un repositorio en GitHub.
2. Ve a Settings → Pages → Build and deployment source → "Deploy from a branch".
3. Selecciona la rama `main` y la carpeta `/ (root)`.
4. Tu web estará en `https://tuusuario.github.io/tu-repositorio/`.

---

## Ajustes antes de publicar

Edita `index.html` y reemplaza `https://hgcapital.es/` por tu dominio real en:
- `<link rel="canonical" ...>`
- `<meta property="og:url" ...>`
- `<meta property="og:image" ...>` (usa tu dominio + ruta de la imagen)

---

## Estructura del proyecto

```
index.html          # Página principal (home con CTA de licencia)
capturas.html       # Galería de capturas independiente 1
ver_capturas.html   # Galería de capturas independiente 2
script.js           # Lógica del lightbox y del sitio
styles.css          # Estilos
img/                # Miniaturas de rejilla (800px, carga rápida)
img/hd/             # Capturas originales en WebP (1600×1000, ~4.6 MB total)
```
