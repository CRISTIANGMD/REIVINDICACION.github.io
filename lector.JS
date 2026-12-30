(() => {
  const lector = document.querySelector('#lector-capitulo');
  const principal = document.querySelector('#menu');
  const contenido = document.querySelector('#lector-contenido');
  const texto = document.querySelector('#lector-texto');
  const paginas = document.querySelector('#lector-paginas');
  const modoBtn = document.querySelector('#lector-modo');
  const movBtn = document.querySelector('#lector-movimiento');
  const persBtn = document.querySelector('#lector-personajes-btn');
  const anterior = document.querySelector('#lector-anterior');
  const siguiente = document.querySelector('#lector-siguiente');
  const numero = document.querySelector('#lector-numero');

  // Únicamente textos temporales para probar las escenas.
const fragmentos = capitulo1.fragmentos;
lector.querySelector('h2').textContent = capitulo1.titulo;
  let modo = 'inmersivo';
  let movimiento = !matchMedia('(prefers-reduced-motion: reduce)').matches;
  let personajes = true;
  let pagina = 0;
  let reanudarMusica = false;
  const audioLector = document.getElementById('audio-lector');
const botonMusicaLector = document.getElementById('lector-musica');

audioLector.volume = 0.2;

function actualizarMusicaLector() {
  const activo = !audioLector.paused;
  botonMusicaLector.textContent = activo ? 'Música: sí' : 'Música: no';
  botonMusicaLector.setAttribute('aria-pressed', activo);
}

botonMusicaLector.addEventListener('click', () => {
  if (audioLector.paused) {
    audioLector.play().catch(console.warn);
  } else {
    audioLector.pause();
  }
});

audioLector.addEventListener('play', actualizarMusicaLector);
audioLector.addEventListener('pause', actualizarMusicaLector);

function fondo(valor) {
  const limitar = n => Math.max(0, Math.min(1, n));
  const despertar = limitar(valor - 1);
  lector.style.setProperty('--pesadilla', limitar(valor));
  lector.style.setProperty('--jardin-visible', 1 - limitar(despertar * 2));
  lector.style.setProperty('--amanecer', limitar(despertar * 2 - 1));
  lector.style.setProperty('--anochecer', limitar(valor - 2));
  lector.style.setProperty('--duxem-entrada', limitar(valor - 3));
  lector.style.setProperty('--duxem-comercial', limitar(valor - 4));
  lector.style.setProperty('--duxem-refugio', limitar(valor - 5));
  lector.style.setProperty('--dante-refugio', limitar(valor - 6));
  lector.style.setProperty('--dante-depa', limitar(valor - 7));
  lector.style.setProperty('--dante-ventana', limitar(valor - 8));
  lector.style.setProperty('--palacio', limitar(valor - 9));
  lector.style.setProperty('--senado', limitar(valor - 10));
  lector.style.setProperty('--revelacion', limitar(valor - 11));
  lector.style.setProperty('--azotea', limitar(valor - 12));
  lector.style.setProperty('--azotea-rendicion', limitar(valor - 13));
const distanciaFinal = Math.max(0,
  contenido.scrollHeight - contenido.clientHeight - contenido.scrollTop);
const cierre = modo === 'inmersivo' && valor >= 13.5
  ? limitar(1 - distanciaFinal / (contenido.clientHeight * 0.5))
  : 0;
lector.style.setProperty('--cierre', movimiento ? cierre : (cierre >= 0.99 ? 1 : 0));
}

  function mostrar() {
    lector.classList.toggle('modo-libro', modo === 'libro');
    texto.replaceChildren();
    if (modo === 'inmersivo') {
      fragmentos.forEach((frase, indice) => {
        const bloque = document.createElement('article');
        bloque.dataset.indice = indice;
        bloque.style.minHeight = '75vh'; // Espacio temporal para probar el desplazamiento.
        const p = document.createElement('p');
        p.textContent = frase;
        bloque.append(p);
        texto.append(bloque);
      });
      paginas.hidden = true;
      requestAnimationFrame(() => {
        const bloque = texto.querySelector(`[data-indice="${pagina}"]`);
        if (bloque) contenido.scrollTop = pagina === 0 ? 0 : bloque.offsetTop - texto.offsetTop;
        actualizarFondo();
      });
    } else {
      const p = document.createElement('p');
      p.textContent = fragmentos[pagina];
      texto.append(p);
      paginas.hidden = false;
      anterior.disabled = pagina === 0;
      siguiente.disabled = pagina === fragmentos.length - 1;
      numero.textContent = `${pagina + 1} / ${fragmentos.length}`;
      contenido.scrollTop = 0;
      fondo(pagina);
    }
  }

  function actualizarFondo() {
  if (lector.hidden || modo !== 'inmersivo') return;
  const altura = contenido.clientHeight;
  let estado = 0;

  for (let indice = 1; indice < fragmentos.length; indice++) {
    const cambio = texto.querySelector(`[data-indice="${indice}"]`);
    if (!cambio) continue;
    const distancia = cambio.getBoundingClientRect().top
      - contenido.getBoundingClientRect().top;
    const progreso = Math.max(0, Math.min(1,
      (altura * .9 - distancia) / (altura * .8)));
    estado += progreso;
  }
if (contenido.scrollTop + altura >= contenido.scrollHeight - 2) {
  estado = fragmentos.length - 1;
}
  pagina = Math.round(estado);
  fondo(movimiento ? estado : pagina);
}

  contenido.addEventListener('scroll', actualizarFondo, { passive: true });

  modoBtn.addEventListener('click', () => {
    modo = modo === 'inmersivo' ? 'libro' : 'inmersivo';
    modoBtn.textContent = `Modo: ${modo === 'inmersivo' ? 'Inmersivo' : 'Libro'}`;
    mostrar();
  });
  anterior.addEventListener('click', () => {
    if (pagina > 0) { pagina--; mostrar(); }
  });
  siguiente.addEventListener('click', () => {
    if (pagina < fragmentos.length - 1) { pagina++; mostrar(); }
  });
  function aplicarMovimiento() {
    document.querySelector('#lector-destellos').hidden = !movimiento;
    document.querySelector('#lector-niebla').hidden = !movimiento;
    lector.classList.toggle('sin-movimiento', !movimiento);
    movBtn.textContent = `Movimiento: ${movimiento ? 'ON' : 'OFF'}`;
    actualizarFondo();
  }
  movBtn.addEventListener('click', () => {
    movimiento = !movimiento;
    aplicarMovimiento();
  });
  persBtn.addEventListener('click', () => {
    personajes = !personajes;
    document.querySelector('#lector-personajes').hidden = !personajes;
    persBtn.textContent = `Personajes: ${personajes ? 'ON' : 'OFF'}`;
  });
  document.querySelector('#lector-volver').addEventListener('click', () => {
    audioLector.pause();
    if (reanudarMusica) {
  document.getElementById('audio-portada')?.play().catch(() => {});
}
reanudarMusica = false;
    lector.hidden = true;
    principal.hidden = false;
  });

window.abrirLectorCapitulo = () => {
    const audio = document.getElementById('audio-portada');
    reanudarMusica = Boolean(audio && !audio.paused);
    audio?.pause();
    if (reanudarMusica) {
  audioLector.play().catch(console.warn);
}
  principal.hidden = true;
  lector.hidden = false;
  pagina = 0;
  contenido.scrollTop = 0;
  fondo(0);
  mostrar();
  aplicarMovimiento();

  requestAnimationFrame(() => {
    pagina = 0;
    contenido.scrollTop = 0;
    fondo(0);
    contenido.focus({ preventScroll: true });
  });
};
})();