# Novena de Aguinaldos · Paso a paso

Web mobile-first para rezar la **Novena de Aguinaldos** del 16 al 24 de diciembre: guía interactiva noche por noche, las nueve consideraciones, los gozos, los villancicos y una breve historia de la tradición. Funciona sin conexión y se puede instalar en el celular.

**Sitio publicado:** https://vmvanegas.github.io/novena-aguinaldos/

> Proyecto independiente, sin vínculo con Colanta. Los textos se basan en la **Novena Navideña Colanta 2023**; el diseño y las ilustraciones son propios.

## Lo que incluye

- **Portada** con ilustración SVG original del pesebre (María, José y el Niño bajo la estrella, con palmas de cera), estrellas y luces animadas.
- **El orden, paso a paso**: ocho tarjetas que explican la estructura y llevan directo a cada paso de la guía.
- **Guía interactiva**
  - Selector de las 9 noches (16–24 de diciembre). Si hoy cae en temporada, abre directamente el día de hoy.
  - **Asistente paso a paso**: una pantalla por paso, con barra inferior fija (Anterior / Siguiente), indicador de pasos numerado, deslizamiento lateral y flechas del teclado. Al pulsar Siguiente se marca el paso como completado. Incluye el modo «Ver toda la noche» para leer los ocho pasos seguidos: señal de la cruz (+ acto de contrición opcional), oración para todos los días con 3 Glorias, consideración del día, oración a la Santísima Virgen con 3 Avemarías, oración a San José con Padrenuestro, Avemaría y Gloria, gozos, oración al Niño Jesús y villancicos.
  - Oraciones auxiliares desplegables (Padrenuestro, Avemaría, Gloria) para acompañar la oración.
  - Progreso por noche (0–8 pasos) con anillo de avance, guardado en `localStorage`; se recuerda el último paso visto de cada noche. Celebración con confeti al completar una noche y paso automático a la siguiente.
- **Gozos**: las 12 estrofas con su coro, tarjeta con la aspiración inicial y guía de uso (uno lee, todos responden).
- **Villancicos**: los cuatro de la novena Colanta 2023 (*Tutaina*, *Antón*, *A la Nanita Nana* y *Vamos pastores, vamos*) más dos clásicos de diciembre (*Los peces en el río* y *Campana sobre campana*). Buscador sin acentos, letra en un panel a tamaño grande con control de tamaño de letra y navegación entre canciones.
- **Historia y fuente**: origen de la novena, atribución, enlace al PDF original y nota editorial.
- **PWA**: manifest, iconos, service worker y caché offline. Si el navegador ofrece instalación, aparece el botón «Instalar».
- **Accesibilidad**: HTML semántico, foco visible, foco gestionado al cambiar de paso, diálogos nativos, enlace «Saltar al contenido» y soporte de `prefers-reduced-motion`.

## Stack

- **Vite 6** + **HTML, CSS y JavaScript vanilla** (sin framework): el contenido es estático y el peso se mantiene bajo (~70 KB de JS y ~49 KB de CSS antes de gzip).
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
├─ index.html                 # marcado semántico, sprite de iconos y diálogos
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
| «cuales son tus sueños» (*A la Nanita Nana*) | «¿Cuáles son tus sueños?» |
| «de tí enamorados» (gozo 11) | «de ti enamorados» |

**Ayudas añadidas.** El folleto no imprime el texto de la señal de la cruz, el acto de contrición, el Padrenuestro, el Avemaría ni el Gloria; se incluyen como apoyo. Las tres Glorias al final de la oración al Niño Jesús son costumbre tradicional y así se indica en la guía. El acto de contrición se marca como complemento opcional.

**Títulos temáticos.** Los días 1 a 9 llevan títulos breves («El Verbo junto al Padre», «El sí de María»…) para facilitar la navegación; no aparecen en el folleto.

**Villancicos.** Los cuatro primeros son los del folleto (con puntuación y alguna forma depurada, p. ej. «Le diré que me perdone»). Los dos restantes son clásicos populares añadidos. «El burrito sabanero», «Volvió Juanita», «Navidad negra», «Niño del alma», «Noche de paz» y «El tamborilero» se mencionan como sugerencias en la franja final, sin letra.

## Créditos y fuentes

- Textos: [Novena Navideña Colanta 2023 (PDF)](https://colanta.com/wp-content/uploads/Novena-naviden%CC%83a-colanta-2023-1.pdf).
- Tradición: novena atribuida a fray Fernando de Jesús Larrea (siglo XVIII), adaptada por la madre María Ignacia (siglo XIX).
- Diseño, ilustración SVG, iconos y código: propios.
- Tipografías: Fraunces, Manrope y Caveat, bajo SIL Open Font License.
