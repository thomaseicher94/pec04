# AttikStudio — PEC04

**Una nueva mirada al diseño**

Proyecto académico de desarrollo web de un estudio de diseño de mobiliario. AttikStudio presenta su identidad, filosofía, equipo, proyectos de interiorismo y catálogo de piezas mediante una web corporativa que combina diseño visual, navegación e interactividad.

**Autor:** Thomas Eicher · **Actividad:** PEC04

## Objetivos

- Desarrollar una web multipágina con HTML, CSS y JavaScript.
- Aplicar una identidad visual coherente y un diseño responsive.
- Organizar el código mediante HTML semántico y una nomenclatura inspirada en SUIT CSS.
- Incorporar interacciones mediante la manipulación del DOM y la gestión de eventos.
- Presentar un catálogo de mobiliario con fichas individuales, filtros y variantes cromáticas.
- Facilitar la consulta de proyectos y la interacción mediante formularios.

## Tecnologías utilizadas

| Tecnología | Aplicación |
| --- | --- |
| HTML5 | Estructura semántica, navegación, contenidos y formularios. |
| CSS3 | Variables, nesting, Grid, Flexbox, transiciones y media queries. |
| JavaScript | Manipulación del DOM, eventos, filtros, selección de colores, cálculo de importes y formularios. |
| Google Fonts | Space Grotesk y Special Gothic. |
| SVG, JPG y PDF | Identidad gráfica, fotografías, iconos y fichas técnicas. |
| Git | Control de versiones. |
| Mermaid | Documentación de la arquitectura y navegación. |

## Estructura del proyecto

```text
pec04/
├── index.html
├── nosotros.html
├── tienda.html
├── proyectos.html
├── carrito.html
├── politica-de-privacidad.html
├── arco.html
├── bruna.html
├── duna.html
├── lina.html
├── milo.html
├── nara.html
├── riva.html
├── siena.html
├── vela.html
├── css/
│   ├── index.css
│   ├── nosotros.css
│   ├── tienda.css
│   ├── proyectos.css
│   ├── producto.css
│   ├── carrito.css
│   └── politica-de-privacidad.css
├── js/
│   ├── index.js
│   ├── nosotros.js
│   ├── tienda.js
│   ├── proyectos.js
│   ├── producto.js
│   ├── carrito.js
│   └── politica-de-privacidad.js
├── assets/
│   └── Imágenes, iconos, logotipos y fichas técnicas PDF
└── README.md
```

## Páginas y contenidos

| Página | Contenido |
| --- | --- |
| Inicio | Presentación del estudio, filosofía, equipo y contacto. |
| Nosotros | Geometría esencial, diseño sensorial, nuevas perspectivas y formulario de contacto. |
| Tienda | Catálogo de nueve piezas con precios, filtros y variantes de color. |
| Fichas de producto | Descripción, selección de colores, especificaciones técnicas, PDF y productos relacionados. |
| Proyectos | Hotel Bruma, Casa Oliva y Ristorante Lume. |
| Carrito | Selección de piezas, cálculo del importe total y formulario de solicitud. |
| Política de privacidad | Información sobre el tratamiento de datos personales y los derechos del usuario. |

## Mapa de navegación

```mermaid
flowchart TD
    NAV[Cabecera compartida] --> HOME[Inicio]
    NAV --> ABOUT[Nosotros]
    NAV --> SHOP[Tienda]
    NAV --> PROJECTS[Proyectos]
    NAV --> CART[Carrito]
    SHOP --> PRODUCTS[9 fichas de producto]
    PRODUCTS --> PDF[Fichas técnicas PDF]
    PRODUCTS --> RELATED[Productos relacionados]
    ABOUT --> CONTACT[Formulario de contacto]
    CART --> REQUEST[Formulario de solicitud]
    FOOT[Pie de página compartido] --> PRIV[Política de privacidad]
    FOOT --> SOCIAL[Redes sociales]
    FOOT --> NEWS[Newsletter]
```

## Arquitectura web

