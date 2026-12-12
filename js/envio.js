/* =====================================================================
   envio.js — Llevar el informe al formulario del profesor.

   La aplicación es un sitio estático: no puede guardar nada en ningún sitio
   por su cuenta ni enviar nada a escondidas. Lo que hace es preparar la
   dirección de un formulario de Google **ya relleno** con el resultado y
   abrirla: el alumno ve sus datos, comprueba su nombre y pulsa «Enviar». La
   identidad no la pone la aplicación, la pone Google con el correo del centro.

   La dirección plantilla sale de `CrearFormularioPractica.gs` y vive en
   `envio.json`, junto a `banco.json`:

       { "plantilla": "https://docs.google.com/forms/d/e/…/viewform?usp=pp_url
                       &entry.111=ZZALUMNOZZ&entry.222=ZZPRACTICAZZ&…" }

   Si la plantilla es de antes de que el formulario tuviera un campo, la marca
   simplemente no está y ese valor no se manda: nada se rompe. Al revés también
   —una marca sin valor se queda en blanco—, así que el formulario y la aplicación
   pueden actualizarse por separado, sin coordinar el momento.

   Cada ZZ…ZZ es una marca que este módulo sustituye por el valor de verdad.
   Si el archivo no está (o no se puede leer), no pasa nada: el botón de enviar
   sencillamente no aparece y quedan el de copiar y el de descargar.
   ===================================================================== */

const Envio = (() => {

  let cfg = null;          // { plantilla } o null
  let intentado = false;

  /* Lee envio.json una sola vez. Nunca lanza: la ausencia del archivo es un
     estado normal, no un error. */
  async function preparar() {
    if (intentado) return cfg;
    intentado = true;
    try {
      const base = location.href.split('#')[0].replace(/[^/]*$/, '');
      const r = await fetch(base + 'envio.json', { cache: 'no-cache' });
      if (!r.ok) return (cfg = null);
      const d = await r.json();
      cfg = (d && typeof d.plantilla === 'string' && d.plantilla.indexOf('ZZ') >= 0) ? d : null;
    } catch (e) { cfg = null; }
    return cfg;
  }

  const disponible = () => !!cfg;

  /* Los valores que van a cada marca. El orden no importa: se sustituye por
     nombre. Lo que no exista se queda en blanco, nunca con la marca a la vista. */
  /* El modo con el nombre que entiende un humano, porque acaba en una columna que el
     profesor lee: 'cifrar' → «Análisis». Los rótulos son los de `Ejercicios.MODOS`, que
     siempre está cargado antes que este módulo; si algún día no lo estuviera, va el
     nombre interno, que es feo pero sirve igual para agrupar. */
  function nombreDeModo(modo) {
    if (!modo) return '';
    try { return Ejercicios.MODOS[modo] || modo; } catch (e) { return modo; }
  }

  function valores(r) {
    const coma = x => String(x).replace('.', ',');
    return {
      ALUMNO: r.alumno || '',
      PRACTICA: r.titulo || '',
      MODO: nombreDeModo(r.modo),
      FECHA: Registro.fechaLocal(r.fecha),
      NOTA: coma(r.nota10),
      NOTAFIN: coma(r.nota10Final),
      HECHOS: r.hechos,
      PREVISTOS: r.previstos,
      COMPLETA: r.completa ? 'sí' : 'no',
      TOTAL: r.notas,
      ACPRI: r.aciertosPrimero,
      ACFIN: r.aciertosFinal,
      REINT: r.reintentos,
      SEGUNDOS: r.segundos,
      CONTENIDOS: Registro.contenidosCompactos(),
      CURSO: Registro.contenidosCurso(),
      CODIGO: Registro.codigo(r)
    };
  }

  /* EL LISTÓN (Diego, 12/12/2026). La nota mínima con la que una lección cuenta, que
     Diego tiene en la pestaña `Ponderación` de su hoja. Viaja en `envio.json`:

       "listones": { "*|Análisis": 9, "A-5|Análisis": 6, "*|Audición": 8 }

     Se busca primero la pareja exacta lección|modo y luego el comodín `*|modo`. Si no hay
     ninguno, devuelve null y la aplicación se comporta como antes: sin dragón y con el
     envío abierto. Nunca al revés: una configuración ausente no puede cerrarle la puerta
     a nadie. */
  /* LOS TRES NOMBRES DE UN MISMO MODO (visto al ejecutarlo, 12/12/2026). Por dentro la
     aplicación llama a los tipos `cifrar`, `armonizar`, `audicion` y `soprano`; Diego los
     llama en su hoja «Análisis», «Armonización de bajo»…, y en `envio.json` están escritos
     en corto —«analisis», «bajo»—. Si el listón se buscara solo por el nombre interno, un
     enlace de ficha real (que trae `modo: "armonizar"`) no encontraría nunca la clave
     «*|bajo» y la puerta se quedaría abierta sin que se notara. Se prueban los tres
     nombres, sin tildes ni mayúsculas. */
  const FAMILIAS = {
    cifrar: ['cifrar', 'analisis', 'analisis armonico'],
    armonizar: ['armonizar', 'bajo', 'armonizacion de bajo'],
    soprano: ['soprano', 'armonizacion de soprano', 'melodia de soprano'],
    audicion: ['audicion', 'reconocimiento auditivo'],
    contrapunto: ['contrapunto']
  };
  const pelado = s => String(s === null || s === undefined ? '' : s).trim().toLowerCase()
    .normalize('NFD').replace(/[̀-ͯ]/g, '');
  function nombresDeModo(modo) {
    const m = pelado(modo);
    let fam = null;
    Object.keys(FAMILIAS).forEach(k => { if (FAMILIAS[k].indexOf(m) >= 0) fam = k; });
    const lista = fam ? FAMILIAS[fam].slice() : [m];
    if (lista.indexOf(m) < 0) lista.unshift(m);
    try {
      const r = pelado(Ejercicios.MODOS[fam || modo]);
      if (r && lista.indexOf(r) < 0) lista.push(r);
    } catch (e) { /* sin Ejercicios cargado, con los nombres de arriba basta */ }
    return lista;
  }
  function liston(modo, leccion) {
    const L = cfg && cfg.listones;
    if (!L || !modo) return null;
    /* El índice se pela una sola vez: así «A-5|Análisis» —como lo escriba su hoja— encuentra
       a `cifrar` igual que «*|analisis». */
    const idx = {};
    Object.keys(L).forEach(k => {
      const i = String(k).indexOf('|');
      if (i < 0) return;
      idx[pelado(String(k).slice(0, i)) + '|' + pelado(String(k).slice(i + 1))] = L[k];
    });
    const nombres = nombresDeModo(modo), lec = pelado(leccion);
    const buscar = pre => {
      for (let i = 0; i < nombres.length; i++) {
        const v = idx[pre + '|' + nombres[i]];
        if (typeof v === 'number' && !isNaN(v)) return v;
      }
      return null;
    };
    const exacta = lec ? buscar(lec) : null;      // la lección manda sobre el comodín
    return exacta !== null ? exacta : buscar('*');
  }

  function direccion(r) {
    if (!cfg) return '';
    const v = valores(r);
    return cfg.plantilla.replace(/ZZ([A-Z]+)ZZ/g, (m, clave) =>
      Object.prototype.hasOwnProperty.call(v, clave) ? encodeURIComponent(v[clave]) : '');
  }

  return { preparar, disponible, direccion, liston };
})();
