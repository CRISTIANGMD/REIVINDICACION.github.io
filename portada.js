/* Arcángel: Reivindicación. Control sencillo de una portada por capas.
   CSS se encarga del movimiento. JS decide cuándo empieza o termina. */
const portada = document.querySelector('#portada');
const menu = document.querySelector('#menu');
const entrar = document.querySelector('#entrar');
const repetir = document.querySelector('#repetir');
const volver = document.querySelector('#volver');
const ambiente = document.querySelector('#ambiente');
const arteEntrar = document.querySelector('#arte-entrar');
const sinMovimiento = matchMedia('(prefers-reduced-motion: reduce)');
const clave = 'arcangel-portada-v1-vista';
let temporizador;
let animando = false;
function yaVista() { try { return localStorage.getItem(clave) === 'si'; } catch { return false; } }
function recordar() { try { localStorage.setItem(clave, 'si'); } catch {} }

function finalizarEntrada() {
  clearTimeout(temporizador);
  portada.classList.remove('esperando', 'animando');
  animando = false;
  repetir.textContent = 'Repetir entrada';
  recordar();
}
function iniciarEntrada() {
  if (sinMovimiento.matches) return finalizarEntrada();
  clearTimeout(temporizador);
  portada.classList.remove('esperando', 'animando');
  void portada.offsetWidth; // Reinicia las animaciones CSS.
  portada.classList.add('animando');
  animando = true;
  repetir.textContent = 'Omitir animación';
  // Este valor coincide con el fin de la animación del título (2,5 + 0,6 s).
  temporizador = setTimeout(finalizarEntrada, 3200);
}
ambiente.addEventListener('click', () => {
  if (sinMovimiento.matches) return;
  const activo = !portada.classList.contains('ambiente');
  definirAmbiente(activo);
  try { localStorage.setItem('arcangel-ambiente', activo ? 'si' : 'no'); } catch {}
});
function definirAmbiente(activo) {
  portada.classList.toggle('ambiente', activo);
  ambiente.setAttribute('aria-pressed', String(activo));
  ambiente.textContent = 'Movimiento: ' + (activo ? 'sí' : 'no');
}
function actualizarPreferenciaMovimiento() {
  ambiente.disabled = sinMovimiento.matches;
  if (sinMovimiento.matches) {
    definirAmbiente(false);
    finalizarEntrada();
  } else {
    let activo = true;
    try { activo = localStorage.getItem('arcangel-ambiente') !== 'no'; } catch {}
    definirAmbiente(activo);
  }
}
repetir.addEventListener('click', () => animando ? finalizarEntrada() : iniciarEntrada());
entrar.addEventListener('click', () => {
  finalizarEntrada();
  portada.hidden = true;
  menu.hidden = false;
  document.querySelector('#titulo-menu').focus();
});
volver.addEventListener('click', () => { menu.hidden = true; portada.hidden = false; entrar.focus(); });

/* Menú de práctica v6
   Cada entrada tiene una clave, un nombre y un icono. El contenido se añadirá después.
   Los capítulos 1–13 y los intermedios incluidos sirven para probar el desplazamiento. */
const capitulos = ['1','2','3','3.5','4','5','6','7','8','9','10','11','12','12.5','13','13.5'];
const secciones = {
  historia: {
    nombre: 'Historia',
    opciones: [
      { id: 'resumen', texto: 'Sinopsis', icono: 'documento' },
      { id: 'dedicatoria', texto: 'Dedicatoria', icono: 'pluma' },
      { id: 'prologo', texto: 'Prólogo', icono: 'libro' },
      { separador: true },
      ...capitulos.map(n => ({ id: 'capitulo-' + n, texto: 'Capítulo ' + n, icono: 'capitulo', numero: n })),
      { separador: true },
      { id: 'epilogo', texto: 'Epílogo', icono: 'libro' },
      { id: 'nota-autor', texto: 'Nota del autor', icono: 'pluma' },
      { id: 'agradecimientos', texto: 'Agradecimientos', icono: 'corazon' }
    ]
  },
  personajes: {
    nombre: 'Personajes',
    opciones: [
      { id: 'protagonistas', texto: 'Protagonistas', icono: 'personas' },
      { id: 'aliados', texto: 'Aliados', icono: 'alianza' },
      { id: 'antagonistas', texto: 'Antagonistas', icono: 'corona' },
      { id: 'extras', texto: 'Extras', icono: 'estrella' },
      { id: 'galeria', texto: 'Galería', icono: 'imagen' }
    ]
  },
  ciudades: {
    nombre: 'Ciudades',
    opciones: [
      { id: 'mapa', texto: 'Mapa general', icono: 'mapa' },
      { id: 'elymnias', texto: 'Elymnias', icono: 'capital' },
      { id: 'draxville', texto: 'Draxville', icono: 'edificios' },
      { id: 'althem', texto: 'Althem', icono: 'torre' },
      { id: 'novalyx', texto: 'Novalyx', icono: 'puente' },
      { id: 'duxem', texto: 'Duxem', icono: 'arco' }
    ]
  },
  organizacion: {
    nombre: 'La Organización',
    opciones: [
      { id: 'identidad', texto: 'Identidad', icono: 'identidad' },
      { id: 'mision', texto: 'Misión', icono: 'objetivo' },
      { separador: true },
      { id: 'primera', texto: 'Primera categoría', icono: 'insignia', numero: 'I' },
      { id: 'segunda', texto: 'Segunda categoría', icono: 'insignia', numero: 'II' },
      { id: 'tercera', texto: 'Tercera categoría', icono: 'insignia', numero: 'III' },
      { id: 'extraoficiales', texto: 'Extraoficiales', icono: 'extraoficial' }
    ]
  }
};