```mermaid
flowchart LR
    U[Usuario] --> B[Navegador]
    B --> H[HTML]
    H --> C[CSS]
    H --> J[JavaScript]
    H --> A[Assets locales]
    H --> G[Google Fonts]
    J --> D[DOM y eventos]
    A --> I[Fotografías e iconos]
    A --> P[Fichas técnicas PDF]
```

La arquitectura es estática y no requiere frameworks ni compilación. Las páginas se organizan mediante hojas de estilo y scripts específicos. Las nueve fichas de producto comparten `producto.css` y `producto.js`, favoreciendo la reutilización del código y la coherencia visual.

## Identidad visual

| Color | Código |
| --- | --- |
| Burdeos | `#780000` |
| Verde menta | `#E0EEE6` |
| Verde salvia | `#A8CEB9` |

La propuesta combina geometría, líneas divisorias, composición modular y fotografías de mobiliario. Special Gothic se utiliza en los encabezados y Space Grotesk en los textos y elementos de interfaz.

## Metodología CSS

La nomenclatura se inspira en SUIT CSS, diferenciando componentes, descendientes, modificadores y estados:

```css
.Header {}
.Header-nav {}
.Header-aLeft--bold {}
.isVisible {}
.isActive {}
.isHidden {}
.isOpen {}
```

Se utilizan variables CSS para centralizar colores y bordes, CSS nesting para organizar los estilos, Grid para las composiciones principales y Flexbox para la alineación interna. Las unidades relativas, `clamp()` y las media queries permiten adaptar la interfaz a diferentes tamaños de pantalla. La navegación incorpora un menú hamburguesa para pantallas reducidas.

## Interactividad con JavaScript

| Funcionalidad | Implementación |
| --- | --- |
| Menú hamburguesa | Apertura y cierre mediante `classList.toggle()` y actualización de `aria-expanded`. |
| Filtro de productos | Clasificación mediante `data-filter` y `data-category`, mostrando u ocultando las piezas según la categoría seleccionada. |
| Previsualización de colores | Cambio de imagen al pasar el cursor sobre las muestras cromáticas y recuperación de la imagen inicial. |
| Selección de color | Activación de la muestra seleccionada y actualización del nombre del color mediante `data-name`. |
| Cálculo del carrito | Multiplicación del precio por las unidades de cada pieza y presentación del importe total en euros. |
| Formulario de contacto | Captura de los campos, mensaje de confirmación y reinicio del formulario. |
| Formulario de solicitud | Recogida de los datos de contacto y del importe de la selección. |
| Newsletter | Captura del correo electrónico, mensaje de confirmación y reinicio del formulario. |

Los formularios se gestionan en el navegador mediante `preventDefault()`, lectura de valores, mensajes de confirmación y `reset()`.

### Métodos y recursos de JavaScript

- `querySelector()` y `querySelectorAll()`: selección de elementos del DOM.
- `addEventListener()`: gestión de eventos `click`, `mouseover`, `mouseout` y `submit`.
- `forEach()`: recorrido de colecciones de elementos.
- `classList.add()`, `remove()`, `toggle()` y `contains()`: gestión de estados visuales.
- `dataset`: acceso a atributos personalizados.
- `textContent` y `setAttribute()`: actualización de contenido y atributos.
- `parseFloat()`, `parseInt()` y `toLocaleString()`: cálculo y formato del importe.
- `calcularTotal()`: función encargada de calcular el total de la selección.

## Accesibilidad, SEO y rendimiento

- Estructura semántica y jerarquía de encabezados.
- Textos alternativos en imágenes y atributos ARIA en la navegación.
- Metadatos Open Graph para la presentación de las páginas al compartir enlaces.
- Carga diferida de imágenes mediante `loading="lazy"`.
- Diseño responsive, tipografía fluida y unidades relativas.
- Reutilización de estilos y scripts en las fichas de producto.

## Visualización del proyecto

Abrir `index.html` en un navegador o utilizar un servidor local de desarrollo, como Live Server de Visual Studio Code. Mantener la estructura de carpetas para conservar las rutas relativas de los recursos.

## Autoría

Thomas Eicher — PEC04. Proyecto académico AttikStudio.