# Novena de Aguinaldos · Paso a paso

Web mobile-first para rezar la **Novena de Aguinaldos** del 16 al 24 de diciembre: los ocho pasos de cada noche, las nueve consideraciones, los gozos, enlaces a los villancicos en YouTube y una breve historia de la tradición. Funciona sin conexión y se puede instalar en el celular.

**Sitio publicado:** https://vmvanegas.github.io/novena-aguinaldos/

> Proyecto independiente, sin vínculo con Colanta. Los textos se basan en la **Novena Navideña Colanta 2023**; el diseño y las ilustraciones son propios.

## Lo que incluye

- **Portada** con ilustración SVG original del pesebre (María, José y el Niño bajo la estrella, con palmas de cera), estrellas y luces animadas.
- **Guía de la noche**
  - Selector de las 9 noches (16–24 de diciembre). Si hoy cae en temporada, abre directamente el día de hoy.
  - Los ocho pasos se muestran **de uno en uno** como un asistente, cada uno rotulado «Paso N de 8»: señal de la cruz (+ acto de contrición opcional), oración para todos los días con 3 Glorias, consideración del día, oración a la Santísima Virgen con 3 Avemarías, oración a San José con Padrenuestro, Avemaría y Gloria, gozos, oración al Niño Jesús y villancicos. Cada paso incluye un botón para marcarlo como completado. Una barra flotante con **Anterior** y **Siguiente** permite avanzar o retroceder: Siguiente marca el paso actual como completado y muestra el siguiente, y en el último paso dice «Terminar».
  - Oraciones auxiliares desplegables (Padrenuestro, Avemaría, Gloria) para acompañar la oración.
  - Progreso por noche (0–8 pasos) con anillo de avance, guardado en `localStorage`. Celebración con confeti al completar una noche y paso automático a la siguiente.
  - Los **gozos** (12 estrofas con su coro y la aspiración inicial) se leen dentro del paso 6.
- **Villancicos**: los cuatro de la novena Colanta 2023 (*Tutaina*, *Antón*, *A la Nanita Nana* y *Vamos pastores, vamos*) más dos clásicos de diciembre (*Los peces en el río* y *Campana sobre campana*). Cada tarjeta abre el villancico en la lista de YouTube; no se muestran letras en la página.
- **Historia y fuente**: origen de la novena, atribución, enlace al PDF original y nota editorial.
- **PWA**: manifest, iconos, service worker y caché offline. Si el navegador ofrece instalación, aparece el botón «Instalar».
- **Accesibilidad**: HTML semántico, foco visible, foco gestionado al cambiar de paso, diálogos nativos, enlace «Saltar al contenido» y soporte de `prefers-reduced-motion`.

## Stack

- **Vite 6** + **HTML, CSS y JavaScript vanilla** (sin framework): el contenido es estático y el peso se mantiene bajo (~58 KB de JS y ~36 KB de CSS antes de gzip).
- **Fuentes locales** (sin peticiones a terceros): Fraunces (títulos, oraciones y gozos), Manrope (texto) y Caveat (acentos). Subconjunto latino en `src/assets/fonts/`.
- **Ilustración propia** en SVG inline (`src/art/hero-pesebre.svg`), animada con CSS.
- **Contenido centralizado** en `src/data.js`.

## Cómo ejecutarlo

```bash
npm install
npm run dev       # servidor de desarrollo en http://localhost:5173
npm run build     # genera dist/
npm run preview   # sirve la versión de producción en http://localhost:4173
```

El `base` de Vite es relativo (`./`), así que `dist/` se puede publicar en la raíz de un dominio o en un subdirectorio (por ejemplo, GitHub Pages) sin cambiar rutas. El service worker solo se registra en la compilación de producción y necesita `https` o `localhost`.

## Despliegue (GitHub Pages)

El sitio se publica automáticamente con GitHub Actions: cada `push` a `main` instala dependencias (`npm ci`), compila (`npm run build`) y despliega `dist/` en GitHub Pages mediante `.github/workflows/deploy.yml`. No hay que ejecutar nada a mano: basta con hacer push a `main`.

