/* =====================================================================
   contrapunto.js — La pantalla del tipo de ejercicio «Contrapunto»:
   el retardo a dos voces (lección Co-2).

   Dos ejercicios, los dos con la misma reja de escritura:

     · **La célula suelta**: el alumno recibe UNA nota —la retardada o la
       real, según la dirección— y escribe la célula entera.
     · **La cadena de retardos** (`cadenas.js`): se le da **el bajo
       entero** y escribe **la voz superior**, con sus ligaduras y sus
       barras, acabando en cadencia compuesta (Diego, 15/10/2026).

   Después pulsa «Comprobar» y se le dice, regla por regla, qué no
   cumple.

   Cómo se escribe (2.6 del documento de contrapunto):

     · se pulsa una casilla del pentagrama (o se llega a ella con ← →);
     · ↑ y ↓ mueven la nota UN GRADO DE LA ESCALA, no un semitono: en
       estos ejercicios se piensa en melodía;
     · ♯/♮ eleva o devuelve a natural el 6.º y el 7.º grado del menor,
       que es cosa del alumno y no de la aplicación;
     · «Ligar» une la nota con la siguiente de su voz, y las dos pasan a
       ser la misma nota: eso es lo que hace que un retardo sea un
       retardo;
     · la barra de compás se pone pulsando el hueco entre dos notas
       (2.5): el alumno ha de recordar que el retardo va en parte fuerte.

   Cómo se corrige (2.7): deciden las reglas Y la realización modelo, y
   las dos han de coincidir. En el nivel FÁCIL el enunciado dice el tipo
   y hay una sola respuesta; en el DIFÍCIL no lo dice, y entonces vale
   cualquiera de los retardos que caben sobre la nota dada
   (`Celulas.posibles`), que es lo que arrastra la decisión de Diego del
   15/10.

   Dos maneras de abrirla:

     · con una ficha en la dirección (`#f=…`): las células que pide el
       filtro, una detrás de otra. El filtro no mira el banco —las
       células se GENERAN— y lleva, además de la lección y el tipo:
           celulas: { tipos:[…], tonalidades:['Do M', 'la m', …],
                      dada: 'retardada' | 'real' | 'ambas',
                      nivel: 'facil' | 'dificil' }
           n      : cuántas
     · sin ficha: práctica libre, con los mandos a la vista.

   Las dos se guardan solas si el alumno ha entrado con su cuenta (`puente.js`).
   ===================================================================== */

