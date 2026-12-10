/* Tecnología y Sociedad · JavaScript de accesibilidad y navegación */
(function () {
  'use strict';
  var html = document.documentElement;
  var TAMANOS = [100, 112.5, 125, 150];       // % del tamaño base del navegador
  var CLAVE_TAM = 'ts-tamano', CLAVE_CON = 'ts-contraste';

  function leer(clave) { try { return localStorage.getItem(clave); } catch (e) { return null; } }
  function guardar(clave, v) { try { localStorage.setItem(clave, v); } catch (e) { /* sin almacenamiento */ } }

  /* ---- Tamaño de letra ---- */
  var indice = parseInt(leer(CLAVE_TAM), 10);
  if (isNaN(indice) || indice < 0 || indice >= TAMANOS.length) indice = 1;
  function aplicarTamano() { html.style.fontSize = TAMANOS[indice] + '%'; guardar(CLAVE_TAM, indice); }
  aplicarTamano();

  var menos = document.getElementById('texto-menos');
  var normal = document.getElementById('texto-normal');
  var mas = document.getElementById('texto-mas');
  if (menos) menos.addEventListener('click', function () { indice = Math.max(0, indice - 1); aplicarTamano(); });
  if (mas) mas.addEventListener('click', function () { indice = Math.min(TAMANOS.length - 1, indice + 1); aplicarTamano(); });
  if (normal) normal.addEventListener('click', function () { indice = 1; aplicarTamano(); });

  /* ---- Alto contraste ---- */
  var botonCon = document.getElementById('contraste');
  function aplicarContraste(activo) {
    if (activo) html.setAttribute('data-contraste', 'alto'); else html.removeAttribute('data-contraste');
    if (botonCon) botonCon.setAttribute('aria-pressed', activo ? 'true' : 'false');
    guardar(CLAVE_CON, activo ? '1' : '0');
  }
  aplicarContraste(leer(CLAVE_CON) === '1');
  if (botonCon) botonCon.addEventListener('click', function () {
    aplicarContraste(botonCon.getAttribute('aria-pressed') !== 'true');
  });

  /* ---- Menú en celulares ---- */
  var boton = document.querySelector('.menu-boton');
  var menu = document.getElementById('menu-principal');
  if (boton && menu) {
    boton.addEventListener('click', function () {
      var abierto = menu.classList.toggle('abierto');
      boton.setAttribute('aria-expanded', abierto ? 'true' : 'false');
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && menu.classList.contains('abierto')) {
        menu.classList.remove('abierto');
        boton.setAttribute('aria-expanded', 'false');
        boton.focus();
      }
    });
  }

  /* ---- Al usar el índice "En esta página", llevar el foco a la sección ---- */
  document.querySelectorAll('.indice a').forEach(function (a) {
    a.addEventListener('click', function () {
      var destino = document.getElementById(a.getAttribute('href').slice(1));
      if (destino) { destino.setAttribute('tabindex', '-1'); destino.focus({ preventScroll: false }); }
    });
  });
})();
