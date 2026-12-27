/* =====================================================================
   version.js — Que una página ya abierta se entere de que hay versión nueva.

   EL PROBLEMA (Diego, 20/12/2026): algún alumno seguía en el móvil con una versión de
   varias entregas atrás. La marca «?v=» de cada archivo obliga al navegador a pedirlo de
   nuevo, pero solo actúa cuando el navegador vuelve a pedir LA PÁGINA, y un móvil puede
   pasar semanas sin hacerlo: deja la pestaña dormida y la despierta tal cual, con el
   programa que cargó aquel día; y al volver con «atrás» tampoco pregunta.

   LO QUE HACE ESTE ARCHIVO. Al abrir la página, y cada vez que el alumno vuelve a la
   pestaña, pide a GitHub una copia fresca de ESTA MISMA página y lee en ella la marca de
   versión. Si es posterior a la suya, pasa a la página nueva.

   No hay ningún archivo de versión aparte que mantener: la versión publicada es,
   sencillamente, la marca que lleve la página publicada. Así no pueden desacompasarse.

   CUÁNDO SE PASA A LA NUEVA, que es lo delicado. Solo cuando no se pierde nada:
     · al abrir, antes de que el alumno haya tocado nada;
     · con un ejercicio recién puesto y sin contestar —la ficha se retoma por donde iba—;
     · NUNCA a mitad de un ejercicio ni en la pantalla final, donde se perdería lo
       contestado o el envío al profesor.
   Quién sabe si se pierde algo es la página, no este archivo: por eso la página le da
   una función (`Version.cuando`) y le avisa en los momentos buenos (`Version.revisar`).
   Una página que no diga nada solo se actualiza mientras no se la haya tocado.

   DOS SEGUROS CONTRA EL BUCLE. Se salta a una dirección con «?r=» y la hora, que ninguna
   caché puede tener guardada, de modo que la página a la que se llega es la que se acaba
   de leer. Y si aun así llegara una vieja, esa misma «?r=» de la dirección dice que se
   acaba de saltar: no se vuelve a intentar hasta pasados diez minutos.

   Sin red, o si algo falla, no pasa nada: la página sigue como estaba.
   ===================================================================== */

const Version = (() => {

  const MARCA = /[?&]v=(\d{8}-\d{4})/;
  const EN_LA_PAGINA = /js\/version\.js\?v=(\d{8}-\d{4})/;
  const CADA = 5 * 60 * 1000;          // no se pregunta más de una vez cada cinco minutos
  const TREGUA = 10 * 60 * 1000;       // tras un salto, no se intenta otro en diez minutos

  // La versión de ESTA página: la marca con la que se cargó este mismo archivo
  const yo = document.currentScript ? String(document.currentScript.src || '') : '';
  const propia = (MARCA.exec(yo) || [])[1] || '';

  let ultima = 0;           // cuándo se preguntó por última vez
  let nueva = '';           // versión publicada, si es posterior a la propia
  let sello = 0;            // la «?r=» con la que se leyó: a esa dirección se salta
  let tocado = false;       // el alumno ya ha pulsado o tecleado algo en esta página
  let cuandoFn = null;      // la página dice si ahora mismo no se pierde nada
  let mirando = false;

  const marcar = () => { tocado = true; };
  window.addEventListener('pointerdown', marcar, true);
  window.addEventListener('keydown', marcar, true);

  function sinPerderNada() {
    try { return cuandoFn ? !!cuandoFn() : !tocado; } catch (e) { return false; }
  }

  /* ¿Se acaba de saltar? Lo dice la propia dirección, sin guardar nada en ningún sitio. */
  function recienSaltado() {
    const m = /[?&]r=(\d+)/.exec(location.search || '');
    return !!m && Math.abs(Date.now() - Number(m[1])) < TREGUA;
  }

  function saltar() {
    if (!nueva || !(nueva > propia) || recienSaltado()) return false;
    /* Al volver de entrar con Google, la ficha no está en la dirección hasta que `puente.js`
       la repone: saltar en ese momento la perdería. */
    if (/[?&](code|error)=/.test(location.search || '')) return false;
    location.replace(location.pathname + '?r=' + sello + (location.hash || ''));
    return true;
  }

  async function mirar(sinEsperar) {
    if (!propia || mirando) return;
    if (!sinEsperar && Date.now() - ultima < CADA) return;
    mirando = true;
    ultima = Date.now();
    try {
      const t = Date.now();
      const r = await fetch(location.pathname + '?r=' + t, { cache: 'no-store' });
      if (r.ok) {
        const m = EN_LA_PAGINA.exec(await r.text());
        /* Las marcas son fecha y hora con ancho fijo —20261218-1240—, así que el orden
           alfabético es el del calendario. Solo se salta hacia delante. */
        if (m && m[1] > propia) {
          nueva = m[1]; sello = t;
          if (sinPerderNada()) saltar();
        }
      }
    } catch (e) { /* sin red: se queda como está */ }
    mirando = false;
  }

  /* La página llama aquí en los momentos buenos —acaba de poner un ejercicio nuevo—: si
     había una versión pendiente, ahora es cuando se pasa a ella. */
  function revisar() {
    return !!nueva && sinPerderNada() && saltar();
  }

  document.addEventListener('visibilitychange', () => { if (!document.hidden) mirar(false); });
  // Una página devuelta por «atrás» sale de la memoria tal como estaba: también se mira
  window.addEventListener('pageshow', ev => { if (ev.persisted) mirar(false); });
  mirar(true);

  return {
    propia,
    pendiente: () => nueva,
    cuando: f => { cuandoFn = (typeof f === 'function') ? f : null; },
    revisar,
    mirar
  };
})();