(() => {
  'use strict';
  const $ = s => document.querySelector(s);
  const VOCES = ['alta', 'baja'];

  const estado = {
    tipo: 'celula',        // 'celula' | 'cadena'
    celula: null,          // la célula o la cadena en curso (el modelo)
    escrito: null,         // { momentos:[{alta,baja}], ligaduras:[{voz,desde}], barras:[k] }
    activa: null,          // { momento, voz }
    mal: [],               // casillas en rojo tras corregir
    modelo: null,          // el modelo con el que se corrigió (en difícil puede no ser el sorteado)
    fallos: [],            // los mensajes de la última corrección
    intentos: 0,
    acertada: false,
    visto: false,          // ¿se ha pedido ver la solución?
    lista: null,           // las células de la ficha, si hay ficha
    k: 0,
    filtro: null
  };

  /* ---------- Los dos ejercicios, detrás de la misma puerta ----------
     Todo lo que sigue —escribir, dibujar, corregir, oír— es igual para la célula y para la
     cadena; lo único que cambia es esto. Así la reja y la corrección se escriben una sola
     vez, que es también lo que hará falta cuando lleguen los esquemas del apartado 3. */
  const MODELOS = {
    celula: {
      enunciado: c => Celulas.enunciado(c),
      subtitulo: c => (Celulas.nivelDe(c) === 'dificil' ? ''
        : 'Retardo ' + (Celulas.CIFRA_TIPO[c.tipo] || c.tipo) + ' · ') + Teoria.nombreTonalidad(c.tonalidad),
      dadas: c => { const d = Celulas.dato(c); return [{ momento: d.momento, voz: d.voz }]; },
      ligadurasDadas: () => [],
      enBlanco: c => {
        const d = Celulas.dato(c);
        return {
          momentos: c.momentos.map((m, k) => ({
            alta: k === d.momento && d.voz === 'alta' ? m.alta : null,
            baja: k === d.momento && d.voz === 'baja' ? m.baja : null
          })),
          ligaduras: [], barras: []
        };
      },
      /* La nota de la que arranca una casilla vacía: la que se le da, que ya tiene delante. */
      arranque: c => Celulas.dato(c).nota,
      comprobar: (c, r) => Celulas.comprobar(c, {
        momentos: r.momentos, ligaduras: r.ligaduras, barra: r.barras.length ? r.barras[0] : null
      }),
      aSonido: (c, s) => Celulas.aSonido(c, s),
      explica: c => {
        const voz = v => (v === 'alta' ? 'la voz superior' : 'la voz inferior');
        let t = 'Preparación ' + c.intervalos[0] + '.ª · percusión ' + c.intervalos[1]
          + '.ª · resolución ' + c.intervalos[2] + '.ª. Se liga ' + voz(c.vozRetardada)
          + ' y resuelve bajando un grado; la nota real está en ' + voz(c.vozReal) + '.';
        if (c.sensible) t += ' La resolución lleva la sensible (' + Teoria.nombreEs(Teoria.nota(c.sensible), true) + ').';
        if (Celulas.nivelDe(c) === 'dificil') {
          const d = Celulas.dato(c);
          const otras = Celulas.posibles({ tonalidad: c.tonalidad, dada: c.dada, nota: d.nota, voz: d.voz });
          if (otras.length > 1) t += ' Sin decir el tipo valen ' + otras.length
            + ' retardos con esta misma nota: ' + otras.map(x => Celulas.CIFRA_TIPO[x.tipo] || x.tipo).join(', ') + '.';
        }
        return t;
      }
    },
    cadena: {
      enunciado: c => Cadenas.enunciado(c),
      subtitulo: c => Teoria.nombreTonalidad(c.tonalidad) + ' · cadencia compuesta ' + c.cadencia,
      dadas: c => Cadenas.dadas(c),
      ligadurasDadas: c => Cadenas.ligadurasDadas(c),
      /* La voz DADA se enseña entera; la otra, en blanco (266). */
      enBlanco: c => {
        const dada = Cadenas.vozDada(c);
        return {
          momentos: c.momentos.map(m => (dada === 'alta'
            ? { alta: m.alta, baja: null } : { alta: null, baja: m.baja })),
          ligaduras: Cadenas.ligadurasDadas(c).map(l => ({ voz: l.voz, desde: l.desde })),
          barras: []
        };
      },
      /* En la cadena no se da ninguna nota de la voz que escribe, así que se arranca de la
         que tiene al lado: tampoco adelanta nada, porque la está viendo. */
      arranque: c => c.momentos[0][Cadenas.vozDada(c)],
      comprobar: (c, r) => Cadenas.comprobar(c, r),
      aSonido: (c, s) => Cadenas.aSonido(c, s),
      explica: c => 'Cadena de ' + c.n + ' retardos 7–6 (se da ' + (Cadenas.vozDada(c) === 'alta' ? 'la voz superior' : 'el bajo') + '): cada resolución es la preparación de la '
        + 'siguiente. El último retardo es el de la tónica, que resuelve en la sensible, y la '
        + 'sensible sube a la tónica: cadencia compuesta ' + c.cadencia
        + (c.cadencia === 'perfecta' ? ' —las dos voces en tónica—.' : ' —una voz en tónica y otra en su tercera—.')
        + (c.sensible ? ' La sensible se escribe ' + Teoria.nombreEs(Teoria.nota(c.sensible), true) + '.' : '')
    }
  };
  const M = () => MODELOS[estado.tipo] || MODELOS.celula;

  /* LA FRANJA DE ARRIBA (decisión 266, Diego 16/10/2026): «indicar que se está trabajando
     la Unidad 2. Retardos, y entre paréntesis el nombre del cuadernillo». El rótulo lo da
     `Banco.rotuloLeccion`, que para `Co-2` escribe «Unidad 2» y no «Tema 1» porque esta
     lección sale de otro cuaderno; el nombre del cuaderno va detrás, entre paréntesis, y
     entero en el título emergente por si la pantalla lo recorta. */
  function ponLeccion(lec, titulo, cola) {
    const el = $('#leccion');
    const cu = Banco.cuadernoDe(lec);
    const base = titulo || Banco.rotuloLeccion(lec, Banco.LECCIONES[lec] || '');
    el.textContent = base + (cu && !titulo ? ' (' + cu.obra + ')' : '') + (cola || '');
    el.title = cu ? cu.obra : '';
  }

  /* ---------- Avisos ---------- */
  function aviso(txt, ms = 5000) {
    const a = $('#aviso');
    a.textContent = txt; a.hidden = false;
    clearTimeout(aviso.t);
    aviso.t = setTimeout(() => { a.hidden = true; }, ms);
  }

  /* ---------- Lo que se cuenta al registro ---------- */
  let instrumentoElegido = false;        // aquí no se recuerda de una vez para otra
  const escuchado = cual => Puente.escucha(cual, Sonido.instrumentoActual());

  /* La foto de un «Comprobar»: lo escrito en las dos voces y qué reglas fallan. El formato está
     declarado en el registro (armonizar, foto, versión 2): un campo de más y la rechaza.
     Va también lo que se le daba: la voz y, en el retardo suelto, qué nota y en qué nivel. */
  function fotoDelComprobar(reglas) {
    const e = estado.escrito, nota = n => (n ? Teoria.texto(n) : null);
    const foto = { bien: estado.acertada,
      momentos: e.momentos.map(m => ({ alta: nota(m.alta), baja: nota(m.baja) })),
      ligaduras: e.ligaduras.map(l => ({ voz: l.voz, desde: l.desde })), barras: e.barras.slice() };
    const c = estado.celula;
    if (estado.tipo === 'cadena') foto.voz_dada = Cadenas.vozDada(c);
    else {
      foto.voz_dada = Celulas.dato(c).voz;
      foto.nota_dada = Celulas.direccionDe(c);
      foto.nivel = Celulas.nivelDe(c);
    }
    if (reglas.length) foto.falla = reglas.slice(0, 20);
    return foto;
  }

  /* RETARDOS ES LA `Co-2` (Diego, 23/12/2026), y hasta ese día era la `Co-1`: así la nombran los
     enlaces ya repartidos, que han de seguir abriendo Retardos y contar como `Co-2`. Se traduce
     por el EJERCICIO, y no con una tabla de códigos: el día que exista de verdad una `Co-1`
     («Terceras y sextas»), traerá otro ejercicio y no la tocará nadie. */
  const RETARDOS = 'Co-2', DE_RETARDOS = ['celula', 'cadena'];
  function alDia(filtro) {
    const viejo = filtro.leccion === 'Co-1' && DE_RETARDOS.includes(filtro.ejercicio || 'celula');
    if (filtro.leccion && !viejo) return filtro;
    const f = Object.assign({}, filtro, { leccion: RETARDOS });
    if (f.titulo) f.titulo = String(f.titulo).replace(/^\s*Co-1(?!\d)/i, RETARDOS);
    return f;
  }

  /* EL TÍTULO EMPIEZA SIEMPRE POR EL CÓDIGO, `Co-2` (Diego, 22/12/2026): a la hoja del profesor
     llega el título, y es de ahí de donde se lee el tema. */
  function tituloDeFicha(filtro, lec, n) {
    const t = String(filtro.titulo || '').trim();
    if (t.startsWith(lec)) return t;
    return lec + ' · ' + (t || ['Contrapunto', n + (n === 1 ? ' ejercicio' : ' ejercicios'),
      Banco.codigoDeFicha(filtro)].join(' · '));
  }

  /* ---------- Los mandos de la práctica libre ---------- */
  function montarMandos() {
    const selTipo = $('#tipo');
    selTipo.appendChild(new Option('Mezclados', 'todos'));
    Object.keys(Celulas.TIPOS).forEach(id =>
      selTipo.appendChild(new Option(Celulas.CIFRA_TIPO[id] || id, id)));
    selTipo.value = 'todos';

    const selTon = $('#ton');
    selTon.appendChild(new Option('Todas las del curso', 'todas'));
    Celulas.TONALIDADES.forEach(t =>
      selTon.appendChild(new Option(Teoria.nombreCorto(t), t.tonica + '|' + t.modo)));
    selTon.value = 'C|mayor';

    /* La orquesta de cuerda por defecto: con un sonido sostenido se oye NACER la disonancia
       y resolverse, que es de lo que va el ejercicio (Diego, 14/10/2026). */
    const selInst = $('#inst');
    (Sonido.GRUPOS || []).forEach(gr => {
      const og = document.createElement('optgroup'); og.label = gr;
      Sonido.INSTRUMENTOS.filter(x => x.grupo === gr).forEach(x => og.appendChild(new Option(x.nombre, x.id)));
      selInst.appendChild(og);
    });
    selInst.value = Sonido.INSTRUMENTOS.some(x => x.id === 'cuerda') ? 'cuerda' : Sonido.instrumentoActual();
    Sonido.elegirInstrumento(selInst.value);
    selInst.addEventListener('change', () => {
      Sonido.parar(); Sonido.elegirInstrumento(selInst.value);
      instrumentoElegido = true;
      Puente.control('instrumento', selInst.value);
    });

    [selTipo, selTon, $('#dada'), $('#nivel')].forEach(s => s.addEventListener('change', otra));
    $('#ejercicio').addEventListener('change', () => { estado.tipo = $('#ejercicio').value; mandosDelTipo(); otra(); });
    mandosDelTipo();
  }

  /* En la cadena no hay tipo de retardo que elegir —son todas 7–6—, ni nota dada que escoger
     —se da el bajo entero—, ni niveles. Se esconden en vez de dejarlos sin efecto. */
  function mandosDelTipo() {
    const cadena = estado.tipo === 'cadena';
    ['#caja-tipo', '#caja-dada', '#caja-nivel'].forEach(id => { $(id).hidden = cadena; });
  }

  function opcionesLibres() {
    const t = $('#tipo').value;
    const ton = $('#ton').value;
    return {
      n: 1,
      tipos: t === 'todos' ? null : [t],
      tonalidades: ton === 'todas' ? null : [{ tonica: ton.split('|')[0], modo: ton.split('|')[1] }],
      dada: $('#dada').value,
      nivel: $('#nivel').value
    };
  }
  // Uno nuevo del tipo que toque, con lo que digan los mandos
  function sorteaUno() {
    const o = opcionesLibres();
    if (estado.tipo === 'cadena') return Cadenas.elegir({ n: 1, tonalidades: o.tonalidades })[0];
    return Celulas.elegir(o)[0];
  }

  /* ---------- La hoja en blanco ---------- */
  const dadaDe = c => M().dadas(c);
  const esDada = (k, voz) => M().dadas(estado.celula).some(d => d.momento === k && d.voz === voz);
  // Una ligadura DADA tampoco se toca: es la del bajo de la cadena
  const esLigaduraDada = (voz, desde) =>
    M().ligadurasDadas(estado.celula).some(l => l.voz === voz && l.desde === desde);

  /* ---------- Escribir ---------- */

  /* Mover una nota POR GRADOS DE LA ESCALA (2.6). La escalera es la escala natural de la
     tonalidad: subir o bajar es correrse una casilla en ella, de modo que en la menor se pasa
     de la a si y no de la a la♯. Las alteraciones las pone aparte el botón ♯/♮. */
  function mueve(nota, pasos, ton) {
    const esc = Celulas.escalera(ton);
    const i = esc.findIndex(n => Teoria.indice(n) === Teoria.indice(nota));
    const j = Math.min(esc.length - 1, Math.max(0, (i < 0 ? 0 : i) + pasos));
    return { letra: esc[j].letra, alt: esc[j].alt, octava: esc[j].octava };
  }

  // Las casillas atadas a una por ligaduras: una nota ligada es LA MISMA nota
  function atadas(k, voz) {
    const out = [{ momento: k, voz }];
    (estado.escrito.ligaduras || []).forEach(l => {
      if (l.voz !== voz) return;
      if (l.desde === k) out.push({ momento: k + 1, voz });
      if (l.desde + 1 === k) out.push({ momento: l.desde, voz });
    });
    return out;
  }

  /* UNA NOTA DADA NO SE TOCA NUNCA, ni siquiera a través de una ligadura (Diego, 16/10/2026).
     Sin esto, ligar la nota del enunciado con la de al lado la machacaba con la del alumno, y
     el ejercicio se corregía contra una nota que ya no era la que se había dado. */
  function ponNota(k, voz, nota) {
    atadas(k, voz).forEach(c => {
      if (esDada(c.momento, voz)) return;
      estado.escrito.momentos[c.momento][voz] = nota ? Object.assign({}, nota) : null;
    });
  }

  function mover(pasos) {
    const a = estado.activa;
    if (!a || !estado.celula) return;
    if (esDada(a.momento, a.voz)) { aviso('Esa nota viene dada: es la del enunciado y no se mueve.'); return; }
    const ton = estado.celula.tonalidad;
    const actual = estado.escrito.momentos[a.momento][a.voz];
    /* En una casilla vacía la primera flecha escribe la nota un grado por encima o por debajo
       de LA QUE SE DA. Es un punto de partida neutro —la nota dada la conoce el alumno— y no
       le adelanta nada de la solución. */
    const base = actual || M().arranque(estado.celula);
    ponNota(a.momento, a.voz, mueve(base, pasos, ton));
    tras();
  }

  /* ♯/♮ sobre el 6.º y el 7.º grado del menor (Diego, 2.6: «lo decide el alumno, no la
     aplicación»). En el resto de los grados y en el modo mayor no hay nada que decidir. */
  function alterar() {
    const a = estado.activa;
    if (!a || !estado.celula) return;
    if (esDada(a.momento, a.voz)) { aviso('Esa nota viene dada: es la del enunciado y no se altera.'); return; }
    const n = estado.escrito.momentos[a.momento][a.voz];
    if (!n) { aviso('Escribe primero la nota con las flechas.'); return; }
    const ton = estado.celula.tonalidad;
    const g = Teoria.textoGrado(n, ton);
    if (ton.modo !== 'menor' || !['6', '7'].includes(String(g).replace(/[^0-9]/g, ''))) {
      aviso('El ♯ y el ♮ son para el 6.º y el 7.º grado del menor, que es donde la escala cambia al subir y al bajar.');
      return;
    }
    const natural = Celulas.escalera(ton).find(x => Teoria.indice(x) === Teoria.indice(n));
    ponNota(a.momento, a.voz, { letra: n.letra, octava: n.octava, alt: n.alt > natural.alt ? natural.alt : natural.alt + 1 });
    tras();
  }

  function ligar() {
    const a = estado.activa;
    if (!a || !estado.celula) return;
    if (a.momento >= estado.escrito.momentos.length - 1) {
      aviso('La última nota no se liga con nada: no hay nota detrás.'); return;
    }
    if (esLigaduraDada(a.voz, a.momento)) { aviso('Esa ligadura viene dada: es la del bajo.'); return; }
    /* LA LIGADURA DE UNA NOTA DADA SÍ ES DEL ALUMNO (Diego, 16/10/2026: «no permite ligar la
       nota real que da el ejercicio»). Lo que no se toca es la ALTURA de la nota dada; la
       ligadura es parte de lo que hay que escribir —en el 6–7–6 de la dirección B, la nota
       real que se da es justamente la que se queda ligada en la resolución—. Lo único
       imposible es ligar dos notas dadas que son distintas. */
    const k = a.momento, v = a.voz;
    const aqui = estado.escrito.momentos[k][v], alla = estado.escrito.momentos[k + 1][v];
    const dadaAqui = esDada(k, v), dadaAlla = esDada(k + 1, v);
    const ls = estado.escrito.ligaduras;
    const i = ls.findIndex(l => l.voz === v && l.desde === k);
    if (i >= 0) ls.splice(i, 1);
    else {
      if (dadaAqui && dadaAlla && aqui && alla && Teoria.texto(aqui) !== Teoria.texto(alla)) {
        aviso('Esas dos notas vienen dadas y son distintas: no se pueden ligar.'); return;
      }
      ls.push({ voz: v, desde: k });
      /* Ligadas son LA MISMA nota. Manda la que venga dada; si no viene ninguna, la de
         delante, que es la que el alumno acaba de escribir. */
      if (dadaAlla) { if (alla) estado.escrito.momentos[k][v] = Object.assign({}, alla); }
      else if (aqui) estado.escrito.momentos[k + 1][v] = Object.assign({}, aqui);
    }
    tras();
  }

  function borrar() {
    const a = estado.activa;
    if (!a || !estado.celula) return;
    if (esDada(a.momento, a.voz)) { aviso('Esa nota viene dada: no se borra.'); return; }
    ponNota(a.momento, a.voz, null);
    tras();
  }

  /* Las barras son varias: en la célula una, en la cadena una por compás. Pulsar un hueco
     la pone o la quita, sin límite: donde van es cosa del alumno. */
  function barra(k) {
    const b = estado.escrito.barras;
    const i = b.indexOf(k);
    if (i >= 0) b.splice(i, 1); else b.push(k);
    b.sort((x, y) => x - y);
    tras();
  }

  // Después de cada cambio: la corrección anterior deja de valer
  function tras() {
    estado.mal = [];
    estado.fallos = [];
    estado.acertada = false;
    pintar();
  }

  /* Moverse de casilla con ← y →: las seis en orden de lectura */
  function andar(paso) {
    const n = estado.escrito.momentos.length;
    const casillas = [];
    for (let k = 0; k < n; k++) VOCES.forEach(v => casillas.push({ momento: k, voz: v }));
    const i = estado.activa
      ? casillas.findIndex(c => c.momento === estado.activa.momento && c.voz === estado.activa.voz) : -1;
    estado.activa = casillas[((i < 0 ? 0 : i + paso) + casillas.length) % casillas.length];
    pintar();
  }

  /* ---------- Corregir (2.7) ---------- */
  function comprobar() {
    const c = estado.celula;
    if (!c) return;
    const faltan = [];
    estado.escrito.momentos.forEach((m, k) => VOCES.forEach(v => { if (!m[v]) faltan.push({ momento: k, voz: v }); }));
    if (faltan.length) {
      estado.mal = faltan;
      estado.fallos = [{ regla: 'incompleta', mensaje: estado.tipo === 'cadena'
        ? 'Falta alguna nota de la voz superior: una por momento.'
        : 'Falta alguna nota: el retardo tiene seis, tres en cada voz.' }];
      estado.acertada = false;
      pintar();
      return;
    }
    estado.intentos++;
    /* En el nivel DIFÍCIL de la célula el enunciado no dice el tipo, de modo que valen todos
       los retardos que caben sobre la nota dada EN SU VOZ: se prueba con cada uno y se queda
       el que mejor le salga al alumno. Así no se le corrige contra un modelo que él no tenía
       por qué adivinar. En la cadena el bajo viene dado entero, de modo que la respuesta es
       una. */
    let modelos = [c];
    if (estado.tipo === 'celula' && Celulas.nivelDe(c) === 'dificil') {
      const d = Celulas.dato(c);
      const otras = Celulas.posibles({ tonalidad: c.tonalidad, dada: c.dada, nota: d.nota, voz: d.voz });
      if (otras.length) modelos = otras;
    }
    let mejor = null;
    modelos.forEach(m => {
      const r = M().comprobar(m, estado.escrito);
      const peso = (r.fallos ? r.fallos.length : 9) + (r.diferencias ? r.diferencias.length : 9);
      if (!mejor || r.bien || peso < mejor.peso) mejor = { r, m, peso };
      if (r.bien) mejor = { r, m, peso: -1 };
    });
    const r = mejor.r;
    estado.acertada = !!r.bien;
    estado.fallos = (r.fallos || []).slice();
    /* Si las reglas se cumplen pero no coincide con el modelo, se dice en qué se diferencia:
       es el otro lado del 2.7, donde mandan las dos cosas a la vez. */
    if (!r.bien && !estado.fallos.length && (r.diferencias || []).length) {
      estado.fallos.push({
        regla: 'modelo',
        mensaje: 'No hay ninguna regla rota, pero no es el retardo que se pide: mira '
          + r.diferencias.map(x => 'el momento ' + (x.momento + 1) + ' de la voz '
            + (x.voz === 'alta' ? 'superior' : 'inferior')).join(' y ') + '.'
      });
    }
    const casillas = [];
    (r.fallos || []).forEach(f => {
      if (typeof f.momento === 'number') VOCES.forEach(v => casillas.push({ momento: f.momento, voz: v }));
      (f.notas || []).forEach(x => { if (typeof x.momento === 'number') VOCES.forEach(v => casillas.push({ momento: x.momento, voz: v })); });
    });
    (r.diferencias || []).forEach(x => casillas.push({ momento: x.momento, voz: x.voz }));
    /* LA NOTA QUE DA EL ENUNCIADO NUNCA ESTÁ MAL (Diego, 16/10: «la nota, o notas, que da el
       ejercicio siempre debería aparecer en morado, para que no haya confusión»): se queda
       fuera del rojo aunque su momento sea el del fallo. */
    estado.mal = estado.acertada ? [] : casillas.filter(x => !esDada(x.momento, x.voz));
    estado.modelo = mejor.m;
    /* Lo que va al informe y al cuaderno: el ejercicio entero, bien o mal, y en qué intento
       (decisión 264). El «contenido» es el tipo de retardo, de modo que el profesor recibe
       los fallos repartidos por tipo sin tener que contarlos a mano. */
    const reglas = [...new Set((r.fallos || []).map(f => f.regla))];
    Registro.anotarUnidad({
      intento: estado.intentos,
      bien: estado.acertada,
      contenido: estado.tipo === 'cadena'
        ? 'Cadena de ' + c.n + ' retardos'
        : 'Retardo ' + (Celulas.CIFRA_TIPO[(mejor.m && mejor.m.tipo) || c.tipo] || c.tipo),
      falla: reglas
    });
    Puente.foto(estado.acertada ? 1 : 0, 1, fotoDelComprobar(reglas));
    if (!estado.lista && estado.acertada) Puente.terminar(Registro.resumen());
    pintar();
    if (estado.acertada) oir();
  }

  /* ---------- QUIÉN ES QUIÉN (Diego, 16/10/2026) ----------
     «Al indicar "la nota real" que dijera específicamente el nombre de la nota real —si es que
     la ha escrito bien el estudiante—, y si no la ha escrito bien, que lo diga.»

     Se nombra lo que está bien y no lo demás: la nota que se da sale siempre nombrada (es
     suya desde el principio) y la otra solo si es la que pedía el retardo, de modo que el
     comentario orienta sin chivar la solución. Se mide contra el modelo con el que se acaba
     de corregir, que en el nivel difícil no tiene por qué ser el que se sorteó. */
  const PERCUSION = 1;                       // el momento del medio: ahí están los dos papeles
  function papeles() {
    const m = estado.modelo;
    if (estado.tipo !== 'celula' || !m || !m.nombres) return '';
    const esc = estado.escrito.momentos[PERCUSION] || {};
    const suya = (voz, texto) => {
      const n = esc[voz];
      return n && Teoria.texto(n) === texto ? Teoria.nombreEs(n, true) : null;
    };
    const ret = suya(m.vozRetardada, m.nombres.retardada);
    const real = suya(m.vozReal, m.nombres.real);
    if (ret && real) return 'La <b>nota retardada</b> es ' + ret + ' y la <b>nota real</b>, ' + real + '.';
    if (ret) return 'La <b>nota retardada</b> es ' + ret + '; la que has escrito como <b>nota real</b> no es la que pide este retardo.';
    if (real) return 'La <b>nota real</b> es ' + real + '; la que has escrito como <b>nota retardada</b> no es la que pide este retardo.';
    return 'Ni la <b>nota retardada</b> ni la <b>nota real</b> que has escrito son las que pide este retardo.';
  }

  /* POR QUÉ ESTÁ BIEN: las dos cosas que hacen que un retardo sea un retardo, dichas con
     las notas que el alumno acaba de escribir —la preparación consonante y la resolución
     bajando un grado—. Sale del modelo con el que se le ha dado por bueno, que es el suyo. */
  function porqueEstaBien() {
    const m = estado.modelo || estado.celula;
    if (!m || !m.vozRetardada || !m.momentos) return null;
    const n = x => Teoria.nombreEs(x, true);
    const prep = m.momentos[0], res = m.momentos[m.momentos.length - 1];
    const ret = prep[m.vozRetardada];
    const par = x => n(x.baja) + '–' + n(x.alta);        // siempre de grave a aguda
    return {
      nota: n(ret),
      razones: [
        'está <b>preparada</b>, sonando antes en un intervalo consonante de '
          + m.intervalos[0] + '.ª (' + par(prep) + ')',
        'y <b>resuelve bajando una segunda</b> (movimiento melódico '
          + n(ret) + ' → ' + n(res[m.vozRetardada]) + ')'
      ]
    };
  }

  /* El retardo que hay que rotular: el de la solución cuando se está viendo, y el que el
     alumno ha escrito cuando ha acertado. En la cadena no hay papeles que nombrar. */
  function paraRotular(c) {
    if (estado.tipo !== 'celula') return null;
    const m = estado.visto ? c : (estado.acertada ? (estado.modelo || c) : null);
    return m && m.vozRetardada ? m : null;
  }
  function etiquetasDe(c) {
    const m = paraRotular(c);
    if (!m) return null;
    return [{ momento: 0, voz: m.vozRetardada, texto: 'preparación' },
      { momento: PERCUSION, voz: m.vozRetardada, texto: 'nota retardada',
        // En dos renglones, debajo del rótulo y centrado con él (decisión 267)
        apunte: ['(se vuelve disonante', 'con respecto a la nota real)'] },
      { momento: m.momentos.length - 1, voz: m.vozRetardada, texto: 'resolución' },
      { momento: PERCUSION, voz: m.vozReal, texto: 'nota real' }];
  }
  function flechasDe(c) {
    const m = paraRotular(c);
    return m ? [{ voz: m.vozRetardada, desde: PERCUSION, hasta: m.momentos.length - 1 }] : null;
  }

  /* ---------- Dibujar ---------- */
  function pintar() {
    const c = estado.celula;
    if (!c) return;
    $('#enunciado').textContent = M().enunciado(c);
    /* EL TIPO SOLO EN EL NIVEL FÁCIL (Diego, 15/10): «en el más fácil se dice el tipo en el
       enunciado. En el más difícil … no se indica —con lo que no se le da ninguna pista al
       alumno». En el difícil, pues, no se escribe en ninguna parte de la pantalla. */
    /* El contador de la ficha ya no va aquí, sino debajo de los botones y con todas sus
       palabras (Diego, 16/10): «Estás en la 3 de 8». */
    $('#tipo-pedido').textContent = M().subtitulo(c);

    const mio = estado.escrito;
    Reja.dibujar($('#reja'), {
      tonalidad: c.tonalidad,
      modelo: c.momentos,
      momentos: estado.visto ? c.momentos : mio.momentos,
      ligaduras: estado.visto ? c.ligaduras : mio.ligaduras,
      barras: estado.visto ? (c.barras || (c.barra !== undefined ? [c.barra] : [])) : mio.barras,
      dadas: dadaDe(c),
      /* QUIÉN ES QUIÉN SOBRE LAS NOTAS (Diego, 16/10): «aparecieran indicadas la nota real y
         la nota retardada», y con ellas «la preparación del retardo —la nota ligada de
         antes, que suena formando parte de un intervalo consonante— y la resolución —la nota
         que realiza un movimiento descendente de segunda—». Los tres momentos de la voz
         retardada, pues, y la nota real enfrente.

         Sale en DOS sitios: al ver la solución y **cuando el alumno acierta** («que se le
         muestre, no solo la leyenda en verde, sino la interpretación de lo que ha hecho»).
         Y es una interpretación de lo SUYO: cuando valen varios retardos —el nivel difícil,
         donde el enunciado no dice el tipo— se rotula el que él ha escrito, que es el modelo
         con el que se le acaba de dar por bueno, y no el que se sorteó. */
      etiquetas: etiquetasDe(c),
      /* Y la flecha que enseña el movimiento: de la nota retardada a su resolución, que es
         el gesto entero del retardo en un solo dibujo (Diego, 16/10). */
      flechas: flechasDe(c),
      activa: estado.visto ? null : estado.activa,
      mal: estado.visto ? [] : estado.mal,
      intervalos: true,
      soloLectura: estado.visto,
      titulo: M().enunciado(c),
      alSonar: momento => sonarMomento(momento),
      sonando: estado.sonando
    }, (k, que) => {
      if (estado.visto) return;
      if (que === 'barra') barra(k);
      else { estado.activa = { momento: k, voz: que }; pintar(); }
    });

    pintarMandos();
    pintarMensajes();

    /* La explicación en palabras: al ver la solución y también AL ACERTAR, y entonces la de
       lo que él ha escrito (Diego, 16/10). */
    const m = $('#momentos');
    const explicado = estado.visto ? c : (estado.acertada ? (estado.modelo || c) : null);
    m.hidden = !explicado;
    if (explicado) m.textContent = M().explica(explicado);
    $('#ver').textContent = estado.visto ? 'Volver a mi realización' : 'Ver la solución';
    // Antes del primer «Comprobar» no se ofrece, como en los demás modos (Diego, 21/12/2026)
    $('#ver').hidden = !estado.intentos;
    $('#comprobar').disabled = estado.visto;
    /* EL BOTÓN DICE LO QUE HACE (Diego, 16/10): en una ficha pasa al SIGUIENTE ejercicio de
       la ficha; en la práctica libre saca OTRO al azar. Y la leyenda lo nombra igual, que
       antes hablaba de un botón «Otro» que no existía.

       EN LA ÚLTIMA no puede decir «siguiente», porque no hay siguiente: lo que hace es
       volver a empezar la ficha, y eso es lo que dice. Lo que NO lleva el botón es el
       número —«Siguiente célula de 8»—: el número está justo debajo, en la leyenda, y un
       rótulo que cambia de largo en cada ejercicio se busca peor. */
    /* EL NOMBRE DEL EJERCICIO, EN PALABRAS DEL ALUMNO (Diego, 16/10/2026): «en vez de
       célula, que puede llevar a confusión con célula melódica —lo que vemos en análisis—,
       mejor retardo, porque retardo es lo que está trabajando». Por dentro sigue llamándose
       célula, que es como la nombra el documento de Schemata; lo que cambia es lo que se
       lee. Y cambia el género con ella, así que las frases van en una tabla y no cosidas. */
    const P = estado.tipo === 'cadena'
      ? { otro: 'Otra cadena', siguiente: 'Siguiente cadena', primero: 'Volver a la primera',
          este: 'esta cadena', aSiguiente: 'a la siguiente', ultimo: 'la última cadena',
          estas: 'Estás en la', avisa: 'La siguiente es la última.' }
      : { otro: 'Otro retardo', siguiente: 'Siguiente retardo', primero: 'Volver al primero',
          este: 'este retardo', aSiguiente: 'al siguiente', ultimo: 'el último retardo',
          estas: 'Estás en el', avisa: 'El siguiente es el último.' };
    const ultima = !!estado.lista && estado.k + 1 >= estado.lista.length;
    /* En la última, el botón lleva al FINAL de la ficha: la puntuación y las dos salidas
       —enviarla o repetirla—, como en la práctica armónica (decisión 264). */
    const rotulo = !estado.lista ? P.otro : (ultima ? 'Terminar y ver mi puntuación' : P.siguiente);
    $('#otra').textContent = rotulo;
    /* EL CONTADOR DE LA FICHA, debajo de los botones y junto a la leyenda (Diego, 16/10):
       «Estás en la 3 de 8», para que el alumno sepa cuánto le queda. Y un aviso en la
       penúltima, que es cuando conviene saber que se acaba. */
    if (estado.lista) {
      const n = estado.lista.length, k = estado.k + 1;
      $('#paso').innerHTML = (ultima
        ? 'Es ' + P.ultimo + ' de la ficha: al terminarlo, pulsa «' + rotulo + '». '
        : 'Al terminar ' + P.este + ', pulsa «' + rotulo + '» para pasar ' + P.aSiguiente + '. ')
        + '<b>' + P.estas + ' ' + k + ' de ' + n + '.</b>'
        + (!ultima && k + 1 === n ? ' ' + P.avisa : '');
    } else $('#paso').textContent = '';
  }

  function pintarMandos() {
    const a = estado.activa;
    const dice = $('#casilla-dice');
    const hay = !!a && !estado.visto;
    const dada = hay && esDada(a.momento, a.voz);
    dice.textContent = !hay ? 'Pulsa una casilla del pentagrama'
      : 'Momento ' + (a.momento + 1) + ' · voz ' + (a.voz === 'alta' ? 'superior' : 'inferior')
        + (dada ? ' (la nota dada)' : '');
    dice.classList.toggle('puesta', hay && !dada);
    ['subir', 'bajar', 'alterar', 'borrar'].forEach(id => { $('#' + id).disabled = !hay || dada; });
    /* LIGAR SÍ SE PUEDE SOBRE UNA NOTA DADA (Diego, 16/10): lo que no se mueve es su altura.
       Queda fuera la ligadura del bajo de una cadena, que viene dada como sus notas, y el
       caso imposible: dos notas dadas distintas. */
    const siguienteDada = hay && esDada(a.momento + 1, a.voz);
    const n1 = hay && estado.escrito.momentos[a.momento][a.voz];
    const n2 = hay && estado.escrito.momentos[a.momento + 1] && estado.escrito.momentos[a.momento + 1][a.voz];
    const dosDistintas = dada && siguienteDada && n1 && n2 && Teoria.texto(n1) !== Teoria.texto(n2);
    const puedeLigar = hay && a.momento < estado.escrito.momentos.length - 1
      && !esLigaduraDada(a.voz, a.momento) && !dosDistintas;
    $('#ligar').disabled = !puedeLigar;
    $('#ligar').classList.toggle('activo', !!(puedeLigar
      && estado.escrito.ligaduras.some(l => l.voz === a.voz && l.desde === a.momento)));
    $('#mandos-nota').hidden = estado.visto;
    $('#pista-barra').hidden = estado.visto;
  }

  function pintarMensajes() {
    const ul = $('#mensajes');
    ul.textContent = '';
    ul.classList.toggle('bien', estado.acertada);
    /* Quién es quién: solo después de corregir, y nunca mientras se ve la solución, que la
       nombra sobre las propias notas. */
    const p = $('#papeles');
    if (p) {
      const txt = estado.intentos && !estado.visto && !estado.acertada ? papeles() : '';
      p.innerHTML = txt; p.hidden = !txt;
    }
    if (estado.acertada) {
      ul.hidden = false;
      const li = document.createElement('li');
      /* UNA SOLA LÍNEA, Y QUE DIGA POR QUÉ ESTÁ BIEN (Diego, 16/10/2026: «simplifiquemos
         ruido… una sola línea que diga en verde: Bien: el retardo cumple las reglas, pues la
         nota retardada (fa3) está preparada, sonando antes en un intervalo consonante, y
         resuelve bajando una segunda»). El renglón de quién es quién se calla aquí: lo que
         hacía falta nombrar ya está en los rótulos sobre las notas. */
      const por = estado.tipo === 'celula' ? porqueEstaBien() : null;
      li.innerHTML = 'Bien: ' + (estado.tipo === 'cadena' ? 'la cadena' : 'el retardo')
        + ' cumple las reglas' + (por ? ', pues la <b>nota retardada</b> (' + por.nota + '):' : ' y coincide con la realización.')
        + (estado.intentos > 1 ? ' <span class="intentos">(en ' + estado.intentos + ' intentos)</span>' : '');
      if (por) {
        const sub = document.createElement('ul');
        sub.className = 'porques';
        por.razones.forEach(t => { const x = document.createElement('li'); x.innerHTML = t; sub.appendChild(x); });
        li.appendChild(sub);
      }
      ul.appendChild(li);
      return;
    }
    if (!estado.fallos.length) { ul.hidden = true; return; }
    ul.hidden = false;
    const dichos = new Set();
    estado.fallos.forEach(f => {
      if (dichos.has(f.mensaje)) return;          // una regla, un mensaje
      dichos.add(f.mensaje);
      const li = document.createElement('li');
      li.textContent = f.mensaje;
      ul.appendChild(li);
    });
  }

  /* ---------- Sonido ---------- */
  function sonando(si) {
    $('#parar').hidden = !si;
    $('#oir').disabled = si;
  }
  // Lo que suena es lo que hay escrito; si falta alguna nota, suena lo que haya
  function loQueSuena() {
    const m = estado.visto ? estado.celula.momentos : estado.escrito.momentos;
    return m.map((x, k) => ({
      notas: [x.baja, x.alta].filter(Boolean),
      segundos: k === 2 ? 1.9 : 0.95, momento: k
    })).filter(x => x.notas.length);
  }
  function oir() {
    if (!estado.celula) return;
    if (estado.visto) {
      Sonido.parar(); sonando(true);
      Sonido.secuencia(M().aSonido(estado.celula, 0.9), () => sonando(false));
      return;
    }
    const items = loQueSuena();
    if (!items.length) { aviso('Todavía no hay nada escrito que oír.'); return; }
    Sonido.parar();
    sonando(true);
    Sonido.secuencia(items, () => sonando(false));
  }
  function sonarMomento(k) {
    if (!estado.celula) return;
    const m = (estado.visto ? estado.celula.momentos : estado.escrito.momentos)[k];
    const notas = [m.baja, m.alta].filter(Boolean);
    if (!notas.length) { aviso('En ese momento todavía no hay ninguna nota.'); return; }
    escuchado('acorde');
    Sonido.parar();
    sonando(true);
    Sonido.secuencia([{ notas, segundos: 1.4 }], () => sonando(false));
  }

  /* ---------- Pasar de célula ---------- */
  function empezar(c) {
    estado.celula = c;
    estado.escrito = M().enBlanco(c);
    estado.activa = null;
    estado.mal = []; estado.fallos = []; estado.intentos = 0;
    estado.modelo = null;
    estado.acertada = false; estado.visto = false;
    if (!estado.lista) {
      const suelto = { tipo: 'ejercicio', titulo: RETARDOS + ' · Práctica libre', modo: 'contrapunto', n: 1 };
      Registro.iniciarPractica(Object.assign({ leccion: RETARDOS }, suelto));
      Puente.abrir(Object.assign({ repartida: false, lecciones: [RETARDOS], fragmentos: [c.id] }, suelto));
    }
    Registro.iniciarUnidad({
      k: estado.k, id: c.id,
      leccion: (estado.filtro && estado.filtro.leccion) || RETARDOS,
      modo: 'contrapunto',
      tonalidad: (() => { try { return Teoria.nombreCorto(c.tonalidad); } catch (e) { return ''; } })()
    });
    Puente.presentar(estado.k + 1, { instrumento: Sonido.instrumentoActual(), instrumento_de_entrada: !instrumentoElegido });
    pintar();
  }
  function otra() {
    Sonido.parar(); sonando(false);
    if (estado.lista) {
      if (estado.k + 1 >= estado.lista.length) { terminarFicha(); return; }
      estado.k++;
      empezar(estado.lista[estado.k]);
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    // Lo comprobado y dejado sin acertar también es un ejercicio terminado
    if (estado.intentos) Puente.terminar(Registro.resumen());
    const c = sorteaUno();
    if (!c) { aviso('Con lo que has pedido no sale nada. Prueba con otro tipo o con otra tonalidad.'); return; }
    empezar(c);
  }

  /* ---------- La ficha ---------- */
  function ficha() {
    const h = new URLSearchParams(location.hash.replace(/^#/, ''));
    if (!h.has('f')) return null;
    let filtro = null;
    try { filtro = Banco.decodificar(h.get('f')); } catch (e) {
      aviso('No se ha podido leer la ficha de la dirección.'); return null;
    }
    if (!filtro || filtro.modo !== 'contrapunto') {
      aviso('Esa ficha no es de contrapunto.'); return null;
    }
    filtro = alDia(filtro);
    const op = filtro.celulas || {};
    const tipo = filtro.ejercicio === 'cadena' ? 'cadena' : 'celula';
    const tons = (op.tonalidades || []).map(t => {
      try { return typeof t === 'string' ? Teoria.tonalidadDesdeTexto(t) : t; } catch (e) { return null; }
    }).filter(Boolean);
    const lista = tipo === 'cadena'
      ? Cadenas.elegir({ n: filtro.n || 6, tonalidades: tons.length ? tons : null, largos: op.largos, voz: op.voz })
      : Celulas.elegir({
        n: filtro.n || 8,
        tipos: op.tipos && op.tipos.length ? op.tipos : null,
        tonalidades: tons.length ? tons : null,
        dada: op.dada,
        nivel: op.nivel
      });
    if (!lista.length) { aviso('La ficha no ha podido sacar ningún ejercicio.'); return null; }
    return { filtro, lista, tipo };
  }

  /* =================================================================
     EL FINAL DE LA FICHA (decisión 264, Diego 16/10/2026)

     «Que al finalizar la ficha tenga la oportunidad de ver su puntuación total y el
     porcentaje de aciertos en el primer intento y tras corregir, y decidir si me lo envía
     —formulario de Google, como en los cuestionarios de práctica armónica— o repetir la
     tarea para mejorar la puntuación.»

     La puntuación es **sobre 10** y cuenta POR EJERCICIO: cada retardo vale lo mismo y la
     nota sale de los que salieron bien al primer intento (Diego: «si son 8, todo bien sería
     10»). Desde enero de 2027 no se envía: se guarda sola, y aquí se dice si llega al mínimo.
     ================================================================= */
  const coma = x => String(x).replace('.', ',');

  function nombreDeEjercicio(c) {
    const que = c.tipo ? 'Retardo ' + (Celulas.CIFRA_TIPO[c.tipo] || c.tipo)
      : 'Cadena de ' + c.n + ' retardos';
    let ton = '';
    try { ton = Teoria.nombreCorto(c.tonalidad); } catch (e) { ton = ''; }
    return que + (ton ? ' · ' + ton : '');
  }

  function terminarFicha() {
    Sonido.parar(); sonando(false);
    Registro.cerrarEjercicio();
    const r = Registro.resumen();
    const caja = $('#resultado');
    if (!r || !caja) return;
    Puente.terminar(r);
    const hechos = (r.ejercicios || []).filter(x => x.aciertos !== null).length;
    let h = '<h2>Ficha terminada <span class="pct">(' + hechos + ' de ' + r.previstos + ')</span></h2>';
    h += '<p class="nota-informe">Puntuación: <b>' + coma(r.nota10) + '</b> <span>sobre 10</span></p>';
    h += '<p class="desglose">Bien <b>al primer intento</b>: ' + r.aciertosPrimero + ' de ' + r.notas
      + ' (' + r.pctPrimero + ' %) · <b>tras corregir</b>: ' + r.aciertosFinal + ' de ' + r.notas
      + ' (' + r.pctFinal + ' %) · tiempo de trabajo ' + Registro.mmss(r.segundos) + '.</p>';
    h += '<ol class="resumen-ficha">';
    (estado.lista || []).forEach((c, k) => {
      const x = (r.ejercicios || []).find(e => e.k === k + 1);
      const dice = !x || x.aciertos === null ? '<span class="cif mal">sin hacer</span>'
        : x.aciertos ? '<span class="cif bien">bien' + (x.intentos > 1 ? ' (en ' + x.intentos + ' intentos)' : ' a la primera') + '</span>'
          : '<span class="cif mal">sin acertar</span>';
      h += '<li>' + nombreDeEjercicio(c) + ' — ' + dice + '</li>';
    });
    h += '</ol>';
    /* Cuenta la ficha ENTERA (decisión 64): así todas las filas que le llegan al profesor
       miden lo mismo. */
    const liston = Puente.liston();
    h += '<div class="informe">';
    if (!r.completa) {
      h += '<p class="ayuda-informe">Has comprobado <b>' + hechos + ' de ' + r.previstos + '</b>: '
        + 'para que cuente como terminada hay que comprobarlos todos.</p>';
    } else {
      if (liston !== null && r.nota10 < liston) {
        h += '<p class="ayuda-informe">Para que cuente hay que llegar al <b>' + coma(liston)
          + '</b>. Al repetirla salen ejercicios nuevos y cuenta tu mejor intento.</p>';
      }
      h += Puente.renglonFinal();
    }
    h += '<div class="botonera botonera-resultado">'
      + '<button type="button" id="cp-repetir" class="primario">Repetir la ficha</button></div></div>';
    caja.innerHTML = h;
    caja.hidden = false;
    // De la pantalla del ejercicio no queda nada: lo que toca ahora es el resultado
    ['#enunciado', '#tipo-pedido', '#reja', '#mandos-nota', '#pista-barra', '#papeles',
      '#mensajes', '#momentos', '#paso'].forEach(sel => { const e = $(sel); if (e) e.hidden = true; });
    const bot = document.querySelector('.botonera.obra'); if (bot) bot.hidden = true;
    $('#cp-repetir').addEventListener('click', () => location.reload());
    caja.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  /* ---------- El teclado ---------- */
  function teclado(e) {
    if (e.target && /^(INPUT|SELECT|TEXTAREA)$/.test(e.target.tagName)) return;
    if (e.key === 'Escape') { Sonido.parar(); sonando(false); return; }
    if (estado.visto) return;
    const t = {
      ArrowUp: () => mover(+1), ArrowDown: () => mover(-1),
      ArrowRight: () => andar(+1), ArrowLeft: () => andar(-1),
      l: ligar, L: ligar, s: alterar, S: alterar,
      Backspace: borrar, Delete: borrar, Enter: comprobar
    }[e.key];
    if (!t) return;
    e.preventDefault();
    t();
  }

  /* ---------- Arranque ---------- */
  async function arrancar() {
    /* Lo primero, la cuenta: al volver de entrar con Google, la ficha no está en la dirección
       hasta que esto termina. */
    await Puente.preparar({ repartida: () => new URLSearchParams(location.hash.replace(/^#/, '')).has('f') });
    montarMandos();
    const f = ficha();
    let primera;
    if (f) {
      estado.filtro = f.filtro;
      estado.tipo = f.tipo;
      estado.lista = f.lista;
      estado.k = 0;
      primera = f.lista[0];
      $('#mandos').hidden = true;                 // en una ficha no se elige: lo elige la ficha
      $('#ejercicio').value = estado.tipo;
      mandosDelTipo();
      const lec = f.filtro.leccion;
      ponLeccion(lec, f.filtro.titulo || '');
      /* LA FICHA SE REGISTRA (decisión 264), como la de la práctica armónica, de modo que la
         fila llega al cuaderno de siempre con su columna de modo, «Contrapunto». */
      const datos = { tipo: 'ficha', titulo: tituloDeFicha(f.filtro, lec, f.lista.length), modo: 'contrapunto', n: f.lista.length };
      Registro.iniciarPractica(Object.assign({ leccion: lec }, datos));
      Puente.abrir(Object.assign({ repartida: true, lecciones: [lec], filtro: f.filtro, fragmentos: f.lista.map(c => c.id) }, datos));
    } else {
      ponLeccion(RETARDOS, '', ' · práctica libre');
      primera = sorteaUno();
    }
    $('#subir').addEventListener('click', () => mover(+1));
    $('#bajar').addEventListener('click', () => mover(-1));
    $('#alterar').addEventListener('click', alterar);
    $('#ligar').addEventListener('click', ligar);
    $('#borrar').addEventListener('click', borrar);
    $('#comprobar').addEventListener('click', comprobar);
    $('#oir').addEventListener('click', () => { escuchado(estado.visto ? 'propuesta' : 'propio'); oir(); });
    $('#parar').addEventListener('click', () => { Sonido.parar(); sonando(false); });
    $('#ver').addEventListener('click', () => { estado.visto = !estado.visto; if (estado.visto) Puente.solucion(); Sonido.parar(); sonando(false); pintar(); });
    $('#otra').addEventListener('click', otra);
    document.addEventListener('keydown', teclado);
    /* Si cambia la ficha de la dirección sin salir de la página —el alumno pulsa otro
       enlace de Classroom estando ya aquí—, el navegador NO vuelve a cargar: solo cambia la
       almohadilla. Sin esto, la página seguía con la ficha anterior y el alumno habría hecho
       la de la semana pasada. Nada de esta pantalla toca la dirección, así que recargar es
       seguro. */
    window.addEventListener('hashchange', () => location.reload());
    empezar(primera);
  }

  /* Una ventana a las tripas PARA LAS COMPROBACIONES, como `Sonido.contextoAudio`: la prueba
     en navegador escribe la célula entera pulsando los mandos de verdad, y para saber cuándo
     ha llegado a la nota que busca necesita leer lo escrito. Solo lee. */
  window.Contrapunto = {
    celula: () => estado.celula,
    escrito: () => estado.escrito,
    activa: () => estado.activa,
    acertada: () => estado.acertada,
    intentos: () => estado.intentos
  };

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', arrancar);
  else arrancar();
})();
