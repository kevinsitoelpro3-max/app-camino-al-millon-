# Camino al Millón · Oficios

Colección de juegos de oficios publicada con GitHub Pages e instalable como app.

- `index.html`: menú de juegos.
- `vidrieria.html`: Vidriería (cotizar, cortar vidrio, entregar, pagar renta).
- `clasico.html`: el juego original de hacerse millonario (three.js).
- `comun.css` / `comun.js`: estilos, ajustes, ventanas, récords y actualizaciones compartidas.

- **Jugar:** la dirección de GitHub Pages de este repositorio (`https://<usuario>.github.io/<repo>/`).
- **APK de Android:** pestaña *Releases* → `CaminoAlMillon.apk`
  (enlace fijo: `https://github.com/<usuario>/<repo>/releases/latest/download/CaminoAlMillon.apk`).

## Cómo se actualiza

La APK solo abre la página de GitHub Pages. Para publicar un cambio del juego:

1. Edita los archivos del juego (si agregas uno nuevo, súmalo a `FILES` en `sw.js`).
2. **Sube `VERSION` en `sw.js`** (`cam-2` → `cam-3`, …).
3. Haz push a `main`. GitHub Pages publica en 1–2 minutos y los celulares
   reciben la versión nueva la próxima vez que abren el juego.

La APK solo se vuelve a construir (GitHub Actions → *Construir APK de Android*)
cuando cambia la carpeta `android/`.

## Firma de la APK

El flujo usa estos secretos del repositorio si existen: `KEYSTORE_BASE64`,
`KEYSTORE_PASSWORD`, `KEY_ALIAS`, `KEY_PASSWORD`. Sin ellos firma con una llave
de prueba distinta en cada compilación (habría que desinstalar antes de
instalar una APK nueva).