// Pequeños iconos de línea. Se dibujan con SVG, sin descargar bibliotecas externas.
const trazos = {
  documento: '<path d="M6 2h9l5 5v15H6zM15 2v6h5M9 12h8M9 16h8"/>',
  pluma: '<path d="M3 21 16 8M6 18C2 9 11 2 22 2c-1 10-8 18-16 16ZM10 14l4 1"/>',
  libro: '<path d="M12 5C8 2 4 2 2 4v15c4-2 7-1 10 2 3-3 6-4 10-2V4c-2-2-6-2-10 1Zm0 0v16"/>',
  corazon: '<path d="M12 21 3 12C-1 7 5 1 9 5l3 3 3-3c4-4 10 2 6 7Z"/>',
  personas: '<path d="M2 22v-3c0-3 4-4 6-6-2-2-3-4-3-6a5 5 0 0 1 10 0c0 2-1 4-3 6 2 2 6 3 6 6v3M16 3c4 0 6 3 6 6s-1 4-3 5c1 1 4 2 4 5v3"/>',
  alianza: '<path d="m2 9 5-5 5 3 5-3 5 5-3 7-7 5-7-6zM7 12l5-5 5 5m-8 4 3 3m0-5 4 4"/>',
  corona: '<path d="m2 6 5 6 5-9 5 9 5-6-2 14H4ZM5 17h14"/>',
  estrella: '<path d="m12 2 3 7 7 1-5 5 1 7-6-4-6 4 1-7-5-5 7-1Z"/>',
  imagen: '<rect x="2" y="3" width="20" height="18" rx="1"/><circle cx="8" cy="8" r="2"/><path d="m3 17 6-6 5 5 3-3 5 5"/>',
  mapa: '<path d="m2 5 7-3 6 3 7-3v17l-7 3-6-3-7 3zM9 2v17m6-14v17"/>',
  capital: '<path d="M2 22h20M3 22v-7h5v7M8 22V9h5v13M13 22V4h4v18m-2-18V1m2 21v-9h4v9"/>',
  edificios: '<path d="M2 22V13h6v9M8 22V3h9v19M17 22V10h5v12M11 7h3m-3 4h3m-3 4h3m-3 4h3m-11-2h2m15-3h2"/>',
  torre: '<path d="M2 22V14h6v8M8 22V8h8v14M16 22v-8h6v8M8 8l4-5 4 5m-4-5V1M10 12h4m-2 4v6"/>',
  puente: '<path d="M2 21V14L22 4v17H2Zm0-4L22 7M9 11v10M16 7v14"/>',
  arco: '<path d="M2 22V4h20v18M6 22V12a6 6 0 0 1 12 0v10M1 4h22M5 1h14"/>',
  identidad: '<rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="9" cy="9" r="2.5"/><path d="M5 16c1-4 7-4 8 0m2-8h3m-3 4h3m-3 4h3"/>',
  objetivo: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/>',
  extraoficial: '<path d="m4 3 16 0v12l-8 7-8-7Z" stroke-dasharray="2 2"/>'
};
function crearIcono(opcion) {
  const ns = 'http://www.w3.org/2000/svg';
  const icono = document.createElementNS(ns, 'svg');
  icono.setAttribute('viewBox', '0 0 24 24');
  icono.setAttribute('aria-hidden', 'true');
  icono.setAttribute('class', 'icono-lateral');
  if (opcion.icono === 'capitulo' || opcion.icono === 'insignia') {
    const forma = opcion.icono === 'capitulo'
      ? '<path d="M4 2h12l4 4v16H4Z M16 2v5h4"/>'
      : '<path d="M3 3h18v12l-9 7-9-7Z"/>';
    // numero se obtiene únicamente del listado local de esta página.
    const tam = String(opcion.numero).length > 2 ? '6.5' : '9';
    icono.innerHTML = forma + '<text x="12" y="16" text-anchor="middle" font-size="' + tam + '" fill="currentColor" stroke="none">' + opcion.numero + '</text>';
  } else {
    icono.innerHTML = trazos[opcion.icono] || trazos.documento;
  }
  return icono;
}

