[README.md](https://github.com/user-attachments/files/37026863/README.md)
# Arcángel: Reivindicación · Práctica de programación

Esta es una portada de prueba dedicada a Reivindicación, independiente del archivo privado de autor.

## Cómo abrirla en tu computadora
1. Extrae el ZIP en una carpeta.
2. Abre `dist/index.html` con Chrome, Edge o Firefox. No necesitas instalar nada.
3. Para editar, abre los archivos con tu editor de código (por ejemplo, VS Code), guarda y recarga el navegador.

## Los tres archivos
- **index.html**: coloca las imágenes en capas, el título, el botón y el menú provisional.
- **estilos.css**: tamaño, posición, orden de atrás a delante y animación. Busca las reglas `.gabriel`, `.julieth`, `.itzel`, `.matthew`, etc.
- **portada.js**: reproduce/omite la animación y pasa de la portada al menú. No hay dependencias externas.

Ejemplo en CSS: `--alto: 83;` cambia el tamaño, `--izquierda: 0%;` mueve el elemento a derecha/izquierda, `--espera: .45s;` determina cuándo aparece y `--orden: 30;` determina si está delante o detrás. Prueba un cambio a la vez y recarga.

Los PNG originales están en `dist/assets/`. La web usa copias WebP más ligeras que conservan la transparencia; ambas están incluidas. En escritorio la ciudad llena la ventana; el título está centrado arriba y ENTRAR centrado abajo. En móvil las mismas capas se reorganizan verticalmente para aprovechar toda la pantalla.

La animación se reproduce en la primera visita; el botón Repetir entrada permite volver a verla. La opción Omitir animación evita tener que esperar.

El movimiento ambiental se activa por defecto: la ciudad permanece fija; cada personaje se desplaza unos pocos píxeles y vuelve suavemente a su posición inicial, en un ciclo continuo. Puedes ajustar --deriva-x, --deriva-y (distancia de desplazamiento) y --ciclo (segundos de ida y vuelta) en estilos.css. El visitante puede apagar el bucle sin perder la composición; se respeta la preferencia de reducir animaciones del dispositivo.

## Versión 6 — Menú interactivo
La portada se conserva. Las cuatro secciones principales (Historia, Personajes, Ciudades y La Organización) cambian el índice lateral. Seleccionar una opción lateral solo la marca: no se muestra ningún contenido. El área central queda libre.

- HTML: véase el bloque "Menú v6".
- CSS: sección 6 del archivo estilos.css, incluidos estados activos, iconos y adaptación a pantallas.
- JavaScript: objeto secciones y funciones mostrarSeccion/marcarSubseccion, al final de portada.js; la lista de capítulos de prueba puede editarse en capitulos.
- La lista de Historia se desplaza sin mover la cabecera. Mapa general y fichas aún no se implementan. Los nombres y numeración de capítulos son de práctica y se completarán con el índice real.
- Se conserva el emblema oficial de la Organización como PNG (08_Organizacion.png) y se colorea con una máscara CSS.
