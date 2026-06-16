# Landing institucional en React

Base simple para una landing page institucional hecha con React + Vite.

## Requisitos

- Node.js 18 o superior
- npm

## Correr en local

```bash
npm install
npm run dev
```

Abrí el navegador en la URL que muestra la terminal. Por defecto suele ser:

```txt
http://localhost:5173
```

## Generar versión productiva

```bash
npm run build
```

El sitio estático queda en la carpeta:

```txt
dist/
```

## Previsualizar build productivo

```bash
npm run preview
```

## Editar contenido

El texto principal, enlaces, datos de contacto y galería están en:

```txt
src/data/siteContent.js
```

## Reemplazar imágenes

Las imágenes de ejemplo están en:

```txt
public/images/
```

Podés reemplazarlas por archivos `.jpg`, `.png` o `.webp`. Luego actualizá las rutas en `src/data/siteContent.js`.

## Deploy recomendado

Para una landing estática, podés usar Cloudflare Pages, Netlify, Vercel o GitHub Pages. El comando de build es:

```bash
npm run build
```

Y la carpeta de publicación es:

```txt
dist
```