const opcionesPrincipales = [...document.querySelectorAll('.opcion-principal')];
const menuLateral = document.querySelector('#menu-lateral');
const listaLateral = document.querySelector('#lista-lateral');
// Estado de navegación: recordar temporalmente la selección en cada sección.
const seleccion = {};
let seccionActiva = 'historia';

function marcarSubseccion(id) {
  if (seccionActiva === 'historia' && id === 'capitulo-1') {
    const selector = document.querySelector('#subseccion-movil');
    if (selector) selector.value = seleccion.historia || 'resumen';
    window.abrirLectorCapitulo();
    return;
  }
  seleccion[seccionActiva] = id;
  listaLateral.querySelectorAll('button').forEach(boton => {
    if (boton.dataset.subseccion === id) boton.setAttribute('aria-current', 'true');
    else boton.removeAttribute('aria-current');
  });
  // Fondos de ciudades independientes
  const fondosCiudad = {
    elymnias: 'Elymnias_fondo.webp',
    draxville: 'Draxville_fondo.webp',
    althem: 'Althem_fondo.webp',
    novalyx: 'Novalyx_fondo.webp',
    duxem: 'Duxem_fondo.webp'
  };

  for (const [ciudad, archivo] of Object.entries(fondosCiudad)) {
    let capa = menu.querySelector(`[data-fondo-ciudad="${ciudad}"]`);
    if (!capa) {
      capa = document.createElement('div');
      capa.className = 'capa-fondo-ciudad';
      capa.dataset.fondoCiudad = ciudad;
      capa.style.setProperty('--imagen-ciudad', `url("assets/ciudades/${archivo}")`);
      menu.prepend(capa);
    }
    capa.classList.toggle('activa',
      seccionActiva === 'ciudades' && id === ciudad);
  }
  // Mapa general
  const panelMapa = document.querySelector('#panel-mapa');
  panelMapa.hidden = !(seccionActiva === 'ciudades' && id === 'mapa');
  // Ficha de ciudad
const panelCiudad = document.querySelector('#panel-ciudad');
const fichaCiudad = document.querySelector('#ficha-ciudad');
const datosCiudad = seccionActiva === 'ciudades'
  ? contenidoCiudades[id]
  : null;

panelCiudad.hidden = !datosCiudad;

if (datosCiudad) {
  fichaCiudad.innerHTML = `
    <h2>${datosCiudad.titulo}</h2>
    <div class="subtitulo-ciudad">${datosCiudad.subtitulo}</div>
    <p>${datosCiudad.descripcion}</p>

    <h3>Gobierno y organización</h3>
    <p>${datosCiudad.gobierno}</p>

    <h3>Personajes vinculados</h3>
    ${datosCiudad.personajes.map(personaje => `
      <div class="personaje-ciudad">
        <strong>${personaje.nombre}</strong>
        <p>${personaje.descripcion}</p>
      </div>
    `).join('')}

    <h3>Tour por la ciudad</h3>
    <p>${datosCiudad.tour.descripcion}</p>
    <button class="tour-ciudad" type="button">
      <img src="${datosCiudad.tour.imagen}" alt="Panorámica de ${datosCiudad.titulo}">
      <span>Explorar ${datosCiudad.titulo} →</span>
    </button>
  `;
  panelCiudad.scrollTop = 0;
} else {
  fichaCiudad.replaceChildren();
}
  // Historia
  const panel = document.querySelector('#panel-lectura');
  const contenido = seccionActiva === 'historia' && typeof contenidoHistoria !== 'undefined'
    ? contenidoHistoria[id]
    : null;

  if (contenido) {
    document.querySelector('#titulo-lectura').textContent = contenido.titulo;
    const texto = document.querySelector('#texto-lectura');
    texto.textContent = contenido.texto;
    panel.hidden = false;
    texto.scrollTop = 0;
  } else {
    panel.hidden = true;
  }

  // Personajes
  const panelPersonajes = document.querySelector('#panel-personajes');
  const tarjetas = document.querySelector('#tarjetas-personajes');
  const lista = seccionActiva === 'personajes' && typeof contenidoPersonajes !== 'undefined'
    ? (contenidoPersonajes[id] || [])
    : [];

  tarjetas.replaceChildren();
  panelPersonajes.hidden = lista.length === 0;

  lista.forEach(personaje => {
    const tarjeta = document.createElement('button');
    tarjeta.className = 'tarjeta-personaje';
    tarjeta.type = 'button';
    tarjeta.setAttribute('aria-label', personaje.nombre);

    const retrato = document.createElement('img');
    retrato.className = 'retrato-personaje';
    retrato.src = personaje.retrato;
    retrato.alt = personaje.nombre;

    const marco = document.createElement('img');
    marco.className = 'marco-personaje';
    marco.src = personaje.marco;
    marco.alt = '';

    tarjeta.append(retrato, marco);
    tarjetas.append(tarjeta);
  });
}