- Repositorio: https://github.com/vmvanegas/novena-aguinaldos
- Sitio: https://vmvanegas.github.io/novena-aguinaldos/
- Pages está configurado con origen **GitHub Actions** (Settings → Pages → Source: GitHub Actions).

## Estructura

```
novena-aguinaldos/
├─ .github/workflows/deploy.yml  # build y despliegue automático en GitHub Pages
├─ index.html                 # marcado semántico, sprite de iconos y diálogo de celebración
├─ public/
│  ├─ favicon.svg
│  ├─ apple-touch-icon.png
│  ├─ icons/                  # 192, 512 y maskable 512
│  ├─ manifest.webmanifest
│  └─ sw.js                   # caché offline
├─ src/
│  ├─ main.js                 # estado, render, interacciones, PWA
│  ├─ data.js                 # oraciones, días, gozos y villancicos
│  ├─ styles.css
│  ├─ art/hero-pesebre.svg
│  └─ assets/fonts/
├─ vite.config.js
└─ package.json
```

## Criterio de contenido

**Orden de la oración.** Se sigue el orden tradicional y el de las secciones del folleto: señal de la cruz → oración para todos los días + 3 Glorias → consideración del día → oración a la Santísima Virgen + 3 Avemarías → oración a San José + Padrenuestro, Avemaría y Gloria → gozos → oración al Niño Jesús → villancicos. Aunque el folleto diagrama a San José en la columna izquierda y a la Virgen en la derecha, aquí la Virgen va primero, como es costumbre.

**Correcciones de digitación.** Se ajustaron errores menores del original y se modernizó la puntuación para leer en voz alta:

| Folleto | Esta edición |
| --- | --- |
| «hecho nombre en las entrañas de una Virgen» | «hecho hombre en las entrañas de una Virgen» |
| «suplicándolos por sus divinos méritos» | «suplicándoos por sus divinos méritos» |
| «ignorancia inconcientes de la infancia» (día 1) | «ignorancia inconscientes de la infancia» |
| «¡Oh raíz sagrada de José…!» (gozo 3) | «¡Oh raíz sagrada de Jesé…!» |
| «¡Ah! ven prontamente para rescatarnos…» (gozo 2) | «¡Ah! ¡Ven prontamente para rescatarnos…» (signo de apertura) |
| «de tí enamorados» (gozo 11) | «de ti enamorados» |
| «¡Vé ante mis ojos…!» (gozo 11) | «¡Ve ante mis ojos…!» («ve» es monosílabo y no lleva tilde) |

También se unificaron los nombres de las oraciones en una sola palabra («Padrenuestro», «Avemaría»), como recomienda la norma académica.

**Ayudas añadidas.** El folleto no imprime el texto de la señal de la cruz, el acto de contrición, el Padrenuestro, el Avemaría ni el Gloria; se incluyen como apoyo. Las tres Glorias al final de la oración al Niño Jesús son costumbre tradicional y así se indica en la guía. El acto de contrición se marca como complemento opcional.

**Títulos temáticos.** Los días 1 a 9 llevan títulos breves («El Verbo junto al Padre», «El sí de María»…) para facilitar la navegación; no aparecen en el folleto.

**Villancicos.** Los cuatro primeros son los del folleto; los dos restantes son clásicos populares añadidos. Cada canción enlaza a su video dentro de la lista de YouTube «Villancicos Infantiles de Navidad» (Canticuentos); la página no reproduce letras.

## Créditos y fuentes

- Textos: [Novena Navideña Colanta 2023 (PDF)](https://colanta.com/wp-content/uploads/Novena-naviden%CC%83a-colanta-2023-1.pdf).
- Tradición: novena atribuida a fray Fernando de Jesús Larrea (siglo XVIII), adaptada por la madre María Ignacia (siglo XIX).
- Diseño, ilustración SVG, iconos y código: propios.
- Tipografías: Fraunces, Manrope y Caveat, bajo SIL Open Font License.
