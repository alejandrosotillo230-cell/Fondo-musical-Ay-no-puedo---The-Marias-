# Fondo musical interactivo

Proyecto estático (Vite) que muestra un fondo animado, burbujas interactivas, un corazón que inicia la canción y un carrusel de frases sincronizadas con la letra.

## Requisitos
- Node.js 18+ (o 20+ recomendado)
- npm (incluido con Node)

## Ejecución
```bash
npm install
npm run dev     # abre http://localhost:5173
npm run build   # genera /dist listo para deploy
npm run preview # sirve la build para validar
```

## Dónde personalizar
- Título y metadatos: `index.html` (`<title>` y `<meta name="description">`).
- Icono: reemplaza `public/img/icon.png` y ajusta `href` si cambias el nombre.
- Fondo: sustituye `public/img/background.gif` (mismo nombre) o edita `background-image` en `src/styles/corazon.css`.
- Audio: coloca tu archivo en `public/media/` y cambia el `src` del `<audio>` en `index.html`.
- Frases al hacer clic: edita el arreglo `frasesDefault` en `src/modules/frases.js`.
- Letras sincronizadas: ajusta la matriz `secuencia` en `src/modules/derecha.js` (texto, color, duración, efectos).

## Estructura
- `src/main.js`: punto de entrada; inicializa partículas, frases y corazón.
- `src/modules/`: lógica separada por feature (`corazon`, `particulas`, `frases`, `derecha`, `app` para estado compartido).
- `src/styles/`: estilos de overlay, textos, corazón y partículas.
- `public/`: activos estáticos sin bundling (imágenes, audio, favicon).

## Notas
- Respeta `prefers-reduced-motion`: si el usuario lo tiene activo, no se generan burbujas flotantes.
- Todo está modularizado para que puedas reutilizar cada pieza en otra página o SPA.