function mostrarSeccion(clave) {
  const seccion = secciones[clave];
  if (!seccion) return;
  seccionActiva = clave;
  opcionesPrincipales.forEach(boton => {
    boton.setAttribute('aria-pressed', String(boton.dataset.seccion === clave));
  });
  menuLateral.setAttribute('aria-label', 'Opciones de ' + seccion.nombre);
  listaLateral.replaceChildren();
  seccion.opciones.forEach(opcion => {
    const li = document.createElement('li');
    if (opcion.separador) {
      li.className = 'separador-lateral';
      li.setAttribute('aria-hidden', 'true');
    } else {
      const boton = document.createElement('button');
      boton.type = 'button';
      boton.className = 'opcion-lateral';
      boton.dataset.subseccion = opcion.id;
      boton.append(crearIcono(opcion));
      const texto = document.createElement('span');
      texto.textContent = opcion.texto;
      boton.append(texto);
      boton.addEventListener('click', () => marcarSubseccion(opcion.id));
      li.append(boton);
    }
    listaLateral.append(li);
  });
  const primera = seccion.opciones.find(o => !o.separador);
  marcarSubseccion(seleccion[clave] || primera.id);
  menuLateral.scrollTop = 0;
  const activo = listaLateral.querySelector('[aria-current="true"]');
  if (activo && activo.offsetTop > menuLateral.clientHeight) activo.scrollIntoView({ block: 'nearest' });
}

opcionesPrincipales.forEach(boton => {
  boton.addEventListener('click', () => mostrarSeccion(boton.dataset.seccion));
});
mostrarSeccion('historia');

arteEntrar.addEventListener('error', () => entrar.classList.add('sin-imagen'));
if (arteEntrar.complete && !arteEntrar.naturalWidth) entrar.classList.add('sin-imagen');

