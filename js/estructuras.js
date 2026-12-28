/* ------------------------------------------------------------------------------------
   Estructuras armónicas del tema · la ventana de ayuda

   El mismo cuadro que encabeza la hoja de ejercicios en papel, pero aquí dentro: las
   estructuras con las que se resuelven los ejercicios de la lección, y un botón para
   escucharlas. Se abre desde el ejercicio y se puede dejar abierta al lado mientras se
   trabaja (decisión de Diego, 27/9/2026).

   No calcula nada: `prototipos.json` trae las cuatro voces ya realizadas por el mismo
   motor de la aplicación y ya pasadas por su pauta de corrección. Aquí solo se dibujan,
   con la misma partitura que ve el alumno en el ejercicio.
   ------------------------------------------------------------------------------------ */
(() => {
  'use strict';

  const $ = s => document.querySelector(s);
  const SEG_POR_NEGRA = 0.6;
  const CLAVE_TEMA = 'armonizar.estructuras.tema';

  let datos = null;
  let sonando = null;          // el fragmento que suena ahora, para poder pararlo
  let tonos = null;            // el par de tonalidades en que ha quedado el cuadro

  /* ---------- Datos ---------- */

  async function cargar() {
    if (datos) return datos;                 // la página del ejercicio puede pedirlo varias veces
    const base = location.href.split('#')[0].replace(/[^/]*$/, '');
    const r = await fetch(base + 'prototipos.json', { cache: 'no-cache' });
    if (!r.ok) throw new Error('el archivo prototipos.json no está en el servidor');
    datos = await r.json();
    return datos;
  }

  /* ---------- Las estructuras en el tono del fragmento (decisión 226) ----------
     Diego, 1/10/2026, pidiéndolo con su reverso: «lo mismo para la información sobre las
     estructuras armónicas de uso en esa lección. Aunque en este caso, que haya una opción
     en el configurador para decidir sobre ello: si se muestran las estructuras en do mayor /
     la menor o si se transportan a la tonalidad de inicio del fragmento».

     Así que aquí no se decide nada: se obedece lo que venga en la dirección. Con `tr=1` y
     una tonalidad, el cuadro entero se transporta; sin eso, sale en Do mayor y la menor,
     que es como está impreso en el libro.

     LA REGLA DEL TRANSPORTE ES LA ARMADURA, NO LA TÓNICA. Los prototipos vienen en Do mayor
     y en la menor, que son el mismo papel —cero alteraciones— visto en los dos modos. Al
     llevarlos al tono del fragmento se conserva eso: cada prototipo mantiene SU modo y se va
     a la tonalidad de ESE modo que tiene la armadura del fragmento. Con un fragmento en re
     menor, las estructuras menores salen en re menor y las mayores en Fa mayor, y el cuadro
     entero se lee con un bemol. Llevar las mayores a Re mayor habría puesto dos armaduras
     distintas en el mismo cuadro y, de paso, habría cambiado el tono de las que ya se sabía
     de memoria. */

  function tonDeLaDireccion() {
    const t = new URLSearchParams(location.search).get('ton');
    const m = /^([A-Ga-g](?:#|b){0,2})-([Mm])$/.exec(String(t || '').trim());
    if (!m) return null;
    const cand = { tonica: m[1][0].toUpperCase() + m[1].slice(1), modo: m[2] === 'm' ? 'menor' : 'mayor' };
    try { Teoria.armadura(cand); } catch (e) { return null; }
    return cand;
  }
  const seTransporta = () => new URLSearchParams(location.search).get('tr') === '1';

  /** La tonalidad de `modo` que tiene la armadura de `ton`. */
  function conLaArmaduraDe(ton, modo) {
    try { return Teoria.tonalidadPorArmadura(Teoria.armadura(ton), modo); } catch (e) { return null; }
  }

  /* ---------- Los rótulos también se transportan ----------
     La música no viaja sola: el rótulo de la estructura dice «la menor → Do mayor → la
     menor» y la leyenda, alguna vez, nombra notas sueltas —«al subir, el ⑥ se altera también
     (fa♯)», «re–fa–la–do sobre el ④»—. Transportar la música y dejar el texto hablando de
     otro tono es peor que no transportar nada.

     Las TONALIDADES se cambian por sustitución literal y solo las que el prototipo usa de
     verdad: así «la menor» se traduce cuando el prototipo está en la menor, y una frase que
     dijera «la mayor parte» no se toca. Las NOTAS, con dos reglas estrechas que en prosa no
     se dan por casualidad: una cadena unida por guiones y una nota con alteración entre
     paréntesis. Una nota suelta sin alteración y sin guiones no se traduce: no hay manera de
     distinguirla de los artículos «la» y «mi». */
  const NOTAS_ES = 'do|re|mi|fa|sol|la|si';
  const ALT_ES = '(?:♯|#|♭|b)?';

  function notaMovida(txt, iv) {
    try {
      const n = Teoria.nota(Teoria.notaEs(txt, 4));
      return Teoria.nombreEs(Teoria.transportar(n, iv.pasos, iv.semitonos));
    } catch (e) { return txt; }
  }

  function traductorDeRotulos(p, iv) {
    const suyas = [{ tonica: p.ton.tonica, modo: p.ton.modo }]
      .concat((p.modulaciones || []).map(m => ({ tonica: m.tonica, modo: m.modo })));
    const pares = [];
    /* El orden importa: primero el nombre largo, luego el corto y solo al final la tónica a
       secas, para que «Do mayor» no se quede a medio traducir al pasar por «Do». */
    const soloTonica = t => {
      const n = Teoria.nombreEs(Teoria.nota(String(t.tonica) + '4'));
      return n.charAt(0).toUpperCase() + n.slice(1);
    };
    suyas.forEach(t => {
      const d = Teoria.transportarTonalidad(t, iv.pasos, iv.semitonos);
      pares.push([Teoria.nombreTonalidad(t), Teoria.nombreTonalidad(d)]);
      pares.push([Teoria.nombreCorto(t), Teoria.nombreCorto(d)]);
      /* La tónica sola —«el VI de Do, que en Sol es el II»— únicamente en las MAYORES, que
         se escriben con inicial mayúscula y no se confunden con nada. En las menores el
         nombre va en minúscula y «la» y «mi» son artículo y pronombre: ahí haría estragos. */
      if (t.modo !== 'menor') pares.push([soloTonica(t), soloTonica(d)]);
    });
    return txt => {
      if (!txt) return txt;
      let t = String(txt);
      /* Primero un hueco y después el nombre nuevo: si no, traducir «la menor» a «re menor»
         y luego «Do mayor» a «Fa mayor» podría volver a tropezar con lo ya traducido. */
      pares.forEach(([de], k) => { t = t.split(de).join('\u0000' + k + '\u0000'); });
      pares.forEach(([, a], k) => { t = t.split('\u0000' + k + '\u0000').join(a); });
      t = t.replace(new RegExp('\\b(?:' + NOTAS_ES + ')' + ALT_ES + '(?:\\s*–\\s*(?:' + NOTAS_ES + ')' + ALT_ES + ')+', 'gi'),
        m => m.split(/\s*–\s*/).map(x => notaMovida(x, iv)).join('–'));
      t = t.replace(new RegExp('\\((' + NOTAS_ES + ')(♯|#|♭|b)\\)', 'gi'),
        (m, n, a) => '(' + notaMovida(n + a, iv) + ')');
      return t;
    };
  }

  /* Un prototipo en otro tono. Lo mismo que hace el banco con los fragmentos (decisión 102):
     mover las notas, mirar que ninguna pida una alteración triple —que no hay con qué
     escribirla— y correr la octava entera si el intervalo deja la música fuera del
     pentagrama. Las cifras, los grados y las funciones no se tocan: no dependen del tono. */
  function transportarPrototipo(p, destino) {
    if (!destino || destino.tonica === p.ton.tonica) return p;
    const iv = Teoria.intervaloEntreTonicas(p.ton.tonica, destino.tonica);
    const mueve = n => Teoria.transportar(Teoria.nota(n), iv.pasos, iv.semitonos);
    const todas = [].concat(p.bajos || [], ...(p.voces || []));
    let falla = false;
    todas.forEach(n => { try { if (Math.abs(mueve(n).alt) >= 3) falla = true; } catch (e) { falla = true; } });
    if (falla || !todas.length) return null;

    /* La octava, para las cuatro voces A LA VEZ: si no, se cruzarían. Gana la que menos
       saca la música del registro que tenía. */
    const viejas = todas.map(n => Teoria.midi(Teoria.nota(n)));
    const nuevas = todas.map(n => Teoria.midi(mueve(n)));
    const vLo = Math.min(...viejas), vHi = Math.max(...viejas);
    let mejor = null;
    [0, -1, 1].forEach(o => {
      const exceso = Math.max(0, Math.max(...nuevas) + 12 * o - vHi) + Math.max(0, vLo - (Math.min(...nuevas) + 12 * o));
      if (!mejor || exceso < mejor.exceso) mejor = { o, exceso };
    });
    const oct = mejor.o;
    const paso = n => { const x = mueve(n); return Teoria.texto({ letra: x.letra, alt: x.alt, octava: x.octava + oct }); };

    const q = JSON.parse(JSON.stringify(p));
    q.ton = destino;
    q.bajos = p.bajos.map(paso);
    q.compases = p.compases.map(c => c.map(([n, d]) => [n ? paso(n) : n, d]));
    q.voces = p.voces.map(v => v.map(paso));
    const traduce = traductorDeRotulos(p, iv);
    ['esquema', 'grupo', 'variante'].forEach(campo => { if (q[campo]) q[campo] = traduce(q[campo]); });
    if (p.modulaciones) {
      q.modulaciones = p.modulaciones.map(m => {
        const t = Teoria.transportarTonalidad({ tonica: m.tonica, modo: m.modo }, iv.pasos, iv.semitonos);
        return Object.assign({}, m, { tonica: t.tonica, modo: t.modo });
      });
    }
    return q;
  }

  /* Todo el cuadro al tono que pida la dirección. Un prototipo que no se pueda escribir allí
     se queda en el suyo: mejor un renglón en Do mayor que un renglón en blanco. */
  function transportarTodo() {
    const ton = tonDeLaDireccion();
    if (!ton || !seTransporta()) return;
    const destinos = { mayor: conLaArmaduraDe(ton, 'mayor'), menor: conLaArmaduraDe(ton, 'menor') };
    if (!destinos.mayor || !destinos.menor) return;
    datos.prototipos = datos.prototipos.map(p => transportarPrototipo(p, destinos[p.ton.modo]) || p);
    tonos = destinos;
  }

  const temas = () => [...new Set(datos.prototipos.map(p => p.tema))].sort((a, b) => a - b);

  /* Por esquema funcional y, dentro, un renglón por estructura: el mismo orden que en
     el papel, y el mismo que tiene el archivo. */
  function renglones(tema) {
    const fuera = [], porEsquema = new Map(), porGrupo = new Map();
    datos.prototipos.filter(p => p.tema === tema).forEach(p => {
      const e = p.esquema || '';
      if (!porEsquema.has(e)) { porEsquema.set(e, []); fuera.push([e, porEsquema.get(e)]); }
      const clave = e + '\u0000' + p.grupo;
      if (!porGrupo.has(clave)) { porGrupo.set(clave, []); porEsquema.get(e).push([p.grupo, porGrupo.get(clave)]); }
      porGrupo.get(clave).push(p);
    });
    return fuera;
  }

  /* ---------- De un prototipo a lo que la partitura sabe dibujar ---------- */

  function ejercicioDe(p) {
    const ej = { tonalidad: p.ton, compas: p.compas, compases: p.compases };
    if (p.modulaciones) {
      ej.modulaciones = p.modulaciones.map(m => ({
        nota: m.nota, tonalidad: { tonica: m.tonica, modo: m.modo } }));
    }
    /* La cifra de cada acorde, en la forma en que la espera `Ejercicios`: hace falta para
       poder leer el ACORDE COMÚN en las dos tonalidades (véase `comunes`). */
    ej.respuestas = p.cifras.map(c => [c]);
    return ej;
  }

  /* ---------- El acorde común (Diego, 27/9/2026) ----------
     En una modulación diatónica la bisagra es un acorde que pertenece a las DOS
     tonalidades: el VI de Do que en Sol es el II. Eso es lo que hay que ver, y es tan de la
     música clásica como del jazz. Se dibuja con sus dos lecturas apiladas —grado y función
     en el tono de partida arriba, en el de llegada abajo— unidas por las dos barras
     verticales que ya sabe trazar la partitura (decisión 83 y 95).

     Aquí no se calcula nada nuevo: se le preguntan al propio motor de la aplicación, que es
     quien sabe leer un acorde en una tonalidad dada. Si el acorde no fuera común a las dos
     —una modulación cromática—, no se dobla y se queda con su lectura única. */
  function comunes(p, ej) {
    const fuera = [];
    (p.modulaciones || []).forEach(m => {
      const i = m.nota;
      if (!(i > 0 && i < p.bajos.length)) return;
      try {
        const tonAntes = Ejercicios.tonalidadAntes(ej, i);
        const par = (Ejercicios.parejasEn(ej, i, tonAntes) || [])[0];
        if (!par || !par.romano) return;
        fuera[i] = { romano: par.romano, funcion: Ejercicios.funcionModeloEn(ej, i, tonAntes) || '' };
      } catch (e) { /* si no se deja leer en el tono anterior, no es común */ }
    });
    return fuera;
  }

  function estadoDe(p, ej) {
    const n = p.bajos.length;
    const vacio = v => new Array(n).fill(v);
    const comun = comunes(p, ej || ejercicioDe(p));
    const romanos = (p.romanos || vacio(null)).slice();
    const romanos2 = vacio(null);
    const dobles = vacio(false);
    const funciones = Array.isArray(p.funciones) ? p.funciones.slice() : null;
    const funciones2 = vacio(null);
    comun.forEach((c, i) => {
      if (!c) return;
      dobles[i] = true;
      romanos2[i] = romanos[i];            // abajo, el grado en la tonalidad NUEVA
      romanos[i] = c.romano;               // arriba, el de la tonalidad de partida
      if (funciones) { funciones2[i] = funciones[i]; funciones[i] = c.funcion; }
    });
    return {
      respuestas: p.cifras.slice(),        // la cifra de cada acorde, ya puesta
      romanos, romanos2, dobles,
      /* La tonalidad va DEBAJO, en su propia banda —la última, bajo la función—, no
         encima del pentagrama: ahí arriba va el análisis motívico, melódico y formal
         (Diego, 27/9/2026). La aplicación ya tiene esa fila hecha (decisión 106). */
      etiquetas: [],
      /* Debajo de la cifra, el grado de la fundamental y la función tonal: las tres
         lecturas del mismo acorde, como en el ejercicio (Diego, 27/9/2026). */
      pedirRomano: Array.isArray(p.romanos),
      activa: -1, campo: 'cifra', corregido: false, resultados: null,
      soloLectura: true,
      realizacion: p.voces.map(v => v.map(x => Teoria.nota(x))),
      gradosBajo: true,                    // el circulito del grado sobre el bajo
      /* Prueba de los símbolos de Berklee: flecha de la dominante que baja una quinta y
         corchete del II emparentado con ella (Diego, 27/9/2026). */
      marcasBerklee: true,
      filaTonalidad: {
        visible: true, editable: false,
        celdas: (() => {
          const c = vacio(null).map(() => ({}));
          c[0] = { texto: Teoria.nombreCorto(p.ton), clase: 'dada', fija: true };
          (p.modulaciones || []).forEach(m => {
            if (m.nota >= 0 && m.nota < n) {
              c[m.nota] = { texto: Teoria.nombreCorto({ tonica: m.tonica, modo: m.modo }),
                            clase: 'dada', fija: true };
            }
          });
          return c;
        })()
      },
      filaFunciones: funciones ? {
        visible: true, editable: false,
        celdas: funciones.map(t => ({ texto: t || '', clase: 'dada', fija: true })),
        celdas2: funciones2.map(t => (t ? { texto: t, clase: 'dada', fija: true } : null)),
        dobles: dobles.slice()
      } : null
    };
  }

  /* ---------- Sonar ---------- */

  const conBajoDoblado = (bajo, voces) =>
    [{ letra: bajo.letra, alt: bajo.alt, octava: bajo.octava - 1 }, bajo, ...voces];

  function parar() {
    Sonido.parar();
    if (sonando) { sonando.classList.remove('sonando'); sonando = null; }
  }

  /* Se apunta en la práctica que abrió esta ventana, que es la que sabe de qué ejercicio se trata.
     Si se ha llegado aquí por la dirección, no hay a quién decírselo. */
  function apuntarEscucha() {
    try { (window.Puente || window.opener.Puente).ayuda('estructuras_oir'); } catch (e) { /* sin práctica detrás */ }
  }

  function tocar(p, boton) {
    if (sonando === boton) { parar(); return; }
    parar();
    apuntarEscucha();
    const items = p.bajos.map((b, i) => ({
      notas: conBajoDoblado(Teoria.nota(b), p.voces[i].map(x => Teoria.nota(x))),
      segundos: SEG_POR_NEGRA * p.dur[i]
    }));
    try {
      Sonido.secuencia(items, () => { if (sonando === boton) { boton.classList.remove('sonando'); sonando = null; } });
      boton.classList.add('sonando');
      sonando = boton;
    } catch (e) {
      aviso('No se ha podido reproducir el sonido en este navegador: ' + e.message);
    }
  }

  /* ---------- Pintar ---------- */

  function el(etiqueta, clase, texto) {
    const n = document.createElement(etiqueta);
    if (clase) n.className = clase;
    if (texto != null) n.textContent = texto;
    return n;
  }

  /* ---------- La leyenda, sin repetir lo que ya se ve (Diego, 27/9/2026) ----------
     Casi todos los rótulos empiezan por la sucesión de acordes —«I – II6/5 – I6/4 – V7 – I:
     la ⑤ se queda…»—, que es exactamente lo que el alumno tiene debajo del fragmento, en
     las casillas de fundamental. Repetirlo no añade nada y se come el sitio de lo que sí lo
     añade. Así que se quita esa cabeza y se deja solo lo que viene detrás; si no viene nada
     detrás, el fragmento se queda sin leyenda, que es lo honrado. */
  const ACORDE = /^[IVX]+(?:[0-9+]|\/|–|-|d|º)*$/;
  const esSucesion = txt => {
    const piezas = txt.split('–').map(x => x.trim()).filter(Boolean);
    return piezas.length >= 2 && piezas.every(x => ACORDE.test(x));
  };
  function soloLoQueAnade(txt) {
    let t = String(txt || '').trim();
    if (!t) return '';
    ['·', ':'].forEach(sep => {
      const k = t.indexOf(sep);
      if (k > 0 && esSucesion(t.slice(0, k))) t = t.slice(k + 1).trim();
    });
    return esSucesion(t) ? '' : t;
  }

  function pieza(p) {
    const caja = el('div', 'pieza');
    caja.dataset.compases = String((p.compases || []).length);   // decide cuántos caben por renglón
    /* El botón va ENCIMA y a la izquierda, donde empieza el fragmento: así se pulsa
       mirando el primer acorde y no hay que bajar la vista (Diego, 27/9/2026). */
    const cabeza = el('div', 'cabeza-pieza');
    const btn = el('button', 'btn-sonar');
    btn.type = 'button';
    btn.setAttribute('aria-label', 'Escuchar esta estructura');
    btn.innerHTML = '<span aria-hidden="true">▶</span> Escuchar';
    btn.addEventListener('click', () => tocar(p, btn));
    cabeza.appendChild(btn);
    /* La leyenda, ENCIMA y al lado del botón: leída antes de mirar el fragmento dice qué
       hay que mirar, y debajo se perdía. Además no gasta renglón propio (Diego, 27/9/2026). */
    const leyenda = soloLoQueAnade(p.variante);
    if (leyenda) cabeza.appendChild(el('span', 'var', leyenda));
    caja.appendChild(cabeza);

    const pent = el('div', 'pent');
    caja.appendChild(pent);
    const ej = ejercicioDe(p);
    Partitura.dibujar(pent, ej, estadoDe(p, ej), () => {});
    return caja;
  }

  function pintar(tema) {
    parar();
    /* Como la cabecera de los cuadros del libro: primero de qué tema son y luego qué son
       (Diego, 27/9/2026). */
    const titulo = datos.temas && datos.temas[tema];
    const h = $('#titulo');
    h.textContent = 'Tema ' + tema + (titulo ? ' \u00b7 ' + titulo : '') + ' ';
    /* El r\u00f3tulo dice SIEMPRE en qu\u00e9 par de tonalidades est\u00e1 el cuadro, transportado o no
       (decisi\u00f3n 228). Dici\u00e9ndolo solo al transportar, no hab\u00eda manera de distinguir \u00abesta
       ficha no pide transportarlas\u00bb de \u00abesto no funciona\u00bb, y es una distinci\u00f3n que hay que
       poder hacer de un vistazo. */
    const par = tonos || { mayor: { tonica: 'C', modo: 'mayor' }, menor: { tonica: 'A', modo: 'menor' } };
    const donde = ', en ' + Teoria.nombreTonalidad(par.mayor) + ' y ' + Teoria.nombreTonalidad(par.menor);
    h.appendChild(el('span', 'quees', '\u2014 las estructuras arm\u00f3nicas de este tema' + donde));
    const cont = $('#cuadro');
    cont.textContent = '';
    renglones(tema).forEach(([esquema, grupos]) => {
      if (esquema) {
        const banda = el('div', 'esquema');
        banda.innerHTML = 'Esquema <b></b>';
        banda.querySelector('b').textContent = esquema;
        cont.appendChild(banda);
      }
      grupos.forEach(([estructura, piezas]) => {
        const r = el('div', 'renglon');
        r.appendChild(el('div', 'estructura', estructura));
        const caja = el('div', 'piezas');
        piezas.forEach(p => caja.appendChild(pieza(p)));
        r.appendChild(caja);
        cont.appendChild(r);
      });
    });
    igualarTamano();
    try { localStorage.setItem(CLAVE_TEMA, String(tema)); } catch (e) { /* sin almacenamiento */ }
  }

  /* ---------- Todos los fragmentos, del mismo tamaño (Diego, 27/9/2026) ----------
     Antes cada fragmento se dibujaba a su tamaño natural y el navegador encogía solo los
     que no cabían: uno de dos compases salía con la música y las casillas más grandes que
     uno de cuatro, lo que es inadmisible en un cuadro que se mira de un golpe.

     Ahora manda UNA escala para TODO —no solo dentro de un tema, sino entre temas: un
     fragmento no es más música que otro, y cambiar de lección no puede cambiar el tamaño de
     la música (Diego, 27/9/2026)—. Se calcula una vez, midiendo los cincuenta y nueve
     prototipos, y es la mayor con la que cabe en el renglón el MÁS ANCHO de todos (el de
     ocho compases de la modulación al V), nunca mayor que el tamaño natural.

     Y hay una segunda condición: los fragmentos BREVES de una misma estructura tienen que
     caber en el MISMO renglón, porque son variantes de lo mismo y separarlos rompe la
     comparación (Diego, 27/9/2026). Así que la escala se baja, si hace falta, hasta que
     cualquier grupo de hasta tres fragmentos cortos quepa entero de una tirada. Los grupos
     de cuatro o cinco, y los que llevan un fragmento largo, no caben de ninguna manera a un
     tamaño legible: esos piden la otra solución —un solo sistema con dobles barras, como en
     el papel—, que aún está por hacer. */
  const HUECO = 20;                                   // el mismo que el gap de .piezas
  const ESCALA_MIN = 0.74;                            // por debajo de esto no se encoge
  const CORTO = 4;                                    // «breve» = hasta cuatro compases
  let medidos = null;                                 // ancho en unidades de CADA prototipo

  /* Los anchos se miden una sola vez, dibujando cada prototipo en un cajón suelto que no
     llega a la página: solo hace falta el viewBox, no el trazado en pantalla. */
  function medirTodos() {
    if (medidos) return medidos;
    const cajon = document.createElement('div');
    medidos = datos.prototipos.map(p => {
      let u = 0;
      try {
        const ej = ejercicioDe(p);
        Partitura.dibujar(cajon, ej, estadoDe(p, ej), () => {});
        const s = cajon.querySelector('svg');
        u = s ? Number((s.getAttribute('viewBox') || '0 0 0 0').split(/\s+/)[2]) || 0 : 0;
      } catch (e) { u = 0; }
      return { u, c: (p.compases || []).length || 1,
               grupo: p.tema + '\u0000' + (p.esquema || '') + '\u0000' + p.grupo };
    }).filter(m => m.u > 0);
    return medidos;
  }

  /* La escala común: la mayor (y nunca más que el tamaño natural) con la que cabe el
     fragmento más ancho y con la que cada grupo de hasta tres fragmentos breves cabe
     entero en su renglón. */
  function escalaComun(W) {
    const m = medirTodos();
    if (!m.length || W <= 0) return 1;
    let e = W / Math.max(...m.map(x => x.u));
    const grupos = new Map();
    m.forEach(x => { if (!grupos.has(x.grupo)) grupos.set(x.grupo, []); grupos.get(x.grupo).push(x); });
    grupos.forEach(g => {
      if (g.length < 2 || g.length > 3 || g.some(x => x.c > CORTO)) return;
      const suma = g.reduce((s, x) => s + x.u, 0);
      e = Math.min(e, (W - (g.length - 1) * HUECO) / suma);
    });
    /* Un SUELO: por estrecha que sea la pantalla, la música no se encoge más allá de esto.
       En un móvil apaisado, hacer caber tres fragmentos a lo ancho dejaba las notas
       ilegibles; es preferible que el fragmento ancho se desplace a lo largo con el dedo y
       que la música mida lo mismo aquí que en el ordenador (Diego, 27/9/2026). */
    return Math.max(ESCALA_MIN, Math.min(1, e));
  }

  function igualarTamano() {
    const cont = $('#cuadro');
    const fila = cont.querySelector('.piezas');
    // El ancho útil es el de la fila de fragmentos, no el del cuadro (que incluye su margen)
    const W = (fila ? fila.clientWidth : cont.clientWidth) - 4;   // un pelo de holgura
    const escala = escalaComun(W);
    if (!escala) return;
    cont.querySelectorAll('.pieza').forEach(caja => {
      const s = caja.querySelector('.pent svg');
      if (!s) return;
      const u = Number((s.getAttribute('viewBox') || '0 0 0 0').split(/\s+/)[2]) || 0;
      if (!u) return;
      const ancho = Math.round(u * escala);
      s.setAttribute('width', ancho);
      caja.style.width = ancho + 'px';
    });
  }

  function aviso(texto) {
    const a = $('#aviso');
    a.textContent = texto;
    a.hidden = false;
  }

  /* ---------- Arranque ----------
     El tema puede venir en la dirección (`?tema=9`, que es como lo abre el ejercicio),
     y si no, se recuerda el último que se miró. */

  function temaPedido() {
    const enLaUrl = parseInt(new URLSearchParams(location.search).get('tema'), 10);
    if (!isNaN(enLaUrl)) return enLaUrl;
    try { const g = parseInt(localStorage.getItem(CLAVE_TEMA), 10); if (!isNaN(g)) return g; } catch (e) { /* sin almacenamiento */ }
    return null;
  }

  async function arrancar() {
    /* Este archivo lo carga también la página del ejercicio, para poder enseñar el
       prototipo de una fórmula dentro del informe final (12/12/2026). Allí no existe el
       cuadro de estructuras y aquí no hay nada que arrancar. */
    if (!document.getElementById('tema')) return;
    try {
      await cargar();
    } catch (e) {
      aviso('No se han podido leer las estructuras (prototipos.json): ' + e.message);
      return;
    }
    transportarTodo();           // antes de medir y de dibujar nada (decisión 226)
    const lista = temas();
    const sel = $('#tema');
    lista.forEach(t => {
      const o = document.createElement('option');
      o.value = String(t);
      o.textContent = 'Tema ' + t + (datos.temas && datos.temas[t] ? ' \u00b7 ' + datos.temas[t] : '');
      sel.appendChild(o);
    });
    const pedido = temaPedido();
    const inicial = lista.includes(pedido) ? pedido : lista[0];
    sel.value = String(inicial);
    sel.addEventListener('change', () => pintar(parseInt(sel.value, 10)));
    volver();
    pintar(inicial);
    document.addEventListener('visibilitychange', () => { if (document.hidden) parar(); });
    // Al cambiar el ancho de la ventana, la escala común se recalcula
    let esperando = null;
    window.addEventListener('resize', () => { clearTimeout(esperando); esperando = setTimeout(igualarTamano, 120); });
    vigilarActividad();
  }

  /* ---------- La señal de actividad (Diego, 27/9/2026) ----------
     El tiempo de trabajo del alumno tiene que seguir corriendo mientras lee aquí, pero
     no mientras esta ventana está abierta y olvidada. Así que se avisa a la ventana del
     ejercicio —por el almacenamiento del navegador, que las dos comparten— solo cuando
     esta tiene el foco y se ha tocado algo en el último minuto. Esta ventana es de
     LEER, por eso el margen es mayor que los treinta segundos del ejercicio.

     La señal es un sello de tiempo que caduca en un par de segundos: si esta ventana se
     cierra, pierde el foco o se queda quieta, el reloj del ejercicio se para solo. */
  /* ---- Volver a la práctica (Diego, 27/9/2026) ----
     Esta ventana la abre el ejercicio, así que lo natural es devolverle el foco y cerrarse:
     el alumno vuelve a donde estaba, con su ejercicio a medio hacer. Si se ha llegado aquí
     por la dirección —sin ventana que la abriera—, se va a la aplicación por las buenas. */
  function volver() {
    const btn = $('#btn-volver');
    if (!btn) return;
    btn.addEventListener('click', () => {
      parar();
      let abierta = false;
      try { abierta = !!window.opener && !window.opener.closed; } catch (e) { abierta = false; }
      if (!abierta) { location.href = 'index.html'; return; }
      try { window.opener.focus(); } catch (e) { /* el navegador puede negarse */ }
      window.close();
      // Si el navegador no deja cerrarla (pestaña abierta a mano), que no se quede colgada
      setTimeout(() => { if (!window.closed) location.href = 'index.html'; }, 300);
    });
  }

  const MARGEN_MS = 60000;
  const CLAVE_ACTIVA = 'armonizar.ayuda.activa';
  let ultimaAqui = Date.now();

  function vigilarActividad() {
    ['pointerdown', 'keydown', 'wheel', 'touchstart'].forEach(ev =>
      document.addEventListener(ev, () => { ultimaAqui = Date.now(); }, { passive: true }));
    setInterval(() => {
      const conFoco = typeof document.hasFocus === 'function' ? document.hasFocus() : true;
      if (document.hidden || !conFoco || (Date.now() - ultimaAqui) >= MARGEN_MS) return;
      try { localStorage.setItem(CLAVE_ACTIVA, String(Date.now())); } catch (e) { /* sin almacenamiento */ }
    }, 1000);
  }

  document.addEventListener('DOMContentLoaded', arrancar);

  /* =====================================================================================
     LO QUE SE DEJA A LA VISTA PARA LA PÁGINA DEL EJERCICIO (12/12/2026)

     El informe del final de la ficha enseña, de cada fórmula fallada, el mismo prototipo
     del cuadro de estructuras: la misma partitura y el mismo sonido que ya conocen de
     clase. No se copia nada de esto en `app.js` a propósito —habría dos verdades sobre
     cómo se dibuja un prototipo—: se abre la puerta y se entra por ella.

     `buscar` encuentra el prototipo por la sucesión de grados y cifras en crudo, que es lo
     que guarda el registro de la práctica. Prefiere el del modo que se le pida (el del
     fragmento en que falló) y, si no, el primero que cuadre.
     ===================================================================================== */
  /* QUÉ NOTA DEL ACORDE VA EN EL BAJO: 0 fundamental, 1 tercera, 2 quinta, 3 séptima. Con
     esto se puede buscar «a la segunda» (12/12/2026, Diego: «¿por qué en la segunda técnica
     que ha fallado no se muestra fragmento musical?»). Su fórmula acababa en V y la del
     cuaderno en V7: para la posición del bajo son lo mismo, y es la regla que ya usa
     `Tecnicas.mismoAcorde` —la tríada que gana o suelta su séptima no es otro acorde—. La
     INVERSIÓN sí se respeta, porque es justamente lo que están aprendiendo. */
  const POSICION = { '53': 0, '7+': 0, '7': 0, '6': 1, '65d': 1, '65': 1, '64': 2, '+6': 2, '43': 2, '+4': 3, '42': 3 };

  function buscar(romanos, cifras, modo, tema) {
    const estricta = buscarCon(romanos, cifras, modo, tema, null);
    if (estricta) return estricta;
    const laxa = buscarCon(romanos, cifras, modo, tema, POSICION);
    if (laxa) laxa.aproximado = true;
    return laxa;
  }

  function buscarCon(romanos, cifras, modo, tema, porPosicion) {
    if (!datos || !Array.isArray(romanos) || !romanos.length) return null;
    const limpio = x => String(x == null ? '' : x).split(' = ').pop().trim();
    const clave = (r, c) => {
      const cf = limpio(c);
      if (!porPosicion) return limpio(r) + '|' + cf;
      const p = porPosicion[cf];
      return limpio(r) + '|' + (p === undefined ? cf : 'p' + p);
    };
    const pedido = romanos.map((r, i) => clave(r, cifras[i]));
    const deProto = p => (Array.isArray(p.romanos) && Array.isArray(p.cifras)
      && p.romanos.length === p.cifras.length)
      ? p.romanos.map((r, i) => clave(r, p.cifras[i])) : null;
    /* ¿Está `b` dentro de `a`, seguido y sin huecos? Devuelve dónde empieza, o -1. */
    const dentro = (a, b) => {
      if (!b || !b.length || b.length > a.length) return -1;
      for (let i = 0; i + b.length <= a.length; i++) {
        let ok = true;
        for (let k = 0; k < b.length && ok; k++) if (a[i + k] !== b[k]) ok = false;
        if (ok) return i;
      }
      return -1;
    };
    const candidatos = [];
    datos.prototipos.forEach(p => {
      const suyo = deProto(p);
      if (!suyo) return;
      /* Tres maneras de encontrarlo, de mejor a peor: la misma fórmula; la fórmula del
         cuaderno que el alumno lleva dentro de la suya (su fórmula era más larga); o la
         del cuaderno que la contiene (la suya se quedó a medias). */
      /* `salto` lleva de un acorde de la fórmula al mismo acorde del prototipo:
         índiceEnElPrototipo = índiceEnLaFórmula + salto. */
      const aqui = dentro(pedido, suyo);            // el prototipo, dentro de la fórmula
      const alla = aqui >= 0 ? -1 : dentro(suyo, pedido);   // la fórmula, dentro del prototipo
      if (aqui === 0 && suyo.length === pedido.length) candidatos.push({ p, rango: 0, n: suyo.length, salto: 0 });
      else if (aqui >= 0) candidatos.push({ p, rango: 1, n: suyo.length, salto: -aqui });
      else if (alla >= 0) candidatos.push({ p, rango: 2, n: -suyo.length, salto: alla });
    });
    if (!candidatos.length) return null;
    /* El tema de la ficha manda: a un alumno del tema 7 no se le enseña una estructura del
       tema 8 —con su II— porque dé la casualidad de que lleva dentro su fórmula. */
    const suTema = x => (tema && x.p.tema === tema ? 0 : 1);
    candidatos.sort((a, b) => suTema(a) - suTema(b) || a.rango - b.rango || b.n - a.n);
    const mejor = candidatos[0].rango, mismoTema = suTema(candidatos[0]);
    const iguales = candidatos.filter(x => suTema(x) === mismoTema && x.rango === mejor && x.n === candidatos[0].n);
    const elegido = iguales.find(x => x.p.ton && x.p.ton.modo === modo) || iguales[0];
    return { p: elegido.p, exacto: mejor === 0, dentro: mejor === 1, salto: elegido.salto };
  }

  window.Estructuras = {
    cargar,                                   // devuelve una promesa; no lanza dos veces
    cargados: () => !!datos,
    buscar,
    ejercicioDe,
    estadoDe,
    tocar,
    parar
  };
})();