// Animación de entrada al cargar
if (!sinMovimiento.matches) {
  portada.classList.add('esperando');
  const imagenes = Array.from(portada.querySelectorAll('img'));
  const carga = Promise.allSettled(imagenes.map(img => img.decode ? img.decode() : Promise.resolve()));
  Promise.race([carga, new Promise(resolve => setTimeout(resolve, 1800))]).then(iniciarEntrada);
} else finalizarEntrada();
actualizarPreferenciaMovimiento();
sinMovimiento.addEventListener?.('change', actualizarPreferenciaMovimiento);
// Controles de zoom del mapa
(() => {
  const visor = document.querySelector('#visor-mapa');
  const lienzo = document.querySelector('#lienzo-mapa');
  const imagen = document.querySelector('#imagen-mapa');
  const menos = document.querySelector('#mapa-menos');
  const mas = document.querySelector('#mapa-mas');
  const reiniciar = document.querySelector('#mapa-restablecer');
  if (!visor || !lienzo || !imagen || !menos || !mas || !reiniciar) return;

  let zoom = 1;
  const maximo = 3;

  function actualizarMapa() {
    if (!visor.clientWidth || !visor.clientHeight || !imagen.naturalWidth) return;

    const x = (visor.scrollLeft + visor.clientWidth / 2) / Math.max(1, visor.scrollWidth);
    const y = (visor.scrollTop + visor.clientHeight / 2) / Math.max(1, visor.scrollHeight);
    const proporcion = imagen.naturalWidth / imagen.naturalHeight;
    const panel = visor.parentElement;
    const base = Math.min(panel.clientWidth, panel.clientHeight * proporcion);
    const ancho = base * zoom;
    const alto = ancho / proporcion;

    imagen.style.width = ancho + 'px';
    lienzo.style.width = Math.max(panel.clientWidth, ancho) + 'px';
    lienzo.style.height = Math.max(panel.clientHeight, alto) + 'px';

    visor.scrollLeft = x * visor.scrollWidth - visor.clientWidth / 2;
    visor.scrollTop = y * visor.scrollHeight - visor.clientHeight / 2;
    menos.disabled = zoom <= 1;
    mas.disabled = zoom >= maximo;
  }

  mas.addEventListener('click', () => {
    zoom = Math.min(maximo, zoom + 0.25);
    actualizarMapa();
  });
  menos.addEventListener('click', () => {
    zoom = Math.max(1, zoom - 0.25);
    actualizarMapa();
  });
  reiniciar.addEventListener('click', () => {
    zoom = 1;
    actualizarMapa();
    visor.scrollTo(0, 0);
  });

  imagen.addEventListener('load', actualizarMapa);
  new ResizeObserver(actualizarMapa).observe(visor.parentElement);
  actualizarMapa();
})();
;(() => {
  const botones = [
    document.getElementById('musica'),
    document.getElementById('musica-menu')
  ].filter(Boolean);
  const audio = document.getElementById('audio-portada');
  if (!botones.length || !audio) return;
  audio.volume = 0.25;

  const actualizar = () => {
    const activo = !audio.paused;
    botones.forEach(boton => {
      boton.textContent = activo ? 'Música: sí' : 'Música: no';
      boton.setAttribute('aria-pressed', activo);
    });
  };
  audio.addEventListener('play', actualizar);
  audio.addEventListener('pause', actualizar);
  botones.forEach(boton => {
    boton.addEventListener('click', async () => {
      if (audio.paused) {
        try { await audio.play(); }
        catch (error) { console.warn(error); }
      } else {
        audio.pause();
      }
      actualizar();
    });
  });
  actualizar();
})();
// Arrastrar mapa con el mouse
;(() => {
  const visor = document.querySelector('#visor-mapa');
  if (!visor) return;

  let inicio = null;

  visor.addEventListener('pointerdown', e => {
    if (e.pointerType !== 'mouse' || e.button !== 0) return;
    e.preventDefault();
    inicio = {
      x: e.clientX, y: e.clientY,
      left: visor.scrollLeft, top: visor.scrollTop
    };
    visor.setPointerCapture(e.pointerId);
    visor.classList.add('arrastrando');
  });

  visor.addEventListener('pointermove', e => {
    if (!inicio) return;
    visor.scrollLeft = inicio.left - (e.clientX - inicio.x);
    visor.scrollTop = inicio.top - (e.clientY - inicio.y);
  });

  function terminar() {
    inicio = null;
    visor.classList.remove('arrastrando');
  }
  visor.addEventListener('pointerup', terminar);
  visor.addEventListener('pointercancel', terminar);
  visor.addEventListener('lostpointercapture', terminar);
  visor.addEventListener('dragstart', e => e.preventDefault());
})();
// Pantalla completa de toda la web
;(() => {
  const botones = document.querySelectorAll('.pantalla-completa');
  const entrar = 'M9 3H3V9 M15 3H21V9 M21 15V21H15 M9 21H3V15';
  const salir = 'M3 9H9V3 M15 3V9H21 M21 15H15V21 M9 21V15H3';

  function actualizar() {
    const activa = Boolean(document.fullscreenElement);
    const titulo = activa ? 'Salir de pantalla completa' : 'Pantalla completa';
    botones.forEach(boton => {
      boton.innerHTML = `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="${activa ? salir : entrar}"/></svg>`;
      boton.title = titulo;
      boton.setAttribute('aria-label', titulo);
      boton.setAttribute('aria-pressed', activa);
    });
  }

  botones.forEach(boton => {
    boton.addEventListener('click', async () => {
      try {
        if (document.fullscreenElement) {
          await document.exitFullscreen();
        } else {
          await document.documentElement.requestFullscreen();
        }
      } catch (error) {
        console.warn(error);
      }
    });
  });

  document.addEventListener('fullscreenchange', actualizar);
  actualizar();
})();
// Tour de Elymnias
const tourElymnias = (() => {
  const panel = document.querySelector('#tour-elymnias');
  const fondo = document.querySelector('#fondo-tour');
  const nombre = document.querySelector('#nombre-parada');
  const botonHora = document.querySelector('#cambiar-hora-tour');
  const base = 'assets/ciudades/elymnias/';
  const audioTour = document.querySelector('#audio-tour');
const audioMenu = document.querySelector('#audio-portada');
const botonMusicaTour = document.querySelector('#musica-tour');
let reanudarMusicaTour = false;

audioTour.volume = 0.2;

function actualizarMusicaTour() {
  const activo = !audioTour.paused;
  botonMusicaTour.textContent = activo ? 'Música: sí' : 'Música: no';
  botonMusicaTour.setAttribute('aria-pressed', activo);
}

audioTour.addEventListener('play', actualizarMusicaTour);
audioTour.addEventListener('pause', actualizarMusicaTour);

botonMusicaTour.addEventListener('click', () => {
  if (audioTour.paused) {
    audioTour.play().catch(console.warn);
  } else {
    audioTour.pause();
  }
});

  const paradas = [
    ['00', 'Punto de partida', 'inicio'],
    ['01', 'El valle', 'valle'],
    ['02', 'Las afueras', 'afueras'],
    ['03', 'Entrada', 'entrada'],
    ['04', 'La estación', 'estacion'],
    ['05', 'Le Deux Visages', 'le-deux-visages'],
    ['06', 'El mirador', 'mirador'],
    ['07', 'El lago', 'lago'],
    ['08', 'Boulevard', 'boulevard']
  ];
const descripcionesGuia = [
  'Bienvenidos a Elymnias, la ciudad de la paz. Desde esta terraza podemos observar el lago y las montañas que rodean la ciudad. ¡Comencemos el recorrido!',
  'Antes de entrar en la ciudad, detengámonos un momento en el valle. Desde aquí se aprecia gran parte de Elymnias y su entorno natural.',
  'Nos encontramos en las afueras de Elymnias. Observen cómo las granjas y los campos dan paso, poco a poco, a los edificios de la ciudad.',
  'Hemos llegado a la entrada de Elymnias. El mensaje que nos recibe resume uno de los ideales de la ciudad: un mañana más brillante.',
  'Esta es la estación de Elymnias, uno de sus principales puntos de llegada y partida. Desde aquí podremos continuar hacia el interior de la ciudad.',
  'Hagamos una pausa en Le Deux Visages. Sus mesas y su acogedor ambiente invitan a disfrutar de una comida sin prisas.',
  'Llegamos al mirador. Tómense un momento para observar el paisaje: desde aquí se aprecia la extensión del lago y la ciudad.',
  'Ahora estamos junto al lago. Este es un lugar ideal para detenerse, caminar un rato y disfrutar de la tranquilidad del entorno.',
  'Terminamos nuestro recorrido en el bulevar. Entre cafeterías, comercios y paseos junto al agua, podrán conocer la vida cotidiana de Elymnias. ¡Gracias por acompañarnos!'
];
  let hora = 'noche';
  let actual = 0;
  const capaTransicion = document.querySelector('#fondo-tour-transicion');
let versionTransicion = 0;
let animacionTour = null;

function cancelarTransicion() {
  versionTransicion++;
  animacionTour?.cancel();
  animacionTour = null;
  capaTransicion.hidden = true;
}

async function cambiarParadaGradual(indice) {
  if (indice < 0 || indice >= paradas.length || indice === actual) return;

  cancelarTransicion();
  const version = versionTransicion;
  const [numero, , archivo] = paradas[indice];
  const sufijo = indice === 0 ? '-' + hora : '';
  const nueva = new Image();
  nueva.src = `${base}${hora}/${numero}-${archivo}${sufijo}.webp`;

  try {
    await nueva.decode();
  } catch {
    if (version === versionTransicion) mostrarParada(indice);
    return;
  }

  if (version !== versionTransicion) return;

  if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
    mostrarParada(indice);
    return;
  }

  capaTransicion.src = fondo.src;
  capaTransicion.hidden = false;
  mostrarParada(indice, true);

  const efecto = capaTransicion.animate(
    [{ opacity: 1 }, { opacity: 0 }],
    { duration: 900, easing: 'ease-in-out', fill: 'forwards' }
  );
  animacionTour = efecto;
  efecto.onfinish = () => {
    if (version !== versionTransicion) return;
    capaTransicion.hidden = true;
    efecto.cancel();
    animacionTour = null;
  };
}

  function mostrarParada(indice, gradual = false) {
  if (!gradual) cancelarTransicion();
    actual = indice;
    const [numero, titulo, archivo] = paradas[indice];
    const sufijo = indice === 0 ? '-' + hora : '';
    fondo.src = `${base}${hora}/${numero}-${archivo}${sufijo}.webp`;
    fondo.alt = titulo;
    nombre.textContent = titulo;
    document.querySelector('#descripcion-guia').textContent = descripcionesGuia[indice];
    document.querySelector('#parada-anterior').disabled = indice === 0;
document.querySelector('#parada-siguiente').disabled = indice === paradas.length - 1;
    botonHora.textContent = hora === 'noche' ? 'Noche' : 'Día';
  }

  function abrir() {
    hora = 'noche';
    mostrarParada(0);
    panel.hidden = false;
    reanudarMusicaTour = !audioMenu.paused;
audioMenu.pause();
if (reanudarMusicaTour) {
  audioTour.play().catch(console.warn);
}
    document.querySelector('#salir-tour').focus();
  }

  function cerrar() {
    cancelarTransicion();
    audioTour.pause();
if (reanudarMusicaTour) {
  audioMenu.play().catch(console.warn);
}
reanudarMusicaTour = false;
    panel.hidden = true;
    document.querySelector('#ficha-ciudad .tour-ciudad')?.focus();
  }

  document.addEventListener('click', evento => {
    if (evento.target.closest('.tour-ciudad') &&
        seccionActiva === 'ciudades' &&
        seleccion.ciudades === 'elymnias') {
      abrir();
    }
  });

  botonHora.addEventListener('click', () => {
    hora = hora === 'noche' ? 'dia' : 'noche';
    mostrarParada(actual);
  });

  document.querySelector('#salir-tour').addEventListener('click', cerrar);
  document.querySelector('#parada-anterior').addEventListener('click', () => {
  if (actual > 0) cambiarParadaGradual(actual - 1);
});

document.querySelector('#parada-siguiente').addEventListener('click', () => {
  if (actual < paradas.length - 1) cambiarParadaGradual(actual + 1);
});

  return {
    paradas,
    mostrarParada,
    getHora: () => hora,
    getActual: () => actual
  };
})();
// Mapa interactivo de Elymnias
(() => {
  const mapa = document.querySelector('#mapa-tour');
  const imagen = document.querySelector('#imagen-mapa-tour');
  const marcadores = document.querySelector('#marcadores-tour');
  const lista = document.querySelector('#lista-paradas-tour');
  const descripcion = document.querySelector('#descripcion-parada-tour');

  const lugares = [
    [91, 91, 'Una terraza con vistas a la ciudad.'],
    [15, 15, 'El valle que rodea Elymnias.'],
    [12, 35, 'Campos y residencias en las afueras.'],
    [6.7, 61, 'La entrada a la ciudad.'],
    [25, 44, 'La estación ferroviaria.'],
    [42, 50, 'El restaurante Le Deux Visages.'],
    [65, 30, 'Un mirador sobre la ciudad.'],
    [71, 35, 'El lago de Elymnias.'],
    [80, 26, 'El boulevard junto al lago.']
  ];

  const botones = [];
  const puntos = [];
  let elegida = 0;

  function seleccionar(indice) {
    elegida = indice;
    descripcion.textContent = lugares[indice][2];
    botones.forEach((boton, i) => {
      boton.classList.toggle('activa', i === indice);
      boton.setAttribute('aria-pressed', i === indice);
    });
    puntos.forEach((punto, i) => {
      punto.classList.toggle('activa', i === indice);
      punto.setAttribute('aria-pressed', i === indice);
    });
  }

  tourElymnias.paradas.forEach(([numero, nombre], indice) => {
    const [x, y] = lugares[indice];
    const punto = document.createElement('button');
    punto.type = 'button';
    punto.textContent = numero;
    punto.title = nombre;
    punto.style.left = `${x}%`;
    punto.style.top = `${y}%`;
    punto.addEventListener('click', () => seleccionar(indice));
    marcadores.appendChild(punto);
    puntos.push(punto);

    const boton = document.createElement('button');
    boton.type = 'button';
    boton.textContent = `${numero} · ${nombre}`;
    boton.addEventListener('click', () => seleccionar(indice));
    lista.appendChild(boton);
    botones.push(boton);
  });

  function actualizarHoraMapa() {
  const hora = tourElymnias.getHora();
  imagen.src = `assets/ciudades/elymnias/Elymnias_mapa_${hora}.webp`;
  document.querySelector('#hora-mapa-tour').textContent =
    document.querySelector('#cambiar-hora-tour').textContent;
}

function abrirMapa() {
  actualizarHoraMapa();
  seleccionar(tourElymnias.getActual());
  mapa.hidden = false;
  botones[elegida].focus();
}

  function cerrarMapa() {
    mapa.hidden = true;
    document.querySelector('#abrir-mapa-tour').focus();
  }

  function visitar() {
    tourElymnias.mostrarParada(elegida);
    cerrarMapa();
  }

  document.querySelector('#abrir-mapa-tour').addEventListener('click', abrirMapa);
  document.querySelector('#hora-mapa-tour').addEventListener('click', () => {
  document.querySelector('#cambiar-hora-tour').click();
  actualizarHoraMapa();
});
  document.querySelector('#cerrar-mapa-tour').addEventListener('click', cerrarMapa);
  document.querySelector('#visitar-parada-tour').addEventListener('click', visitar);

  document.addEventListener('keydown', evento => {
    if (mapa.hidden) return;
    if (evento.key === 'Escape') cerrarMapa();
    if (evento.key === 'Enter' && evento.target.id !== 'cerrar-mapa-tour') {
      evento.preventDefault();
      visitar();
    }
  });
})();
// Movimiento ambiental de Elymnias
(() => {
  const panel = document.querySelector('#tour-elymnias');
  const fondo = document.querySelector('#fondo-tour');
  const capa = document.querySelector('#efectos-tour');
  const boton = document.querySelector('#movimiento-tour');

  let movimiento = !matchMedia('(prefers-reduced-motion: reduce)').matches;

  const estrellas = [
    [32, 7], [48, 11], [56, 5], [68, 15],
    [81, 6], [88, 23], [40, 22], [59, 29],
    [74, 8], [92, 15]
  ];

  function actualizarEfectos() {
    boton.textContent = movimiento ? 'Ambientacion: sí' : 'Ambientacion: no';
    boton.setAttribute('aria-pressed', movimiento);
    capa.hidden = !movimiento;
    capa.replaceChildren();

    if (!movimiento || panel.hidden) return;
    if (tourElymnias.getActual() === 8 &&
    tourElymnias.getHora() === 'noche') {
  const motas = [[12,21],[16,22],[15,26],[50,43],[55,45]];
  motas.forEach(([x, y], i) => {
    const mota = document.createElement('span');
    mota.className = 'mota-boulevard';
    mota.style.left = `${x}%`;
    mota.style.top = `${y}%`;
    mota.style.animationDelay = `${-i * 1.2}s`;
    capa.appendChild(mota);
  });
}
    if (tourElymnias.getActual() === 5 &&
    tourElymnias.getHora() === 'noche') {
  const velas = [[61.4,68.4],[63.2,69],[92.9,68.7]];
  velas.forEach(([x, y], i) => {
    const vela = document.createElement('span');
    vela.className = 'vela-elymnias';
    vela.style.left = `${x}%`;
    vela.style.top = `${y}%`;
    vela.style.animationDelay = `${-i * .7}s`;
    capa.appendChild(vela);
  });
}
    if (tourElymnias.getHora() === 'noche' &&
    [6, 7].includes(tourElymnias.getActual())) {
  const fugaz = document.createElement('span');
  fugaz.className = 'fugaz-elymnias';
  capa.appendChild(fugaz);
}
    if (tourElymnias.getHora() === 'noche') {
  const luces = {
    0: [[2.8,48,12]],
    2: [[19.9,73.5,5],[37.3,65.2,4],[50.1,62.2,3]],
    3: [[41.2,56.2,8],[47.3,65,5],[51,67.6,4],[76.5,59.1,7]],
    4: [[58.6,22.2,12],[59.2,37.2,7],[59.5,45,5],[75.1,45.8,5]],
    5: [[9.1,27,16],[12.8,49.1,8],[43.6,53.4,8],[64.1,53.5,8],[88.4,48.7,10]],
    6: [[18,73,8],[14.8,8.6,6]],
    7: [[7.5,27.5,15],[9.2,46.8,8],[11.1,53.3,5]],
    8: [[14.9,14.5,16],[53.1,39.1,10],[28.1,46.8,7],[43.4,48,6]]
  };
  const puntos = luces[tourElymnias.getActual()] || [];
  puntos.forEach(([x, y, tamano], i) => {
    const luz = document.createElement('img');
    luz.src = 'assets/ciudades/elymnias/farola-elymnias.png';
    luz.className = 'farola-elymnias';
    luz.alt = '';
    luz.style.left = `${x}%`;
    luz.style.top = `${y}%`;
    luz.style.setProperty('--tamano', `${tamano}%`);
    luz.style.animationDelay = `${-i * 1.3}s`;
    capa.appendChild(luz);
  });
}
    if ([2, 3, 4, 5, 7, 8].includes(tourElymnias.getActual())) {
  const hojas = document.createElement('img');
  hojas.src = 'assets/ciudades/elymnias/hojas-elymnias.png';
  hojas.className = 'hojas-elymnias';
  hojas.alt = '';
  capa.appendChild(hojas);
}
   if (tourElymnias.getHora() === 'dia' ||
    [0, 1, 2, 6, 7].includes(tourElymnias.getActual())) {
  const esNoche = tourElymnias.getHora() === 'noche';
  const ambiente = document.createElement('img');
  ambiente.className = esNoche ? 'bruma-elymnias' : 'luz-elymnias';
  ambiente.src = 'assets/ciudades/elymnias/' +
    (esNoche ? 'niebla-elymnias.png' : 'destellos-elymnias.png');
  ambiente.alt = '';
  capa.appendChild(ambiente);
}

    if (tourElymnias.getHora() === 'noche') {
  const zonas = {
    0: { cielo: estrellas,
         agua: [[65,67],[73,71],[82,68],[90,73],[95,69]] },
    1: { cielo: [[34,8],[42,13],[55,8],[63,18],[76,6],[93,14]],
         agua: [[63,72],[70,70],[78,75],[86,73],[94,71]] },
    2: { cielo: [[58,7],[64,13],[70,5],[76,9],[91,6],[95,13]], 
      agua: [] },
    3: { cielo: [[49,7],[56,12],[62,5],[70,10],[76,6],[91,8]], 
      agua: [] },
    4: { cielo: [[12,7],[17,4],[28,8],[33,5],[37,12]], 
      agua: [] },
    6: { cielo: [[28,7],[45,8],[54,4],[65,11],[78,7],[93,8]],
         agua: [[54,57],[63,58],[76,57],[86,59],[94,56]] },
    7: { cielo: [[50,9],[57,5],[63,13],[71,8],[79,15],[91,9]],
         agua: [[43,67],[55,65],[68,69],[79,67],[91,71]] },
    8: { cielo: [[74,11],[82,6],[90,14],[95,9]],
         agua: [[65,62],[75,63],[86,62],[96,64]] }
  };
  const zona = zonas[tourElymnias.getActual()];

  if (zona) {
    zona.cielo.forEach(([x, y], i) => {
      const estrella = document.createElement('span');
      estrella.className = 'estrella-tour';
      estrella.style.left = `${x}%`;
      estrella.style.top = `${y}%`;
      estrella.style.setProperty('--duracion', `${2.8 + (i % 3) * 0.5}s`);
      estrella.style.setProperty('--retraso', `${-i * 0.7}s`);
      capa.appendChild(estrella);
    });
    zona.agua.forEach(([x, y], i) => {
      const reflejo = document.createElement('span');
      reflejo.className = 'reflejo-tour';
      reflejo.style.left = `${x}%`;
      reflejo.style.top = `${y}%`;
      reflejo.style.animationDelay = `${-i * 0.6}s`;
      capa.appendChild(reflejo);
    });
  }
}
  }

  boton.addEventListener('click', () => {
    movimiento = !movimiento;
    actualizarEfectos();
  });

  const observador = new MutationObserver(actualizarEfectos);
  observador.observe(fondo, { attributes: true, attributeFilter: ['src'] });
  observador.observe(panel, { attributes: true, attributeFilter: ['hidden'] });
  actualizarEfectos();
})();