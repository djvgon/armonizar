/* =====================================================================
   banco.js — El banco de fragmentos con etiquetas, y las fichas.

   Un BANCO es una lista de fragmentos ya analizados. Cada entrada guarda la
   música (una voz o las dos), las respuestas admisibles que dio el motor y un
   puñado de ETIQUETAS que salen solas del propio análisis: lección, tonalidad,
   modo, alteraciones de la armadura, número de notas y de compases, qué cifras
   y qué grados usa la respuesta modelo, si modula y un nivel de dificultad.

   Una FICHA es un filtro sobre el banco más un tipo de ejercicio: «ocho
   armonizaciones de bajo de la lección A3-5, de nivel 1 a 3». La página del
   alumno lee el banco publicado (banco.json, junto a la aplicación), aplica el
   filtro, baraja y encadena los ejercicios que salgan.

   Uso:
     Banco.entrada(fragmento, {leccion, fuente, autor, obra, repertorio, acordes, formulaTST})
         → una entrada con sus etiquetas, o null si el fragmento no sirve
     Banco.nivel(entrada, modo)       → nivel 1-5 ajustado al tipo de ejercicio
     Banco.filtrar(entradas, filtro)  → las que cumplen el filtro
     Banco.elegir(entradas, filtro, vistos) → N de las que cumplen: las que el alumno tiene
                                        menos vistas; sin saberlo, al azar
     Banco.ejercicio(entrada, filtro) → un ejercicio listo para la página del alumno
     Banco.codificar(filtro) / Banco.decodificar(texto)   → para el #f= de la URL
     Banco.MODOS                      → los cuatro tipos, con su nombre

   Nada de esto necesita conexión ni servidor: el banco es un archivo .json que
   el profesor descarga del configurador y sube al repositorio.
   ===================================================================== */

const Banco = (() => {

  const VERSION = 2;          // 2: el índice de A4 del 28/12/2026 (ver INDICE_ANTERIOR)

  /* `pagina` es la portada de cada tipo: una dirección distinta por tipo de ejercicio, para
     que Classroom etiquete el enlace con el nombre que le corresponde (decisión 58). Todas
     llevan al mismo index.html conservando el ejercicio. */
  const MODOS = [
    { id: 'cifrar', nombre: 'Análisis', ajuste: -1, voz: 'bajo', pagina: 'analisis.html', etiqueta: 'Análisis armónico' },
    { id: 'armonizar', nombre: 'Armonización de bajo', ajuste: 0, voz: 'bajo', pagina: 'armonizacion-bajo.html', etiqueta: 'Armonización de melodía de bajo' },
    { id: 'audicion', nombre: 'Audición', ajuste: 1, voz: 'bajo', pagina: 'audicion.html', etiqueta: 'Reconocimiento auditivo' },
    { id: 'soprano', nombre: 'Armonización de soprano', ajuste: 1, voz: 'soprano', pagina: 'armonizacion-soprano.html', etiqueta: 'Armonización de melodía de soprano' },
    /* CONTRAPUNTO (Diego, 15/10/2026: «el piloto va dentro de armonizar, como modo nuevo»;
       el rótulo es el suyo: «Se queda contrapunto»). Es el tipo de los retardos a dos voces
       y, más adelante, de las cadenas y los esquemas: UN solo tipo para los tres, para que
       el cuaderno de resultados gane una columna y no tres.

       Dos cosas lo separan de los otros cuatro, y las dos están dichas aquí:

         `banco: false` — NO sale de banco.json. Sus ejercicios se GENERAN (`Celulas`), de
             modo que no es un filtro de fragmentos y no tiene que aparecer en el
             desplegable de tipos del configurador, que es el del banco.
         `voz: null` — no es un ejercicio de una voz dada. Deja adrede en nada los caminos
             del banco que preguntan `e[vozDeModo(modo)]`: ningún fragmento del banco es un
             ejercicio de contrapunto, y así el filtro no puede colar uno por descuido.

       Su página es la del alumno, no una portada que reenvíe a index.html: la reja de
       escritura no tiene nada que ver con las casillas de cifrado. */
    { id: 'contrapunto', nombre: 'Contrapunto', ajuste: 0, voz: null, banco: false, pagina: 'contrapunto.html', etiqueta: 'Contrapunto: retardos a dos voces' }
  ];
  const modoDe = id => MODOS.find(m => m.id === id) || MODOS[1];
  const vozDeModo = id => modoDe(id).voz;
  const paginaDeModo = id => modoDe(id).pagina;

  /* Los dos avisos que son DE UNA VOZ. Se escriben una sola vez para poder reconocerlos
     después: un aviso de la melodía no tiene por qué tapar el ejercicio de bajo. */
  const AVISO_BAJO = 'alguna nota del bajo se queda sin cifra posible';
  const AVISO_SOPRANO = 'alguna nota de la melodía se queda sin acorde posible';

  /* ---------- Etiquetas ---------- */

  // Nivel base (1-5) del fragmento, por la música: cuántas notas, cuántas cifras
  // distintas usa el modelo, cuántas alteraciones tiene la armadura, si es menor
  // y si modula. El tipo de ejercicio se suma después (ver nivel()).
  function nivelBase(et) {
    let p = 0;
    p += et.notas <= 4 ? 0 : et.notas <= 7 ? 1 : et.notas <= 11 ? 2 : 3;
    const distintas = (et.cifras || []).length;
    p += distintas <= 2 ? 0 : distintas <= 4 ? 1 : 2;
    p += et.alteraciones <= 1 ? 0 : et.alteraciones <= 3 ? 1 : 2;
    if (et.modo === 'menor') p += 1;
    if (et.modula) p += 2;
    return p <= 1 ? 1 : p <= 3 ? 2 : p <= 5 ? 3 : p <= 7 ? 4 : 5;
  }

  // Nivel de una entrada para un tipo de ejercicio: el manual, si lo hay, o el
  // calculado; armonizar una soprano cuesta más que armonizar un bajo, y ver ya
  // la realización (Análisis) cuesta menos.
  function nivel(entrada, modo) {
    const base = entrada.nivelManual || (entrada.etiquetas && entrada.etiquetas.nivel) || 1;
    const n = base + (modo ? modoDe(modo).ajuste : 0);
    return Math.max(1, Math.min(5, n));
  }

  /* ---------- Construir una entrada a partir de un fragmento importado ---------- */

  /* ---------- LA REJILLA DE ACORDES (decisión 238) ----------
     Diego, 4/10/2026. Dos observaciones suyas, en este orden:
     «Aunque haya una blanca, que pueda haber sobre ella dos números de acorde… el la de la
     soprano sirve tanto para el sol negra como para el fa negra»; y después: «las corcheas
     de la soprano no todas implican cambio de acorde, sino que las armonías van al ritmo
     de las notas del bajo… también puede suceder que sea el bajo el que se mueva en
     corcheas y la soprano en ritmo de acorde: por ejemplo, el do corchea del final, que no
     le corresponde acorde ninguno».

     Esto es RITMO ARMÓNICO, y hasta aquí la aplicación no lo tenía: daba por supuesto que
     cada nota escrita lleva un acorde y solo uno. En un fragmento de práctica eso es cierto
     porque las dos voces se escriben al mismo paso; en música de verdad no.

     LA REGLA. No manda ninguna de las dos voces: manda el PULSO. Hay acorde en cada
     momento en que ataca alguna de las dos voces y ese momento cae en parte del compás;
     lo que ataca a contratiempo es nota de paso, bordadura o escapada, y no lleva acorde.
     Así sale bien en los dos sentidos —la blanca de la soprano recibe los dos acordes de
     las dos negras del bajo, y el do corchea del bajo no recibe ninguno— sin tener que
     decidir quién lleva la voz cantante. Además se exige que las DOS voces estén sonando:
     donde el bajo calla no hay acorde, que es lo que pasa en la anacrusa.

     LO QUE LA REGLA NO VE: una armonía sincopada de verdad, que cambie a contratiempo.
     Para eso —y para cualquier excepción— el profesor retoca la rejilla a mano en el
     configurador, y lo que él marque manda (la rejilla viaja en `opciones.rejilla`).

     QUÉ SE GUARDA. En la entrada, las dos voces TAL COMO ESTÁN ESCRITAS y, aparte,
     `rejilla`: los momentos en que hay acorde, en negras desde el principio del fragmento.
     Las respuestas van por ACORDE, no por nota, y las dos voces tienen por fuerza las
     mismas, que para eso es la misma armonía. Al construir el ejercicio, la voz se
     REMUESTREA sobre la rejilla —en cada acorde, la nota que está sonando—, de modo que el
     motor, la corrección, el recorrido y el registro siguen viendo exactamente un acorde
     por nota y no se enteran de nada. La voz escrita viaja aparte, solo para dibujarla. */

  // Acontecimientos de una voz con su momento absoluto, en negras desde el principio
  function conTiempo(compases) {
    const out = [];
    let t = 0;
    (compases || []).forEach(c => c.forEach(([n, d]) => { out.push({ nota: n, dur: d, t }); t += d; }));
    return out;
  }

  // Momento en que empieza cada compás (y, al final, el final del fragmento)
  function iniciosDeCompas(compases) {
    const out = [];
    let t = 0;
    (compases || []).forEach(c => { out.push(t); c.forEach(([, d]) => { t += d; }); });
    out.push(t);
    return out;
  }

  /* El PULSO del compás, en negras: 4/4 y 3/4 → negra · 2/2 → blanca · 6/8, 9/8 y 12/8 →
     negra con puntillo · 3/8 → corchea. Es lo que decide qué es «caer en parte». */
  function pulso(compas) {
    const num = (compas && compas[0]) || 4, den = (compas && compas[1]) || 4;
    if (den === 2) return 2;
    if (den === 8) return (num % 3 === 0 && num > 3) ? 1.5 : 0.5;
    if (den === 16) return 0.25;
    return 1;
  }

  // ¿Suena esa voz en ese momento? (dentro de una nota, no de un silencio ni fuera)
  function sonandoEn(evs, t) {
    for (let i = 0; i < evs.length; i++) {
      const e = evs[i];
      if (t >= e.t - 0.01 && t < e.t + e.dur - 0.01) return e.nota !== null && e.nota !== undefined;
    }
    return false;
  }

  /* Los momentos que PODRÍAN llevar acorde: ataca alguna de las dos voces y las dos están
     sonando. Es la lista que se le ofrece al profesor en el configurador para marcar y
     desmarcar; la regla del pulso solo elige dentro de ella. */
  function candidatas(cb, cs) {
    const eb = conTiempo(cb), es = conTiempo(cs);
    if (!eb.length || !es.length) return [];
    const ts = [];
    eb.concat(es).forEach(e => {
      if (e.nota === null || e.nota === undefined) return;
      if (!ts.some(x => Math.abs(x - e.t) < 0.01)) ts.push(e.t);
    });
    ts.sort((a, b) => a - b);
    return ts.filter(t => sonandoEn(eb, t) && sonandoEn(es, t));
  }

  // ¿Cae ese momento en parte del compás?
  function enParte(t, inicios, p) {
    let inicio = 0;
    for (let i = 0; i < inicios.length - 1; i++) if (t >= inicios[i] - 0.01) inicio = inicios[i];
    const q = (t - inicio) / p;
    return Math.abs(q - Math.round(q)) < 0.01;
  }

  // La rejilla que propone la regla: las candidatas que caen en parte
  function rejillaAutomatica(cb, cs, compas) {
    const inicios = iniciosDeCompas(cb && cb.length ? cb : cs);
    const p = pulso(compas);
    return candidatas(cb, cs).filter(t => enParte(t, inicios, p));
  }

  /* La voz vista desde la rejilla: un acontecimiento por acorde, con la nota que esté
     sonando en ese momento. Cada uno dura hasta el acorde siguiente (el último, hasta el
     final), y se guarda en el compás en el que empieza. */
  function enRejilla(compases, rejilla) {
    if (!rejilla || !rejilla.length) return compases;
    const evs = conTiempo(compases);
    const inicios = iniciosDeCompas(compases);
    const total = inicios[inicios.length - 1];
    const fuera = (compases || []).map(() => []);
    rejilla.forEach((t, i) => {
      const hasta = (i + 1 < rejilla.length) ? rejilla[i + 1] : total;
      let nota = null;
      for (let q = 0; q < evs.length; q++) {
        const e = evs[q];
        if (t >= e.t - 0.01 && t < e.t + e.dur - 0.01) { nota = e.nota; break; }
      }
      let ci = 0;
      for (let q = 0; q < inicios.length - 1; q++) if (t >= inicios[q] - 0.01) ci = q;
      if (fuera[ci]) fuera[ci].push([nota, Math.max(hasta - t, 0.25)]);
    });
    return fuera;
  }

  /* LA NOTA REAL DE LA MELODÍA EN CADA ACORDE (decisión 238, Diego 4/10/2026: «ese si
     corchea no es nota real, sino nota de paso en tiempo fuerte, y la nota real es el do
     –buf, qué lío para computarlo como regla, eh?–, y lo mismo con el fa♯: la nota real es
     el mi de a continuación»).

     Una nota de paso puede caer EN PARTE, justo donde empieza el acorde. Entonces la nota
     que representa a la melodía en ese acorde no es la que ataca con él, sino la siguiente.
     Y no es ningún lío de computar, porque el BAJO lo dice: en estos fragmentos está
     escrito y ya lo ha analizado el motor. De las notas de la melodía que ATACAN dentro del
     acorde se toma la primera que forme acorde con el bajo —la que cabe en alguno de los
     cifrados que el motor admite ahí—; si ninguna cabe, o si la melodía no ataca en ese
     tramo porque viene ligada, se deja la que suena, que es lo de siempre.

     La prueba es la misma que usa `preferir` para poner delante el acorde que encaja con la
     otra voz, de modo que las dos piezas hablan del mismo acorde.

     Devuelve una lista por acorde: la nota elegida, o `null` cuando es la de siempre. */
  function notasReales(compasesS, rejilla, vb, respuestasBajo, ton, mods) {
    if (!rejilla || !rejilla.length || !respuestasBajo || !compasesS) return null;
    const evS = conTiempo(compasesS).filter(e => e.nota !== null && e.nota !== undefined);
    if (!evS.length) return null;
    const bajos = Teoria.notasDeCompases(vb).map(n => Teoria.nota(n));
    const total = iniciosDeCompas(compasesS).slice(-1)[0];
    let tons = null;
    try { tons = Teoria.tonalidadesPorNota({ compases: vb, tonalidad: ton, modulaciones: mods || [] }); }
    catch (e) { tons = null; }
    const clase = n => Teoria.clase(Teoria.nota(n));
    let alguna = false;
    const fuera = rejilla.map((t, i) => {
      const hasta = (i + 1 < rejilla.length) ? rejilla[i + 1] : total;
      const dentro = evS.filter(e => e.t >= t - 0.01 && e.t < hasta - 0.01);
      if (dentro.length < 2 || !bajos[i]) return null;        // nada que elegir
      const tonI = (tons && tons[i]) || ton;
      const cabe = nota => (respuestasBajo[i] || []).some(id => {
        try {
          const tt = Teoria.tonParaBajo(id, bajos[i], tonI, Teoria.nota(nota));
          return [clase(bajos[i]), ...Teoria.vocesSuperiores(id, bajos[i], tt).map(v => Teoria.clase(v))]
            .includes(clase(nota));
        } catch (e) { return false; }
      });
      if (cabe(dentro[0].nota)) return null;                  // la que ataca ya es la buena
      const buena = dentro.slice(1).find(e => cabe(e.nota));
      if (!buena) return null;                                // ninguna cabe: se deja como está
      alguna = true;
      return buena.nota;
    });
    return alguna ? fuera : null;
  }

  // Aplica las notas reales a la voz ya remuestreada (una por acorde, en orden)
  function conNotasReales(compases, reales) {
    if (!reales || !reales.length) return compases;
    let i = 0;
    return (compases || []).map(c => c.map(([n, d]) => {
      const nueva = reales[i++];
      return [nueva || n, d];
    }));
  }

  /* Dónde cae cada modulación cuando se pasa a la rejilla: el índice que traía era de
     notas escritas y pasa a ser de acordes. Se va al primer acorde que empiece en esa
     nota o después de ella, que es donde empieza a regir la tonalidad nueva. */
  function modulacionesEnRejilla(mods, compases, rejilla) {
    if (!rejilla || !rejilla.length || !mods || !mods.length) return mods || [];
    const notas = conTiempo(compases).filter(e => e.nota !== null && e.nota !== undefined);
    return mods.map(m => {
      const e = notas[m.nota];
      if (!e) return m;
      let k = rejilla.findIndex(t => t >= e.t - 0.01);
      if (k < 0) k = rejilla.length - 1;
      return Object.assign({}, m, { nota: k });
    });
  }

  // Por cada nota de una voz, la nota de la otra que suena a la vez (fija el modelo)
  function companera(propios, otros) {
    if (!otros || !otros.length || !propios || !propios.length) return null;
    const propias = MusicXML.conTiempos(propios), otras = MusicXML.conTiempos(otros);
    if (!propias.length || !otras.length) return null;
    return propias.map(p => {
      let mejor = null;
      otras.forEach(o => { if (o.tiempo <= p.tiempo + 0.01) mejor = o.nota; });
      return mejor;
    });
  }

  /* La voz escrita que no se usa solo REORDENA las admisibles: pone delante la que
     encaja con ella. No añade ni quita ninguna; las demás armonizaciones correctas
     siguen siendo válidas.
     Ordena cada lista de admisibles poniendo delante el acorde que contiene la nota que
     suena a la vez en la OTRA voz, para que el modelo del bajo y el de la melodía hablen
     del mismo acorde. No toca las notas que fijó la sintaxis de la cadencia (`fijados`):
     ahí manda la regla de Diego —subdominante antes de la dominante, dominante antes de
     la tónica— por encima de la coincidencia entre las dos voces. */
  function preferir(respuestas, compases, comp, ton, mods, esSop, fijados, modeloOtra) {
    if (!comp) return respuestas;
    const ej = { compases, tonalidad: ton, modulaciones: mods || [] };
    let tons;
    try { tons = Teoria.tonalidadesPorNota(ej); } catch (e) { return respuestas; }
    const notas = Teoria.notasDeCompases(compases);
    /* LA CLASE DE ALTURA, SIN DEPENDER DE LA OCTAVA (4/10/2026). `Teoria.bajoDe` devuelve
       el bajo del acorde SIN octava —solo le hace falta decir qué nota es—, y la clase se
       calcula a partir de la nota midi, que sin octava sale NaN. La comparación daba
       siempre falso y esta preferencia NO SE ESTABA APLICANDO NUNCA en la melodía: el
       modelo del fragmento acababa siendo el primero que proponía el motor y no el acorde
       que de verdad encaja con el bajo escrito. Se le pone una octava cualquiera, que para
       comparar clases de altura da igual. */
    const clase = n => {
      const x = Teoria.nota(n);
      return Teoria.clase(x.octava === undefined ? { letra: x.letra, alt: x.alt, octava: 3 } : x);
    };
    return respuestas.map((adm, i) => {
      if (!adm || adm.length < 2 || !comp[i] || !notas[i]) return adm;
      if (fijados && fijados[i]) return adm;
      let bueno = null;
      try {
        const cuadra = id => {
          if (esSop) {
            const pr = Ejercicios.par(id);
            const t = Teoria.tonParaAcorde(pr.romano, pr.cifra, tons[i], notas[i]);
            const b = Teoria.bajoDe(pr.romano, pr.cifra, t);
            return b && clase(b) === clase(comp[i]);
          }
          const t = Teoria.tonParaBajo(id, notas[i], tons[i], comp[i]);
          return [clase(notas[i]), ...Teoria.vocesSuperiores(id, notas[i], t).map(v => Teoria.clase(v))].includes(clase(comp[i]));
        };
        const buenos = adm.filter(cuadra);
        /* Y ENTRE LOS QUE CUADRAN, EL DEL MISMO CIFRADO QUE LA OTRA VOZ (4/10/2026). Sobre
           un mismo bajo caben el 6 y el 6/5̸ —con séptima y sin ella—, y mirando solo la
           nota del bajo se quedaba el primero que propusiera el motor. Cuando la otra voz
           ya tiene su modelo, se toma el acorde que dice lo mismo que ella, de modo que el
           bajo y la melodía del fragmento describen la MISMA armonía. */
        bueno = (modeloOtra && buenos.find(id => Ejercicios.cifraDe(id) === modeloOtra[i])) || buenos[0] || null;
      } catch (e) { bueno = null; }
      return bueno ? [bueno, ...adm.filter(x => x !== bueno)] : adm;
    });
  }

  function analizar(compases, ton, mods, esSop, opciones) {
    const ej = {
      modo: esSop ? 'soprano' : 'armonizar',
      tonalidad: ton,
      compas: opciones.compas || [4, 4],
      compases,
      repertorio: opciones.repertorio || Ejercicios.REPERTORIO_RO,
      modulaciones: (mods || []).map(m => ({ nota: m.nota, tonalidad: { tonica: m.tonalidad.tonica, modo: m.tonalidad.modo } }))
    };
    // La lista de acordes de la lección vale para las dos maneras: en la melodía limita los
    // candidatos y en el bajo dice si se admiten las dominantes secundarias (II+6).
    if (opciones.acordes && opciones.acordes.length) ej.acordes = opciones.acordes.slice();
    // La otra voz escrita, nota a nota: el motor la usa para elegir entre las admisibles
    if (!esSop && opciones.companera) ej.companera = opciones.companera;
    if (esSop && opciones.formulaTST === false) ej.formulaTST = false;
    let prop;
    try { prop = esSop ? Reglas.proponerSoprano(ej) : Reglas.proponer(ej); } catch (e) { return null; }
    if (!prop || !prop.length) return null;
    const respuestas = prop.map(p => (p.admisibles || []).slice());
    const fijados = prop.map(p => !!(p && p.fijado));
    if (respuestas.some(r => !r.length)) return { respuestas, fijados, incompleto: true, ej };
    return { respuestas, fijados, incompleto: false, ej };
  }

  /* Un fragmento acaba en la tónica (cadencia) o en la dominante (semicadencia). Si el
     último acorde no es ni lo uno ni lo otro, es que la tonalidad del final no es la que
     dice el fragmento: falta un rótulo de vuelta a la tonalidad de partida, o sobra la
     modulación. Se avisa para que el profesor lo arregle en la partitura. */
  function finalExtrano(parte, ton, compas) {
    try {
      const notas = Teoria.notasDeCompases(parte.compases).map(n => Teoria.nota(n));
      const i = parte.respuestas.length - 1;
      const id = (parte.respuestas[i] || [])[0];
      if (!id || !notas[i]) return null;
      const tons = Teoria.tonalidadesPorNota({ tonalidad: ton, compas, compases: parte.compases, modulaciones: parte.modulaciones || [] });
      const rom = Teoria.romano(id, notas[i], tons[i]);
      if (rom === 'I' || rom === 'V') return null;
      return 'el fragmento acaba en el ' + rom + ' de ' + Teoria.nombreCorto(tons[i])
        + ', ni cadencia ni semicadencia: revisa la tonalidad del final (quizá falta el rótulo de vuelta a la tonalidad de partida)';
    } catch (e) { return null; }
  }

  /* ---- La tonalidad que de verdad cuadra ----
     Una armadura sirve para dos tonalidades, y la app elige entre ellas por cómo empieza y
     cómo acaba el fragmento. Eso falla en las SEMICADENCIAS: un fragmento en la menor que
     acaba en mi se lee como mi menor si la armadura no lo desmiente, porque acabar en la
     tónica es el indicio más fuerte. La prueba definitiva la da el repertorio de la
     lección: si con la tonalidad deducida hay notas del bajo que no admiten ningún acorde,
     esa tonalidad es la equivocada. Entonces se prueban las candidatas
     (Teoria.tonalidadesCandidatas: la relativa, la última nota como tónica y la última nota
     como 5.º grado) y se toma la primera en la que TODAS las notas del bajo tienen cifra.
     Solo se aplica cuando hay bajo y el fragmento no modula: en el bajo dado cada nota ha
     de llevar acorde, así que quedarse sin cifra es prueba de verdad; en una melodía de
     soprano no lo es. */
  /* ¿La armadura escrita es de verdad la del fragmento? Si la tonalidad corregida lleva
     las mismas alteraciones, solo se había equivocado el MODO (una armadura vale para dos
     tonalidades) y no hay nada que arreglar en la partitura: se corrige en silencio. Si
     lleva otras, la armadura está mal escrita y hay que decírselo al profesor. */
  const armaduraMal = (escrita, real) => {
    try { return Teoria.armadura(escrita) !== Teoria.armadura(real); } catch (e) { return false; }
  };
  const avisoDeArmadura = (escrita, real, ultimaBajo) => {
    let semi = false;
    try { semi = !!ultimaBajo && Teoria.grado(Teoria.nota(ultimaBajo), real).grado === 5; } catch (e) { semi = false; }
    return 'la armadura escrita es la de ' + Teoria.nombreCorto(escrita)
      + ', pero con ella hay notas del bajo que se quedan sin cifra: el fragmento está en '
      + Teoria.nombreCorto(real) + (semi ? ' y acaba en semicadencia sobre la dominante' : '')
      + '. Corrige la armadura en la partitura.';
  };

  /* ---- La sensible manda sobre el modo (decisión 97, regla de Diego) ----
     Una armadura vale para dos tonalidades, la mayor y su relativa menor, y hasta ahora
     el modo solo se corregía cuando la lectura mayor dejaba alguna nota del bajo sin
     cifra. Pero hay una prueba mucho más directa y más temprana, que es la que usa Diego
     al mirar la partitura: **si aparece la sensible de la relativa menor, el pasaje está
     en menor**. Con armadura de un bemol, un do♯ significa re menor y no Fa mayor; y lo
     mismo en todos los tonos.
     Esa sensible sola no bastaría: el do♯ podría ser la tercera de una dominante
     secundaria del VI en Fa mayor (V/vi). Por eso va con la subregla del RELIEVE
     (decisión 98): decide la nota en la que el pasaje **insiste** —empezar y acabar en
     ella, llegar a ella por salto, destacarla con un cambio de dirección—, no el conjunto
     de notas que emplea, que se resume en una escala y no distingue Do mayor de re dórico.
     Si el pasaje insiste en fa, es Fa mayor con un V/vi de paso; si insiste en re, es re
     menor. En el empate manda la sensible, que es la prueba más fuerte de las dos. */
  function modoPorLaSensible(ton, notas) {
    if (!ton || ton.modo !== 'mayor' || !notas.length) return null;
    let menor = null;
    try {
      menor = Teoria.tonalidadesCandidatas(ton, notas, null)
        .find(t => t.modo === 'menor' && Teoria.armadura(t) === Teoria.armadura(ton)) || null;
    } catch (e) { return null; }
    if (!menor) return null;
    try {
      const sept = Teoria.escalaNatural(menor)[6];          // 7.º grado natural de la menor
      const hay = notas.some(n => n.letra === sept.letra && n.alt === sept.alt + 1);   // …elevado
      if (!hay) return null;
      // El relieve decide entre las dos: la mayor solo se conserva si insiste MÁS que la menor
      return Teoria.relieveDeTonica(ton, notas) > Teoria.relieveDeTonica(menor, notas) ? null : menor;
    } catch (e) { return null; }
  }

  function tonalidadQueCuadra(f, op, hayB, hayS) {
    const ton = f.tonalidad;
    if ((f.modulacionesBajo || []).length || (f.modulacionesSoprano || []).length) return ton;
    /* La sensible de la relativa menor, antes que nada: vale con bajo o sin él, y vale
       aunque la lectura mayor no deje ninguna nota sin cifra, que es justo el caso que se
       colaba (decisión 97). */
    let todas = [];
    try {
      if (hayB) Teoria.notasDeCompases(f.compasesBajo).forEach(n => todas.push(Teoria.nota(n)));
      if (hayS) Teoria.notasDeCompases(f.compasesSoprano).forEach(n => todas.push(Teoria.nota(n)));
    } catch (e) { todas = []; }
    const porSensible = modoPorLaSensible(ton, todas);
    if (porSensible) return porSensible;
    if (!hayB) return ton;
    const prueba = t => {
      try {
        const r = analizar(f.compasesBajo, t, null, false, Object.assign({}, op, { companera: null }));
        return !!r && !r.incompleto;
      } catch (e) { return false; }
    };
    if (prueba(ton)) return ton;
    let notas;
    try {
      notas = Teoria.notasDeCompases(f.compasesBajo).map(n => Teoria.nota(n));
      if (hayS) Teoria.notasDeCompases(f.compasesSoprano).forEach(n => notas.push(Teoria.nota(n)));
    } catch (e) { return ton; }
    const ultima = notas.length ? Teoria.notasDeCompases(f.compasesBajo).slice(-1)[0] : null;
    /* Las candidatas, ordenadas por el RELIEVE de su tónica (decisión 98): si varias
       admiten todas las notas, gana aquella en cuya tónica insiste de verdad el pasaje.
       Es un desempate estable, así que el orden anterior se conserva cuando empatan. */
    const cands = Teoria.tonalidadesCandidatas(ton, notas, ultima)
      .map((t, k) => ({ t, k, r: Teoria.relieveDeTonica(t, todas.length ? todas : notas) }))
      .sort((a, b) => b.r - a.r || a.k - b.k)
      .map(x => x.t);
    return cands.find(prueba) || ton;
  }

  /* fragmento: lo que devuelve MusicXML.importar / MuseScore.importar.
     opciones: {leccion, fuente, repertorio, acordes, formulaTST}. */
  function entrada(fragmento, opciones = {}) {
    const f = fragmento;
    const compas = f.compas || [4, 4];
    const hayB = Teoria.numeroDeNotas(f.compasesBajo || []) > 0;
    const hayS = Teoria.numeroDeNotas(f.compasesSoprano || []) > 0;
    if (!hayB && !hayS) return null;
    const op = Object.assign({ compas }, opciones);
    const ton = tonalidadQueCuadra(f, op, hayB, hayS);
    // Solo se avisa (y se marca con ?) si la ARMADURA está mal; si solo se había
    // equivocado el modo dentro de la misma armadura, la corrección es firme y silenciosa
    const cambiada = !Teoria.mismaTonalidad(ton, f.tonalidad) && armaduraMal(f.tonalidad, ton);
    const ultimaBajo = hayB ? (Teoria.notasDeCompases(f.compasesBajo).slice(-1)[0] || null) : null;

    const partes = {};
    const avisos = [];
    if (cambiada) avisos.push(avisoDeArmadura(f.tonalidad, ton, ultimaBajo));
    /* LA REJILLA SOLO EN MÚSICA DE VERDAD (decisión 238). Un fragmento es «real» cuando
       dice de qué obra viene, que es el mismo criterio con el que ya los separa el filtro
       del configurador, y hacen falta las dos voces: la rejilla nace de compararlas. En los
       fragmentos de práctica las dos voces se escriben al mismo paso, cada nota lleva su
       acorde y todo sigue exactamente igual que antes. */
    const esReal = !!String(opciones.obra || f.obra || '').trim();
    const aMano = Array.isArray(opciones.rejilla) && opciones.rejilla.length;
    const rejilla = (esReal && hayB && hayS)
      ? (aMano
        ? opciones.rejilla.slice().sort((a, b) => a - b)      // la que marcó el profesor
        : rejillaAutomatica(f.compasesBajo, f.compasesSoprano, compas))
      : null;
    /* ¿VA ESTE FRAGMENTO POR CORCHEAS? (Diego, 10/10/2026: «un 2/4 en tempo lento funciona
       como un 4/4 en tempo medio: las negras del 4/4 suelen ser corcheas en el 2/4 lento, y
       cada corchea puede llevar un acorde»).
       La rejilla automática solo acepta los momentos que caen EN PARTE —en 2/4, la negra—,
       de modo que en un fragmento de ritmo armónico más rápido se quedarían fuera la mitad
       de los acordes y el ejercicio saldría mermado sin decir nada. Aquí se cuenta cuántos
       momentos con las dos voces sonando se han descartado por caer fuera de parte: no es un
       error —en la música de verdad hay notas de paso a punta y pala, y justo por eso se
       filtran—, pero sí un motivo para mirar la rejilla. Se cuenta solo cuando la rejilla la
       ha puesto el programa: si el profesor ya la marcó a mano, no hay nada que avisar. */
    const fueraDeParte = (rejilla && !aMano)
      ? Math.max(0, candidatas(f.compasesBajo, f.compasesSoprano).length - rejilla.length) : 0;
    // Las dos voces vistas desde la rejilla; sin rejilla, las escritas tal cual
    const vb = rejilla ? enRejilla(f.compasesBajo, rejilla) : f.compasesBajo;
    let vs = rejilla ? enRejilla(f.compasesSoprano, rejilla) : f.compasesSoprano;
    let reales = null;                       // notas de paso en tiempo fuerte, si las hay

    if (hayB) {
      const mods = modulacionesEnRejilla(f.modulacionesBajo, f.compasesBajo, rejilla);
      const r = analizar(vb, ton, mods, false,
        Object.assign({}, op, { companera: hayS ? companera(vb, vs) : null }));
      if (r) {
        partes.bajo = {
          // La voz TAL COMO ESTÁ ESCRITA; las respuestas van por acorde, no por nota
          compases: f.compasesBajo,
          modulaciones: (mods || []).map(m => ({ nota: m.nota, tonalidad: { tonica: m.tonalidad.tonica, modo: m.tonalidad.modo } })),
          // El bajo NO pasa por preferir(): la voz compañera ya entra en el motor
          // (ej.companera), de modo que la eligen las reglas y no un retoque posterior.
          respuestas: r.respuestas
        };
        if (r.incompleto) avisos.push(AVISO_BAJO);
        const fin = finalExtrano({ compases: vb, respuestas: r.respuestas, modulaciones: mods }, ton, compas);
        if (fin) avisos.push(fin);
        /* Y AHORA, con el bajo ya analizado, se mira si alguna nota de la melodía que cae en
           parte es nota de paso. El bajo se analizó con la nota que ataca como compañera: no
           se vuelve a analizar con la corregida, porque la compañera solo sirve para elegir
           entre los cifrados que YA son admisibles, y una nota extraña no cabe en ninguno,
           de modo que allí no estaba influyendo en nada. */
        if (rejilla && hayS) {
          reales = notasReales(f.compasesSoprano, rejilla, vb, r.respuestas, ton, mods);
          if (reales) vs = conNotasReales(vs, reales);
        }
      }
    }
    if (hayS) {
      const mods = modulacionesEnRejilla(f.modulacionesSoprano, f.compasesSoprano, rejilla);
      const r = analizar(vs, ton, mods, true, op);
      if (r) {
        partes.soprano = {
          compases: f.compasesSoprano,
          modulaciones: (mods || []).map(m => ({ nota: m.nota, tonalidad: { tonica: m.tonalidad.tonica, modo: m.tonalidad.modo } })),
          respuestas: preferir(r.respuestas, vs, hayB ? companera(vs, vb) : null, ton, mods, true, r.fijados,
            (partes.bajo && partes.bajo.respuestas) ? partes.bajo.respuestas.map(a => a[0]) : null)
        };
        /* La nota que representa a la melodía en cada acorde cuando no es la que ataca con
           él: hace falta guardarla, porque es lo que el ejercicio pone en la casilla y de
           ella salen el grado y la comprobación. Se guarda SOLO cuando la hay. */
        if (reales) partes.soprano.reales = reales.slice();
        if (r.incompleto) avisos.push(AVISO_SOPRANO);
      }
    }
    if (!partes.bajo && !partes.soprano) return null;

    const base = {
      id: opciones.id || null,
      leccion: opciones.leccion || '',
      leccionNombre: opciones.leccionNombre || '',
      leccionRepertorio: (opciones.repertorio || []).slice(),
      leccionAcordes: (opciones.acordes || []).slice(),
      fuente: opciones.fuente || '',
      titulo: opciones.titulo || '',
      /* DE QUÉ OBRA VIENE (decisión 198, Diego 29/9/2026: «quiero tomarlos de partituras de
         música… que luego pudiera identificar de dónde provienen»). `fuente` es el nombre
         del ARCHIVO del que se importó; esto es la obra. Sale del texto `@…` de la
         partitura, y el profesor puede escribirlo o corregirlo a mano en el configurador.
         NO entra en la huella del sello —`contenidoArmonico` solo mira la música y las
         respuestas—, así que se le puede poner la procedencia a un fragmento ya cerrado sin
         reabrirlo: comprobado sobre los 26 cerrados, 0 sellos rotos. */
      autor: opciones.autor || f.autor || '',
      obra: opciones.obra || f.obra || '',
      // Dónde ver la partitura de verdad (decisión 199): una dirección de internet
      enlace: opciones.enlace || f.enlace || '',
      /* CON QUÉ PASAJE DEL BANCO AUDITIVO SE CORRESPONDE (acuerdo con el chat auditivo,
         apartados 4 y 6; 9/10/2026): `{fragmento, desde, hasta}`, los compases de la obra.
         Con esto la pantalla del alumno abre la partitura del pasaje y suena la grabación.
         Viene escrito en el archivo del ejercicio y lo lee el importador. Como la
         procedencia, NO entra en la huella del sello: se le puede poner a un fragmento ya
         cerrado sin reabrirlo. */
      auditivo: opciones.auditivo || f.auditivo || null,
      tonalidad: { tonica: ton.tonica, modo: ton.modo },
      tonalidadSegura: f.tonalidadSegura !== false && !cambiada,
      // Si la armadura de la partitura no era la del fragmento, se guarda para poder avisar
      armaduraEscrita: cambiada ? { tonica: f.tonalidad.tonica, modo: f.tonalidad.modo } : null,
      ultimaBajo: cambiada ? ultimaBajo : null,      // solo hace falta para redactar ese aviso
      compas: compas.slice(),
      /* LA REJILLA DE ACORDES (decisión 238): los momentos del fragmento que llevan
         acorde, en negras desde el principio. Va en la entrada y no en cada voz porque la
         armonía es una sola: las dos voces tienen por fuerza los mismos acordes. `null`
         en todo lo que no sea música real a dos voces, y entonces nada cambia. */
      rejilla: rejilla,
      /* Cuántos acordes posibles ha descartado la rejilla automática por caer fuera de parte
         (10/10/2026). Solo se guarda cuando los hay, para no ensuciar el banco; es
         informativo —NO va a `avisos`, que apartan el fragmento de las fichas— y queda fuera
         de la huella del sello, como la procedencia. */
      bajo: partes.bajo || null,
      soprano: partes.soprano || null,
      nivelManual: null,
      avisos
    };
    if (fueraDeParte) base.fueraDeParte = fueraDeParte;
    /* LAS CUATRO VOCES ESCRITAS (decisión 200, Diego 30/9/2026: «me interesa que se
       conserven las cuatro voces tal como las he escrito»). Se guardan las TRES de arriba
       —tenor, contralto y soprano, del grave al agudo—, una por nota del bajo; la cuarta es
       el bajo, que ya está en `bajo.compases`. Es la misma forma que devuelve
       `Realizacion.realizar`, así que la partitura las dibuja sin enterarse.

       Se exige que cada acorde traiga sus tres notas y que haya tantos acordes como notas
       tiene el bajo: si los dos pentagramas no van al mismo ritmo, no hay manera de saber
       qué acorde va con qué nota y es mejor decirlo que inventárselo. */
    const arriba = Array.isArray(f.acordes) ? f.acordes : [];
    if (partes.bajo && arriba.length) {
      const nB = Teoria.numeroDeNotas(f.compasesBajo || []);
      const aTres = arriba.filter(a => a && a.length >= 3).length;
      /* UNA SOLA CONDICIÓN: QUE HAYA ALGÚN ACORDE A CUATRO VOCES (decisión 216, 30/9/2026;
         rehace la 206). Con eso se sabe que el pentagrama de arriba es una armonización y
         no una melodía, y entonces se guarda ENTERA, tal como está escrita.
         Las dos versiones anteriores exigían además un mínimo de notas en CADA acorde
         —tres primero, dos después— y las dos dejaron fuera música de verdad: la sonata de
         Beethoven adelgaza a tres voces, y el tema de John Williams se queda en dos voces
         en un par de sitios. Donde el compositor escribió menos, se guardan menos; donde no
         escribió nada, va un hueco (`null`) y la partitura no dibuja ahí nada de arriba.
         Rellenarlo con el motor sería cambiarle la música. */
      if (aTres) {
        base.voces = arriba.map(a => (Array.isArray(a) && a.length ? a.slice() : null));
        /* Y SE MIRAN: las voces escritas entraban sin que nadie buscara paralelas, y al alumno
           se le enseñan como modelo (decisión 255, Diego 15/10/2026: «se te ha colado una
           octava paralela flagrante… que no aparezca más»). Como `fueraDeParte`, es
           informativo y queda FUERA de la huella del sello: no cambia la música, avisa de
           ella. No va a `avisos`, que apartarían el fragmento de las fichas: lo que se hace
           con un fragmento así lo decide Diego. */
        try {
          const malas = Realizacion.paralelasEnVoces(Teoria.notasDeCompases(f.compasesBajo || []), base.voces);
          if (malas.length) base.paralelas = malas.map(x => x.texto);
        } catch (e) { /* si no se pueden mirar, no se inventa nada */ }
      }
    }
    /* Y, con la armonización del compositor delante, el modelo de cada nota sale de ella
       (decisión 219) y no de lo que el motor deduciría del bajo a secas. */
    const fuera = modeloDeLoEscrito(base);
    if (fuera.length) base.acordesFuera = fuera;
    etiquetar(base);
    return base;
  }

  /* ---------- EL CIFRADO QUE DE VERDAD ESTÁ ESCRITO (decisión 219) ----------

     Diego, 30/9/2026: «¿quién ha asignado esas armonías a cada nota del bajo? No se
     corresponden con los acordes que aparecen en la armonización que he subido».

     Tenía razón, y el fallo era de raíz. Los cifrados admisibles de cada nota salían del
     motor mirando SOLO EL BAJO —la regla de la octava, la sintaxis funcional, el repertorio
     de la lección— sin mirar ni una vez las voces que él había escrito encima. En el tema de
     John Williams eso daba diez modelos de veinte que no eran los de la partitura, casi
     todos por lo mismo: el motor lee tríadas donde el compositor escribe séptimas.

     Cuando el fragmento trae la armonización del compositor, la pregunta «¿qué acorde es
     este?» no es una conjetura: está ahí escrita. Así que se deduce de las notas y ese
     cifrado pasa a ser el MODELO. Los demás siguen siendo admisibles —son alternativas
     legítimas para un ejercicio de armonización de bajo—, pero el ● lo pone la partitura. */

  /* De las notas que suenan a la cifra que las describe. Devuelve null si no hay ninguna
     que cuadre: más vale decirlo que inventarse un acorde. */
  function cifraDeLoEscrito(bajo, arriba, ton) {
    if (!bajo || !Array.isArray(arriba) || !arriba.length) return null;
    let bajoN;
    try { bajoN = Teoria.nota(bajo); } catch (e) { return null; }
    const suena = new Set();
    try { [bajo, ...arriba].forEach(x => { if (x) suena.add(Teoria.clase(Teoria.nota(x))); }); }
    catch (e) { return null; }
    if (suena.size < 3) return null;          // con dos sonidos no se distingue un acorde
    /* `puedenFaltar`: qué miembros del acorde se admite no oír. Siempre la QUINTA, que a
       cuatro voces se suprime a cada paso. Se prueba primero así; y solo si nada cuadra, se
       admite además que falte la TERCERA —pasa cuando la textura adelgaza justo ahí— y
       únicamente si entonces queda UNA sola cifra posible: si quedaran dos, adivinar sería
       peor que callarse. */
    const busca = puedenFaltar => {
      const casan = [];
      Object.keys(Teoria.CIFRADOS).forEach(id => {
        let pide, fund;
        try {
          pide = [bajoN, ...Teoria.vocesSuperiores(id, bajoN, ton)];
          fund = Teoria.fundamental(id, bajoN, ton);
        } catch (e) { return; }
        if (!fund) return;
        const papel = x => (((Teoria.indice(x) - Teoria.indice(fund)) % 7) + 7) % 7;
        const clases = pide.map(x => Teoria.clase(x));
        // No puede sonar nada ajeno al acorde…
        if ([...suena].some(c => !clases.includes(c))) return;
        // …ni faltar ninguna de sus notas, salvo las que se admita
        if (pide.some(x => !suena.has(Teoria.clase(x)) && !puedenFaltar.includes(papel(x)))) return;
        casan.push({ id, miembros: pide.filter(x => suena.has(Teoria.clase(x))).length });
      });
      return casan;
    };
    let casan = busca([4]);                   // 4 = la quinta
    if (!casan.length) {
      const flojo = busca([4, 2]);            // 2 = la tercera
      if (flojo.length === 1) casan = flojo;
    }
    if (!casan.length) return null;
    /* Varias cifras pueden describir las mismas notas: fa–la–do–mi♭ en Si♭ M es «7» (la
       séptima diatónica del V) y «7+» (el V7 con su sensible). Se antepone el cifrado de
       DOMINANTE, que es el más preciso —el mismo criterio que usa el arpegio en las reglas—
       y, después, el que más notas del acorde tiene escritas. */
    casan.sort((a, b) => (Teoria.DOMINANTES.includes(b.id) ? 1 : 0) - (Teoria.DOMINANTES.includes(a.id) ? 1 : 0)
      || b.miembros - a.miembros);
    return casan[0].id;
  }

  /* Pone delante, en cada nota del bajo, el cifrado que está escrito. Devuelve la lista de
     números de nota cuyo acorde escrito NO estaba entre los admisibles: son los que se
     salen del repertorio de la lección y hay que mirar con calma —si no se añadieran, el
     ejercicio daría por mala la respuesta que trae la partitura—. */
  function modeloDeLoEscrito(e) {
    if (!e || !e.bajo || !Array.isArray(e.voces) || !e.voces.length) return [];
    const notas = Teoria.notasDeCompases(e.bajo.compases || []);
    const resp = e.bajo.respuestas || [];
    if (notas.length !== e.voces.length || notas.length !== resp.length) return [];
    const tons = Teoria.tonalidadesPorNota({
      compases: e.bajo.compases, tonalidad: e.tonalidad,
      modulaciones: e.bajo.modulaciones || [], melodica: e.bajo.melodica || []
    });
    const fuera = [];
    notas.forEach((n, i) => {
      const id = cifraDeLoEscrito(n, e.voces[i] || [], tons[i] || e.tonalidad);
      if (!id) return;
      if (!resp[i].includes(id)) { resp[i] = [id, ...resp[i]]; fuera.push(i + 1); }
      else if (resp[i][0] !== id) resp[i] = [id, ...resp[i].filter(x => x !== id)];
    });
    return fuera;
  }

  /* Recalcula las ETIQUETAS y los avisos de una entrada a partir de lo que tiene dentro
     (las dos voces y sus respuestas), sin volver a analizar nada. Es lo que hace falta
     cuando el profesor corrige a mano el cifrado o la tonalidad de un fragmento del banco:
     la música y las respuestas son las suyas, pero las etiquetas —cifras, grados, nivel,
     si modula— han de volver a salir de ahí. */
  function etiquetar(e) {
    const ton = e.tonalidad;
    const compas = e.compas || [4, 4];
    const partes = { bajo: e.bajo || null, soprano: e.soprano || null };
    const avisos = [];
    // La armadura escrita no era la del fragmento: el aviso va con la entrada y sobrevive
    // a que se vuelvan a calcular las etiquetas
    if (e.armaduraEscrita) avisos.push(avisoDeArmadura(e.armaduraEscrita, ton, e.ultimaBajo));
    if (partes.bajo) {
      if ((partes.bajo.respuestas || []).some(r => !r || !r.length)) avisos.push(AVISO_BAJO);
      /* El final se mira sobre la voz VISTA DESDE LA REJILLA (decisión 238): las respuestas
         van por acorde, y la voz escrita puede tener más notas que acordes —el do corchea
         del final de la Marcha no lleva ninguno—. Comparando una cosa con la otra, el
         último cifrado caía sobre la nota equivocada y salía un aviso falso. */
      const vb = e.rejilla ? enRejilla(partes.bajo.compases, e.rejilla) : partes.bajo.compases;
      const fin = finalExtrano({ compases: vb, respuestas: partes.bajo.respuestas, modulaciones: partes.bajo.modulaciones }, ton, compas);
      if (fin) avisos.push(fin);
    }
    if (partes.soprano && (partes.soprano.respuestas || []).some(r => !r || !r.length)) avisos.push(AVISO_SOPRANO);
    e.avisos = avisos;
    // Etiquetas: todas salen del análisis
    const principal = partes.bajo || partes.soprano;
    const esSopPrincipal = !partes.bajo;
    const modelo = principal.respuestas.map(r => r[0]).filter(Boolean);
    const cifras = [], grados = [];
    modelo.forEach(id => {
      const cifra = esSopPrincipal ? Ejercicios.cifraDe(id) : id;
      if (cifra && !cifras.includes(cifra)) cifras.push(cifra);
    });
    if (esSopPrincipal) modelo.forEach(id => { const p = Ejercicios.par(id); const r = Teoria.gradoEscrito(p.romano, p.cifra); if (r && !grados.includes(r)) grados.push(r); });

    const et = {
      voces: partes.bajo && partes.soprano ? 'ambas' : (partes.bajo ? 'bajo' : 'soprano'),
      // Cuántas casillas tiene el ejercicio: con rejilla son los acordes, no las notas escritas
      notas: e.rejilla ? (principal.respuestas || []).length : Teoria.numeroDeNotas(principal.compases),
      compases: principal.compases.length,
      modo: ton.modo,
      alteraciones: Math.abs(Teoria.armadura(ton)),
      modula: (principal.modulaciones || []).length > 0,
      // ¿Trae la armonización entera, escrita por el profesor? (decisión 200)
      cuatro: !!(e.voces && e.voces.length),
      cifras,
      grados
    };
    et.nivel = nivelBase(et);
    e.etiquetas = et;
    return e;
  }

  /* ---------- Retocar la rejilla a mano (decisión 238) ----------
     La regla del pulso acierta en lo corriente, pero no lo ve todo: una armonía sincopada
     de verdad cambia a contratiempo, y una nota de paso del bajo en tiempo fuerte lleva
     casilla sin merecerla. Para eso el profesor quita y pone acordes en el configurador, y
     lo que él marque manda. Aquí se rehace el fragmento con la rejilla nueva: la música
     escrita y todo lo que lo describe se quedan como están; lo que se vuelve a calcular son
     los acordes de las dos voces, que es lo que la rejilla cambia. */

  // Dónde cae un momento: número de compás y de tiempo, los dos empezando en 1
  function posicionDe(t, compases, compas) {
    const inicios = iniciosDeCompas(compases);
    let ci = 0;
    for (let i = 0; i < inicios.length - 1; i++) if (t >= inicios[i] - 0.01) ci = i;
    return { compas: ci + 1, tiempo: (t - inicios[ci]) / pulso(compas) + 1 };
  }

  /* El camino de vuelta de `modulacionesEnRejilla`: el índice vuelve a ser de notas
     escritas, que es lo que `entrada` espera recibir. */
  function modulacionesEnNotas(mods, compases, rejilla) {
    if (!rejilla || !rejilla.length || !mods || !mods.length) return mods || [];
    const notas = conTiempo(compases).filter(e => e.nota !== null && e.nota !== undefined);
    return mods.map(m => {
      const t = rejilla[m.nota];
      if (t === undefined) return m;
      let k = notas.findIndex(e => e.t >= t - 0.01);
      if (k < 0) k = notas.length - 1;
      return Object.assign({}, m, { nota: k });
    });
  }

  function rehacerConRejilla(e, rejilla) {
    if (!e || !e.bajo || !e.soprano) return null;
    const f = {
      compasesBajo: e.bajo.compases,
      compasesSoprano: e.soprano.compases,
      modulacionesBajo: modulacionesEnNotas(e.bajo.modulaciones, e.bajo.compases, e.rejilla),
      modulacionesSoprano: modulacionesEnNotas(e.soprano.modulaciones, e.soprano.compases, e.rejilla),
      tonalidad: e.tonalidad,
      tonalidadSegura: e.tonalidadSegura,
      compas: e.compas,
      autor: e.autor, obra: e.obra, enlace: e.enlace, auditivo: e.auditivo
    };
    const nuevo = entrada(f, {
      id: e.id, leccion: e.leccion, leccionNombre: e.leccionNombre, fuente: e.fuente,
      titulo: e.titulo, autor: e.autor, obra: e.obra, enlace: e.enlace, auditivo: e.auditivo, compas: e.compas,
      repertorio: e.leccionRepertorio, acordes: e.leccionAcordes,
      // Lo que marcó el profesor. Vacía quiere decir «ninguno», y entonces no hay ejercicio.
      rejilla: (rejilla && rejilla.length) ? rejilla.slice().sort((a, b) => a - b) : null
    });
    if (!nuevo) return null;
    // Lo que no describe la armonía y vale igual
    if (e.nivelManual !== undefined) nuevo.nivelManual = e.nivelManual;
    if (e.voces) nuevo.voces = e.voces;
    nuevo.tocado = new Date().toISOString().slice(0, 10);
    return nuevo;
  }

  /* ---------- Filtros ---------- */

  /* filtro: { n, modo, leccion, lecciones:[], modoTonal:'mayor'|'menor', alteraciones:[min,max],
               nivel:[min,max], notas:[min,max], modula:true|false|null, cifras:[ids],
               musica:'real'|'practica', titulo } — todo opcional salvo modo y n. */
  function cumple(e, filtro) {
    const f = filtro || {};
    const voz = vozDeModo(f.modo || 'armonizar');
    if (!e[voz]) return false;                                   // no tiene esa voz escrita
    const et = e.etiquetas || {};
    /* Un fragmento con avisos no sale en las fichas… PERO EL AVISO DE UNA VOZ SOLO TAPA A
       ESA VOZ (decisión 238, Diego 4/10/2026). En música de verdad la melodía puede llevar
       apoyaturas y notas de paso en parte, que se quedan sin acorde posible, mientras el
       bajo está impecable: la Marcha en Re de C. Ph. E. Bach es justo eso, y sirve
       perfectamente para cifrar el bajo aunque no sirva para armonizar la melodía. */
    const tapa = a => !((voz === 'bajo' && a === AVISO_SOPRANO) || (voz === 'soprano' && a === AVISO_BAJO));
    if (!f.conAvisos && (e.avisos || []).some(tapa)) return false;
    if (f.leccion && e.leccion !== f.leccion) return false;
    if (f.lecciones && f.lecciones.length && !f.lecciones.includes(e.leccion)) return false;
    if (f.modoTonal && et.modo !== f.modoTonal) return false;
    if (f.alteraciones && (et.alteraciones < f.alteraciones[0] || et.alteraciones > f.alteraciones[1])) return false;
    if (f.notas && (et.notas < f.notas[0] || et.notas > f.notas[1])) return false;
    /* MÚSICA REAL O FRAGMENTO DE PRÁCTICA (decisión 210, Diego 30/9/2026). La marca es
       tener OBRA: un fragmento con procedencia viene de una partitura (198); el resto son
       los esquemas armónicos escritos para practicar. */
    if (f.musica === 'real' && !e.obra) return false;
    if (f.musica === 'practica' && e.obra) return false;
    if (f.modula === true && !et.modula) return false;
    if (f.modula === false && et.modula) return false;
    if (f.cifras && f.cifras.length && !f.cifras.every(c => (et.cifras || []).includes(c))) return false;
    /* LA VARIANTE DE LA LECCIÓN (265): fuera los fragmentos cuyo modelo no cabe en ella. */
    if (f.sinSeptima) {
      const vr = varianteDe(e.leccion);
      if (!vr || !modeloCabe(e, vr)) return false;
    }
    if (f.nivel) { const n = nivel(e, f.modo); if (n < f.nivel[0] || n > f.nivel[1]) return false; }
    // El sello (decisión 166): para repasar, «sin cerrar» convierte la tabla en una cola
    if (f.cerrado === 'si' && !e.cerrado) return false;
    if (f.cerrado === 'no' && e.cerrado) return false;
    return true;
  }
  const filtrar = (entradas, filtro) => (entradas || []).filter(e => cumple(e, filtro));

  /* Cuántos compases ocupa un fragmento. La etiqueta la pone el configurador al
     importarlo; si faltara, se cuentan las voces escritas. */
  function compasesDe(e) {
    const et = (e && e.etiquetas) || {};
    if (et.compases) return et.compases;
    return Math.max(((e.bajo || {}).compases || []).length,
                    ((e.soprano || {}).compases || []).length) || 1;
  }

  /* Baraja (Fisher-Yates) y toma fragmentos. Sin semilla: cada vez que se abre la ficha
     salen otros.

     El tamaño de una ficha se mide en COMPASES, no en número de ejercicios (decisión 127):
     lo que cansa al alumno es la música que tiene delante, y un fragmento de ocho compases
     da el trabajo de tres de tres. Si el filtro trae `compases: [min, max]`, se van tomando
     fragmentos hasta llegar al mínimo sin pasarse del máximo —el que no quepa se salta y se
     prueba con el siguiente—, y `n` queda como tope de ejercicios. Sin `compases`, se hace
     lo de siempre: los N primeros. */
  /* QUE NO HAGAN SIEMPRE LOS MISMOS (Diego, 1/1/2027). `vistos` es lo que ESTE alumno ha
     trabajado ya: { id: { mismo, otro } }, con la última vez en este tipo de ejercicio y la
     última en otro (en milisegundos; falta la que no haya). Van delante los que no ha visto;
     después, los que solo ha visto en otro tipo de ejercicio, que son repetidos «a medias»
     —quien analizó un bajo no reconoce por eso su melodía—; y al final los ya hechos en este.
     En cada montón, primero el que vio hace más tiempo. La lista llega barajada y el orden
     respeta los empates, así que entre iguales sigue decidiendo el azar. */
  function ponerDelanteLoMenosVisto(lista, vistos) {
    const de = e => (Object.prototype.hasOwnProperty.call(vistos, e.id) && vistos[e.id]) || {};
    const monton = v => (v.mismo ? 2 : v.otro ? 1 : 0);
    const cuando = v => v.mismo || v.otro || 0;
    lista.sort((a, b) => monton(de(a)) - monton(de(b)) || cuando(de(a)) - cuando(de(b)));
  }

  /* AL ALUMNO, SOLO FRAGMENTOS CERRADOS (decisión 182, Diego 29/9/2026: «los fragmentos que
     se muestren a los alumnos para la práctica han de ser solo de los que están cerrados,
     para tener la tranquilidad de que los alumnos no se encontrarán con fragmentos
     problemáticos o, directamente, con problemas»). El sello (166) ya decía que un fragmento
     cerrado es criterio del profesor; ahora además es la CONDICIÓN para servirlo. Se fuerza
     aquí, en el sorteo, y no en el filtro de la ficha: así vale para todos los enlaces ya
     repartidos, sin que haya que volver a generarlos, y ningún enlace puede saltárselo.
     El configurador sigue viéndolo todo: allí se filtra con `filtrar`, no con `elegir`. */
  function elegir(entradas, filtro, vistos) {
    filtro = Object.assign({}, filtro || {}, { cerrado: 'si' });
    const lista = filtrar(entradas, filtro).slice();
    for (let i = lista.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [lista[i], lista[j]] = [lista[j], lista[i]];
    }
    if (vistos) ponerDelanteLoMenosVisto(lista, vistos);
    const f = filtro || {};
    const meta = Array.isArray(f.compases) && f.compases.length === 2 ? f.compases : null;
    // Sin presupuesto de compases (enlaces viejos), manda el tope de ejercicios de siempre
    if (!meta) return lista.slice(0, Math.max(1, Math.min(lista.length, f.n || 8)));
    /* LA FICHA SE LLENA HASTA EL MÁXIMO DE COMPASES (decisión 191, Diego 29/9/2026: «se
       muestran muy pocos fragmentos por ficha, solo 1 ó 2»). El fallo era una línea: en
       cuanto la suma llegaba al MÍNIMO se cortaba (`if (total >= min) break`), de modo que
       con «de 20 a 26 compases» bastaba un fragmento de 20 para cerrar la ficha. El mínimo
       no es donde se para, es el suelo: lo que se quiere es practicar esa cantidad de
       compases, repartida como sea. Ahora se van tomando fragmentos mientras quepan sin
       pasarse del máximo, y el tope de ejercicios deja de recortar —la ficha se mide en
       compases, no en número de fragmentos—. El primero entra siempre, aunque él solo pase
       del máximo: más vale una ficha larga que una vacía. */
    const min = Math.max(1, meta[0]), max = Math.max(min, meta[1]);
    const out = [];
    let total = 0;
    for (let i = 0; i < lista.length && total < max; i++) {
      const c = compasesDe(lista[i]);
      if (out.length && total + c > max) continue;   // no cabe: que pruebe el siguiente
      out.push(lista[i]); total += c;
    }
    return out.length ? out : lista.slice(0, 1);
  }

  /* ---------- Transportar un fragmento (decisión 102) ----------
     Devuelve una COPIA del fragmento en otra tónica, o `null` si no se puede dibujar.
     Lo único que se toca son las notas y las tonalidades: las respuestas, el repertorio
     y la lista de acordes de la lección están escritos en cifras y grados romanos, que
     no dependen del tono. Por eso esto son treinta líneas y no un proyecto. */
  function transportarEntrada(e, tonicaDestino) {
    if (!e || !tonicaDestino || tonicaDestino === e.tonalidad.tonica) return e;
    const iv = Teoria.intervaloEntreTonicas(e.tonalidad.tonica, tonicaDestino);
    const mueve = n => Teoria.transportar(Teoria.nota(n), iv.pasos, iv.semitonos);

    /* Primero, ¿se puede DIBUJAR? Desde la decisión 114 la fuente incrustada lleva también el
       doble sostenido y el doble bemol, así que el tope real es el TRIPLE: por encima de dos
       alteraciones en una nota no hay signo que ponerle, y eso no lo produce ninguna tonalidad
       de las que reparte el configurador (el tope son 7 alteraciones). El filtro se queda por si
       algún día se escribe a mano un fragmento que ya venga con alteraciones dobles. */
    let imposible = false;
    ['bajo', 'soprano'].forEach(v => {
      const p = e[v]; if (!p) return;
      p.compases.forEach(c => c.forEach(([n]) => {
        if (!n) return;
        try { if (Math.abs(mueve(n).alt) >= 3) imposible = true; } catch (err) { imposible = true; }
      }));
    });
    if (imposible) return null;

    /* Y después, ¿en qué octava? El intervalo nunca pasa de un tritono, pero medio tono
       arriba sobre un fragmento ya agudo lo saca del pentagrama. Se corre por octavas
       LAS DOS VOCES A LA VEZ —si no, se cruzarían— buscando dejar el conjunto donde
       estaba. */
    const todas = [];
    ['bajo', 'soprano'].forEach(v => {
      const p = e[v]; if (!p) return;
      p.compases.forEach(c => c.forEach(([n]) => { if (n) todas.push(n); }));
    });
    let octavas = 0;
    if (todas.length) {
      const viejas = todas.map(n => Teoria.midi(Teoria.nota(n)));
      const nuevas = todas.map(n => Teoria.midi(mueve(n)));
      const vLo = Math.min(...viejas), vHi = Math.max(...viejas);
      const media = viejas.reduce((a, x) => a + x, 0) / viejas.length;
      /* Se prueban tres octavas y gana la que menos se SALGA del registro que tenía el
         fragmento. Mirar el registro y no la media importa: una media parecida puede
         esconder una nota cuatro líneas adicionales por encima del pentagrama. */
      let mejor = null;
      [0, -1, 1].forEach(o => {
        const lo = Math.min(...nuevas) + 12 * o, hi = Math.max(...nuevas) + 12 * o;
        const exceso = Math.max(0, hi - vHi) + Math.max(0, vLo - lo);
        const centro = Math.abs((nuevas.reduce((a, x) => a + x, 0) / nuevas.length + 12 * o) - media);
        if (!mejor || exceso < mejor.exceso - 0.001 || (Math.abs(exceso - mejor.exceso) < 0.001 && centro < mejor.centro)) {
          mejor = { o, exceso, centro };
        }
      });
      octavas = mejor.o;
    }

    const copia = JSON.parse(JSON.stringify(e));
    copia.tonalidad = Teoria.transportarTonalidad(e.tonalidad, iv.pasos, iv.semitonos);
    ['bajo', 'soprano'].forEach(v => {
      const p = copia[v]; if (!p) return;
      p.compases = p.compases.map(c => c.map(([n, d]) => {
        if (!n) return [n, d];
        const x = mueve(n);
        return [Teoria.texto({ letra: x.letra, alt: x.alt, octava: x.octava + octavas }), d];
      }));
      p.modulaciones = (p.modulaciones || []).map(m => ({
        nota: m.nota, tonalidad: Teoria.transportarTonalidad(m.tonalidad, iv.pasos, iv.semitonos)
      }));
      // Las notas de paso en tiempo fuerte (238) viajan con la voz y con su misma octava
      if (Array.isArray(p.reales)) p.reales = p.reales.map(n => {
        if (!n) return n;
        const x = mueve(n);
        return Teoria.texto({ letra: x.letra, alt: x.alt, octava: x.octava + octavas });
      });
    });
    /* Las voces de en medio viajan con las otras dos y CON EL MISMO desplazamiento de
       octava (decisión 200): si no, se cruzarían con el bajo o con la soprano. */
    if (Array.isArray(copia.voces) && copia.voces.length) {
      let falla = false;
      copia.voces = copia.voces.map(ac => (Array.isArray(ac) ? ac.map(n => {
        try { const x = mueve(n); if (Math.abs(x.alt) >= 3) falla = true;
          return Teoria.texto({ letra: x.letra, alt: x.alt, octava: x.octava + octavas }); }
        catch (err) { falla = true; return n; }
      }) : ac));
      if (falla) return null;        // no se puede escribir en ese tono: mejor no dar el fragmento
    }
    // La armadura escrita en la partitura original ya no describe a esta copia
    delete copia.armaduraEscrita;
    /* LA GRABACIÓN SE DA TAMBIÉN TRANSPORTADA (Diego, 9/10/2026: «sí, muestra la grabación
       aunque se trate de un fragmento transportado»). El audio suena en la tonalidad en que
       lo escribió el compositor, de modo que el panel de escucha lo dice: «suena en la
       tonalidad original», con los dos tonos delante. `transportadoDe` viaja hasta el
       ejercicio justamente para poder decirlo. */
    copia.transportadoDe = e.tonalidad.tonica;      // para el pie del ejercicio y la revisión
    try { etiquetar(copia); } catch (err) { /* si algo falla, quedan las etiquetas viejas */ }
    return copia;
  }

  /* Qué tónica le toca a este fragmento en esta ficha. Determinista: sale del id del
     fragmento y de la semilla que viaja en el enlace, así que el MISMO enlace da
     siempre los mismos tonos —se puede imprimir, repetir y comparar entre alumnos—
     sin guardar nada. Si la tónica elegida no se puede dibujar, se prueba la siguiente. */
  function revoltijo(txt) {
    let h = 2166136261;
    for (let i = 0; i < txt.length; i++) { h ^= txt.charCodeAt(i); h = Math.imul(h, 16777619); }
    return (h >>> 0);
  }
  function tonicasDeFicha(filtro, modo) {
    const f = filtro || {};
    const delModo = Teoria.CIRCULO_TONICAS[modo === 'menor' ? 'menor' : 'mayor'];
    /* La lista a mano manda sobre el tope. Lleva tónicas de los dos modos mezcladas —el
       profesor marca «Re M» y «si m» en la misma casilla—, así que aquí se queda con las
       que son de ESTE modo: a un fragmento en menor no se le ofrece Sol M. */
    if (Array.isArray(f.tonos) && f.tonos.length) return f.tonos.filter(t => delModo.includes(t));
    if (typeof f.maxAlt === 'number') return Teoria.tonicasPorAlteraciones(modo, f.maxAlt);
    return [];
  }
  /* La tónica que le toca a la POSICIÓN k de la ficha. Por rotación y no por sorteo
     (Diego, 25/9): así no se repite ninguna mientras queden libres, que es lo que se le
     pide a un reparto. La semilla, que viaja en el enlace, decide por dónde empieza la
     vuelta; la posición la pone la ficha. Antes salía de un revoltijo del id del
     fragmento y, con 7 tónicas y 8 ejercicios, repetía con más frecuencia de la cuenta. */
  /* ---------- ARMADURA AJENA (decisión 185) ----------
     Diego, 29/9/2026: «que la tonalidad del fragmento no coincida con la armadura. Esto se
     da cuando, en medio de una composición, la música ha modulado a un tono distinto del que
     aparece en la armadura». El fragmento no cambia: sigue en su tono —y puede modular
     dentro—; lo que cambia es la ARMADURA con que se presenta, y con ella las alteraciones
     que hay que escribir (un fragmento en Do M con armadura de Sol M lleva becuadro en cada
     fa). Es opción de la FICHA, no del fragmento, porque depende del curso:

       · 2.º de Armonía                  hasta 1 alteración de diferencia, en más o en menos
       · 1.º de Análisis/Fundamentos     hasta 2
       · 2.º de Análisis/Fundamentos     hasta 3

     Le toca a UNO DE CADA CUATRO como mucho, y la elección es determinista —sale de la
     semilla de la ficha, del id del fragmento y de su posición—, de modo que el mismo enlace
     da siempre lo mismo y una ficha a medias se reanuda igual. Se calcula DESPUÉS de
     transportar, sobre el tono en el que el fragmento se va a presentar de verdad. */
  function armaduraAjena(e, filtro, k) {
    const f = filtro || {};
    const max = Math.max(0, Math.min(3, parseInt(f.armaduraAjena, 10) || 0));
    if (!max || !e || !e.tonalidad) return null;
    if (!leToca(f, k)) return null;
    let n;
    try { n = Teoria.armadura(e.tonalidad); } catch (err) { return null; }
    const opciones = [];
    for (let d = -max; d <= max; d++) {
      if (!d || Math.abs(n + d) > 7) continue;
      const t = Teoria.tonalidadPorArmadura(n + d, e.tonalidad.modo);
      if (t) opciones.push(t);
    }
    if (!opciones.length) return null;
    const dado = revoltijo(String(f.semilla || '') + '|' + (e.id || '') + '|' + (k || 0));
    return opciones[dado % opciones.length];
  }

  /* ¿Le toca a ESTE sitio de la ficha? (decisión 190, Diego 29/9/2026: «afecta a entre un
     25 % y un 75 % de los fragmentos presentados al estudiante; como mínimo un 25 %, como
     máximo un 75 %»). Antes era una moneda por fragmento —25 % de media—, y con eso una
     ficha corta podía salir sin ninguno o con todos. Ahora es un CUPO sobre la ficha entera:
     sabiendo cuántos ejercicios tiene (`f.nFicha`), se sortea con la semilla cuántos llevan
     armadura ajena, entre ⌈n/4⌉ y ⌊3n/4⌋, y qué sitios son. Todo sale de la semilla y del
     número de ejercicios, así que el mismo enlace da siempre lo mismo y una ficha a medias
     se reanuda igual. Sin `nFicha` —la vista previa del configurador, un ejercicio suelto—
     se vuelve a la moneda de antes, que para un fragmento aislado es lo único que cabe. */
  function leToca(f, k) {
    const n = parseInt(f.nFicha, 10) || 0;
    const sitio = Math.max(0, parseInt(k, 10) || 0);
    /* EL PORCENTAJE LO PONE EL PROFESOR (decisión 195, Diego 29/9/2026: «quiero poder
       especificar el porcentaje de fragmentos que cumplirán la condición… entre 0 y 100 %
       y cualquier porcentaje sin decimales»). Con `armaduraPct` manda ese número; sin él
       —los enlaces repartidos antes— se conserva la banda del 25 al 75 % de la 190. */
    const pct = (f.armaduraPct === undefined || f.armaduraPct === null || f.armaduraPct === '')
      ? null : Math.max(0, Math.min(100, parseInt(f.armaduraPct, 10) || 0));
    if (pct === 0) return false;
    if (!n || sitio >= n) {
      if (pct === null) return revoltijo(String(f.semilla || '') + '|sitio|' + sitio) % 4 === 0;
      if (pct >= 100) return true;
      return revoltijo(String(f.semilla || '') + '|sitio|' + sitio) % 100 < pct;
    }
    let cuantos;
    if (pct !== null) cuantos = Math.max(0, Math.min(n, Math.round(n * pct / 100)));
    else {
      const min = Math.ceil(n / 4);
      const tope = Math.max(min, Math.floor(3 * n / 4));
      cuantos = min + (revoltijo(String(f.semilla || '') + '|cuantos|' + n) % (tope - min + 1));
    }
    if (!cuantos) return false;
    if (cuantos >= n) return true;
    // Los `cuantos` sitios de dado más bajo: determinista y con el cupo exacto
    const dados = [];
    for (let j = 0; j < n; j++) dados.push({ j, d: revoltijo(String(f.semilla || '') + '|sitio|' + j) });
    dados.sort((a, b) => (a.d - b.d) || (a.j - b.j));
    return dados.slice(0, cuantos).some(x => x.j === sitio);
  }

  function tonicaEn(filtro, modo, k) {
    const lista = tonicasDeFicha(filtro, modo);
    if (!lista.length) return null;
    return lista[(revoltijo(String((filtro || {}).semilla || '')) + (k || 0)) % lista.length];
  }
  function transportada(e, filtro, k) {
    const modo = e.tonalidad.modo;
    const lista = tonicasDeFicha(filtro, modo);
    if (!lista.length) return e;
    const desde = lista.indexOf(tonicaEn(filtro, modo, k));
    for (let i = 0; i < lista.length; i++) {
      const cand = transportarEntrada(e, lista[(desde + i + lista.length) % lista.length]);
      if (cand) return cand;                       // la primera que se pueda dibujar
    }
    return e;
  }

  /* ---------- De entrada a ejercicio ---------- */

  /* LA POSICIÓN MELÓDICA DE SALIDA (decisión 270, Diego 23/10/2026: «en los fragmentos de
     análisis, especialmente en la lección 5, donde todos los fragmentos son idénticos o muy
     similares (I - V - I), si todos se muestran en posición melódica de fundamental, todos
     resultan idénticos en la realización armónica y el alumno no practica reconocer los
     acordes»).

     Hasta hoy la realización arrancaba SIEMPRE en la fundamental, porque `estado.rotacion`
     nacía en 0. Las tres posiciones ya estaban —son el mando «Posición melódica», Fund. ·
     3.ª · 5.ª, de la decisión 146—: lo que faltaba era elegir una.

     LA POSICIÓN ES UNA PROPIEDAD DEL FRAGMENTO, no un sorteo (Diego, 23/10, eligiendo entre
     las dos maneras): sale del número de su identificador, en rueda, de modo que en cada
     lección hay un tercio en cada posición, dos alumnos con el mismo fragmento ven lo mismo
     y, al volver sobre él, lo reconoce. La variedad la da la ficha, que toma varios
     fragmentos y por fuerza los mezcla.

     Y SE ELIGEN SOLO LAS LIMPIAS. Realizar en una posición puede sacar paralelas o un aviso
     de la auditoría, y en análisis la realización es el MODELO que el alumno mira: enseñarle
     unas octavas seguidas sería enseñarle el error. Se prueban las tres empezando por la que
     le toca y se toma la primera sin un solo aviso. Medido sobre el banco: 131 de los 139
     fragmentos que dan ejercicio de análisis están impecables en las tres, y los 33 del tema
     5, también. Si ninguna estuviera limpia —hoy solo A-14-08, que ya trae su aviso en la
     fundamental—, se queda la que le toca: no se empeora nada que no estuviera ya así.

     NO SE GUARDA EN EL BANCO: se recalcula al servir el ejercicio. Así no hay dato que se
     quede desfasado, no se mueve ninguna huella y no hay que volver a publicar `banco.json`. */
  const POSICIONES = 3;
  const numeroDeId = id => { const m = String(id || '').match(/(\d+)\s*$/); return m ? Number(m[1]) : 0; };
  function posicionLimpia(ej, base) {
    const cifras = (ej.respuestas || []).map(x => (Array.isArray(x) ? x[0] : x));
    if (!cifras.filter(Boolean).length) return base;
    let bajos;
    try { bajos = Teoria.notasDeCompases(ej.compases); } catch (e) { return base; }
    /* Se prueban las tres EMPEZANDO POR LA QUE LE TOCA, y se toma la primera limpia: así la
       rueda manda mientras pueda y solo se desvía cuando la posición de turno ensucia. */
    let peorMenos = null;
    for (let k = 0; k < POSICIONES; k++) {
      const rot = (base + k) % POSICIONES;
      try {
        const out = Realizacion.realizar(ej, cifras, { modo: 'auto', rotacion: rot });
        const avisos = (Realizacion.auditar(ej, bajos, out.acordes) || []).length;
        if (!out.paralelas.length && !avisos) return rot;
        /* Y SI NINGUNA ESTÁ LIMPIA, LA MENOS MALA, no la de turno: hoy el único caso es
           A-14-08, que ya trae un aviso de séptima por salto en la fundamental, y ahí la
           fundamental es justamente la que menos avisos da. Quedarse con la de turno sería
           empeorar a propósito un fragmento que nadie nos ha pedido empeorar. Las paralelas
           pesan mucho más que un aviso: son lo que no se puede enseñar. */
        const mal = out.paralelas.length * 10 + avisos;
        if (peorMenos === null || mal < peorMenos.mal) peorMenos = { rot, mal };
      } catch (e) { /* esa posición no sale: se prueba la siguiente */ }
    }
    return peorMenos ? peorMenos.rot : base;
  }

  function ejercicio(e, filtro, k) {
    const f = filtro || {};
    // El tono de este fragmento en esta ficha (decisión 102). Va aquí y no en `elegir`
    // para que la ficha a medias se reanude en el MISMO tono: sale del id, no del azar.
    e = transportada(e, f, k);
    const modo = f.modo || 'armonizar';
    const parte = e[vozDeModo(modo)];
    if (!parte) return null;
    /* El repertorio y los acordes son los de SU lección, no los del filtro: en una ficha
       que mezcla lecciones, cada fragmento se juega con los acordes de la suya. */
    const suyos = (e.leccionRepertorio && e.leccionRepertorio.length) ? e.leccionRepertorio.slice() : repertorioDe(parte, modo);
    const acordes = (e.leccionAcordes && e.leccionAcordes.length) ? e.leccionAcordes.slice() : (f.acordes || []);
    /* Y LA VARIANTE (265) MANDA SOBRE ELLOS: es lo que hace que el botón del V7 no
       aparezca. Se impone aquí, al servir el ejercicio, y no en el banco: el fragmento
       sigue siendo el mismo y la misma ficha puede pedirlo con la lección entera. */
    const vr = f.sinSeptima ? varianteDe(e.leccion) : null;
    const repertorioFinal = vr ? vr.repertorio.slice() : suyos;
    const acordesFinal = vr ? vr.acordes.slice() : acordes;
    const ej = {
      id: e.id || ('banco-' + (k || 0)),
      coleccion: f.titulo || (e.leccion ? rotuloLeccion(e.leccion, '') : ''),
      /* El tema del libro al que pertenece, para el botón de estructuras y para
         cualquier pantalla que quiera decirlo sin tener que traducir (1/10/2026). */
      tema: temaDeLeccion(e.leccion),
      // El título no repite el código de la lección: la colección ya dice «Lección A3-8»
      titulo: e.titulo || e.leccionNombre || etiquetaLeccion(e) || ('Ejercicio ' + ((k || 0) + 1)),
      leccion: etiquetaLeccion(e),
      // La obra de la que sale, para el crédito bajo la partitura (198), y dónde verla (199)
      autor: e.autor || '',
      obra: e.obra || '',
      enlace: e.enlace || '',
      // Y con qué pasaje del banco auditivo se corresponde, para poder oírlo (9/10/2026)
      auditivo: e.auditivo || null,
      /* De qué tónica se ha transportado, cuando se ha transportado: el panel de escucha lo
         necesita para avisar de que la grabación suena en la tonalidad original (9/10/2026). */
      transportadoDe: e.transportadoDe || null,
      // Las cuatro voces tal como las escribió el profesor, si las trae (decisión 200)
      voces: (e.voces && e.voces.length) ? e.voces : null,
      tonalidad: e.tonalidad,
      compas: e.compas,
      /* LA REJILLA (decisión 238). `compases` es la voz REMUESTREADA sobre la rejilla —un
         acontecimiento por acorde—, que es lo que mira todo lo que razona acorde a acorde:
         el motor, la corrección, el recorrido, el registro. Así ninguna de esas piezas se
         entera de nada y siguen valiendo tal cual: para ellas sigue habiendo un acorde por
         nota. `compasesEscritos` es la voz TAL COMO ESTÁ ESCRITA y `tiempos` dice en qué
         momento empieza cada acorde; las usa solo la partitura, para dibujar el ritmo de
         verdad y poner las casillas donde van. Sin rejilla, `compases` es la voz escrita y
         las otras dos van en blanco: todo igual que antes. */
      compases: e.rejilla ? conNotasReales(enRejilla(parte.compases, e.rejilla), parte.reales) : parte.compases,
      compasesEscritos: e.rejilla ? parte.compases : null,
      tiempos: e.rejilla ? e.rejilla.slice() : null,
      respuestas: parte.respuestas,
      repertorio: repertorioFinal
    };
    /* Lo que LEE el alumno en la cabecera cuando la ficha va en variante. `ej.leccion` no
       se toca: es lo que `registro.js` manda al cuaderno, y allí esto sigue siendo el
       tema 5 de siempre. */
    if (vr) ej.leccionVista = rotuloLeccion(e.leccion, vr.rotulo);
    if (modo !== 'armonizar') ej.modo = modo;
    if (modo === 'audicion' && f.mostrarBajo) ej.mostrarBajo = true;
    // La lista de acordes viaja en los dos casos: en la melodía limita los candidatos y en
    // el bajo dice si la lección admite las dominantes secundarias (II+6).
    if (acordesFinal.length) ej.acordes = acordesFinal;
    if (modo === 'soprano' && f.formulaTST === false) ej.formulaTST = false;
    /* La síncopa armónica que Diego admite en este fragmento, con la nota que la explica al
       alumno (28/12/2026). Va en la voz, porque es un sitio de esa voz, y NO entra en la
       huella del sello: no cambia la música ni las respuestas. */
    if (parte.sincopaAdmitida) ej.sincopaAdmitida = parte.sincopaAdmitida;
    if (parte.frases) ej.frases = parte.frases;   // notas en que empieza una frase nueva, desde cero
    if (f.pedirRomano === false) ej.pedirRomano = false;
    if (f.reintentos === false) ej.reintentos = false;
    if (f.ayudaGrados && f.ayudaGrados !== 'lista') ej.ayudaGrados = f.ayudaGrados;
    /* El circulito de grado sobre el bajo (decisiones 91 y 113): dado · oculto. Con
       `gradosPrimero`, la ficha hace la rampa que pidió Diego —«se presenta la información
       en el fragmento 1 pero no en los siguientes»—: el primero los lleva puestos y los
       demás no. Vale en los cuatro tipos, porque el circulito ya no es una respuesta. */
    if (f.gradosPrimero) ej.gradosBajo = (k || 0) === 0 ? 'dado' : 'oculto';
    else if (f.gradosBajo === 'oculto' || f.gradosBajo === 'pedido' || f.gradosBajo === false) ej.gradosBajo = 'oculto';
    if (f.funciones) ej.funciones = f.funciones;
    // La respuesta modelo preferida sobre el 6.º descendente (+6 en cuarto curso)
    if (Array.isArray(f.preferir) && f.preferir.length) ej.preferir = f.preferir.slice();
    // …y la EXIGIDA, cuando la lección no admite la versión diatónica (8/10/2026)
    if (Array.isArray(f.exigir) && f.exigir.length) ej.exigir = f.exigir.slice();
    // La fila «Tonalidad»: rige module o no el fragmento (decisión 56)
    /* 'oculta' es el nivel avanzado, todavía sin ofrecer en el configurador; 'no' es el
       valor viejo, que el motor traduce a 'dadas' (decisión 232). */
    if (['dadas', 'pedir', 'no', 'oculta'].includes(f.tonalidades)) ej.tonalidades = f.tonalidades;
    // En qué tono abre el alumno el cuadro de estructuras (decisión 226)
    if (f.estructurasTon === 'fragmento') ej.estructurasTon = 'fragmento';
    if (parte.modulaciones && parte.modulaciones.length) ej.modulaciones = parte.modulaciones;
    if (parte.melodica && parte.melodica.length) ej.melodica = parte.melodica.slice();   // 6.º grado elevado (179)
    // La armadura con que se presenta puede no ser la del fragmento (decisión 185)
    const arm = armaduraAjena(e, f, k);
    if (arm) ej.armadura = arm;
    /* La posición melódica con que se presenta (270). Solo en los dos tipos en que la
       realización es lo que el alumno mira o escucha —análisis y audición—: en las dos
       armonizaciones la escribe él, y con la melodía dada no hay posición que elegir
       («la realización lleva la melodía fija en la soprano, sin posición inicial»). Y nunca
       en los fragmentos que traen las cuatro voces escritas por Diego: ahí manda su
       escritura y la realización ni se calcula. */
    if ((modo === 'cifrar' || modo === 'audicion') && !ej.voces) {
      ej.posicion = posicionLimpia(ej, numeroDeId(ej.id) % POSICIONES);
    }
    return ej;
  }

  // Paleta del alumno: las cifras que de verdad hacen falta en ese fragmento, en el orden de siempre
  const ORDEN = Ejercicios.ORDEN_CIFRAS;      // el orden por familias e inversiones (decisión 107)
  function repertorioDe(parte, modo) {
    const usadas = new Set();
    (parte.respuestas || []).forEach(adm => adm.forEach(id => {
      usadas.add(modo === 'soprano' ? Ejercicios.cifraDe(id) : id);
    }));
    const lista = ORDEN.filter(id => usadas.has(id));
    return lista.length ? lista : Ejercicios.REPERTORIO_RO;
  }

  /* ---------- El filtro viaja en la URL ---------- */

  function codificar(filtro) {
    /* La marca del índice va solo si la ficha nombra un tema que cambió de sitio: los demás
       enlaces salen como siempre. */
    const nombra = [filtro.leccion].concat(filtro.lecciones || []).some(cambioDeSitio);
    const txt = JSON.stringify(nombra ? Object.assign({}, filtro, { indice: INDICE }) : filtro);
    const b64 = btoa(unescape(encodeURIComponent(txt)));
    return b64.replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
  }
  function decodificar(texto) {
    let b64 = String(texto).replace(/-/g, '+').replace(/_/g, '/');
    while (b64.length % 4) b64 += '=';
    const f = JSON.parse(decodeURIComponent(escape(atob(b64))));
    /* UNA FICHA REPARTIDA ANTES DEL 8/10/2026 lleva dentro el código viejo de su lección
       (`A3-1`). Se traduce aquí, que es por donde entra TODA ficha, venga del enlace, del
       QR o del historial: así ninguna hoja entregada deja de funcionar. */
    const alDeHoy = f && f.indice >= INDICE ? leccionCanonica : delIndiceAnterior;
    if (f && f.leccion) f.leccion = alDeHoy(f.leccion);
    if (f && Array.isArray(f.lecciones)) f.lecciones = [...new Set(f.lecciones.map(alDeHoy))];
    return f;
  }

  /* Un código corto del filtro, para que dos fichas sin título no se confundan (decisión 109) */
  function codigoDeFicha(filtro) {
    const txt = JSON.stringify(filtro);
    let h = 2166136261;
    for (let i = 0; i < txt.length; i++) { h ^= txt.charCodeAt(i); h = Math.imul(h, 16777619); }
    return ((h >>> 0).toString(36) + '0000').slice(0, 4);
  }

  /* ---------- El archivo del banco ---------- */

  const archivo = entradas => ({ version: VERSION, creado: new Date().toISOString().slice(0, 10), fragmentos: entradas });
  /* Un banco guardado antes del 28/12/2026 —el de este navegador o un archivo descargado—
     pasa al índice de hoy al leerlo: el tema y el nombre de cada fragmento. Ni el tema ni el
     nombre entran en la huella, así que los cerrados siguen cerrados. */
  function alIndiceDeHoy(entradas) {
    const mueve = e => cambioDeSitio(e.leccion) && e.leccionNombre !== LECCIONES[e.leccion];
    const usados = new Set(entradas.filter(e => !mueve(e)).map(e => e.id));
    entradas.filter(mueve).forEach(e => {
      const antes = e.leccion, hoy = delIndiceAnterior(antes);
      e.leccion = hoy;
      if (LECCIONES[hoy]) e.leccionNombre = LECCIONES[hoy];
      if (String(e.id || '').indexOf(antes + '-') === 0) {
        const cola = e.id.slice(antes.length + 1);
        let id = hoy + '-' + cola;
        // Dos temas de antes pueden ser hoy el mismo: el segundo toma el primer número libre
        for (let n = 1; usados.has(id); n++) id = hoy + '-' + String(n).padStart(2, '0');
        e.id = id;
      }
      usados.add(e.id);
    });
    return entradas;
  }
  function leerArchivo(txt) {
    const d = typeof txt === 'string' ? JSON.parse(txt) : txt;
    const lista = Array.isArray(d) ? d : (d && d.fragmentos);
    if (!Array.isArray(lista)) throw new Error('El archivo no tiene una lista de fragmentos.');
    const buenos = lista.filter(e => e && (e.bajo || e.soprano));
    return d.version >= 2 ? buenos : alIndiceDeHoy(buenos);
  }
  /* Las lecciones, en el orden del PROGRAMA: del 3 al 23 seguido, con el prefijo de la
     asignatura delante (`A-` Armonía, `Co-` Fundamentos). Ordenar los códigos como texto
     pondría `A-10` entre `A-1` y `A-2`, así que se ordena por asignatura y por número,
     como números. Se hace aquí y no rellenando los códigos con ceros: el dato se queda
     legible y el arreglo vive en un solo sitio (decisión 117). */
  const troceaLeccion = c => {
    const m = /^([A-Z]*)(\d*)\D*(\d+)/i.exec(String(c || ''));
    return m ? [m[1].toUpperCase(), Number(m[2] || 0), Number(m[3])] : ['', 0, 0];
  };
  const comparaLecciones = (a, b) => {
    const x = troceaLeccion(a), y = troceaLeccion(b);
    return x[0].localeCompare(y[0]) || x[1] - y[1] || x[2] - y[2] || String(a).localeCompare(String(b));
  };
  const lecciones = entradas => {
    const out = [];
    (entradas || []).forEach(e => { if (e.leccion && !out.includes(e.leccion)) out.push(e.leccion); });
    return out.sort(comparaLecciones);
  };
  /* ===================================================================
     UNA SOLA NUMERACIÓN DE LECCIONES  (Diego, 8/10/2026)

     «Me gustaría poder [cambiar los títulos] sin tener que cambiar toda
     la estructura de la app. ¿Es posible que… el identificador entre
     archivos y tabla y lecciones/temas sea el código?»

     Hasta hoy vivían dos numeraciones: la interna de la aplicación
     (`A3-1`…`A3-8`, `A4-10`, `A4-11`) y la de las lecciones del libro
     (los temas 5…14). El desfase era +4 en 1.º y se rompía en 2.º, de
     modo que «A3-5» era AMBIGUO —la lección A3-5 o el tema 5— y el
     desempate tenía que hacerlo el título. De ahí venía el problema:
     cambiar un título movía fragmentos de lección.

     Desde hoy hay UNA: el código ES el número de lección, el del libro,
     el que Diego piensa y el que ven los alumnos. El prefijo dice la
     asignatura, no el curso —así un tema puede cambiar de curso sin
     tocar nada—:

         A-    Armonía
         Co-   Fundamentos de composición

     Y el TÍTULO deja de identificar: es una etiqueta que se enseña, y
     vive solo aquí. Cambiar uno es cambiar esta línea; ni los fragmentos
     del banco ni los nombres de los archivos se enteran.

     DEL 13 EN ADELANTE EL ORDEN ES EL QUE DIO DIEGO EL 28 Y EL 29/12/2026 para 4.º, con
     las dominantes secundarias en tres temas —la del V, las de las subdominantes y las de
     las mediantes; la del VII queda fuera porque no forma parte de la cadencia—, y ya no es
     el del libro impreso, donde la modulación al V es el tema 13 y la modulación al
     relativo el 14. Del 3 al 12 no cambia nada. Los códigos de antes se traducen con
     INDICE_ANTERIOR.
     =================================================================== */
  const LECCIONES = {
    'A-3':  'Melodías y esquemas de acordes. Escritura para coro',
    'A-4':  'Enlace de acordes. Escritura para coro',
    'A-5':  'I, V y V7',
    'A-6':  'I6, V6 y VII6',
    'A-7':  'V7 en inversión',
    'A-8':  'II, IV y II6',
    'A-9':  'El 64 cadencial',
    'A-10': 'El VI y IV6',
    'A-11': 'El II7',
    'A-12': 'Otros usos del IV, IV6 y VI',
    'A-13': 'Repaso: V7 y VII7',
    'A-14': 'Serie de quintas',
    'A-15': 'Dominante secundaria del V',
    'A-16': 'Dominantes secundarias del II y del IV',
    'A-17': 'Dominantes secundarias del VI y del III',
    'A-18': 'Préstamos del homónimo',
    'A-19': 'La modulación al V',
    'A-20': 'La modulación al relativo',
    'A-21': 'Modulación a los demás tonos cercanos (I)',
    'A-22': 'Modulación a los demás tonos cercanos (II)',
    'A-23': 'La sexta napolitana',
    'A-24': 'Marchas progresivas (I)',
    'A-25': 'Marchas progresivas (II)',
    /* La primera `Co-` (Diego, 15/10/2026: «el piloto va dentro de armonizar, como modo
       nuevo, con `Co-1` y su pestaña en el mismo cuaderno»). El TÍTULO lo propongo yo y
       está a falta de su visto bueno: es lo que verán los alumnos.
       Desde el 23/12/2026 es la `Co-2` («Estoy de acuerdo. Retardos como Co-2»): el número
       es el de la unidad de su cuadernillo. La `Co-1` queda libre para «Terceras y sextas»;
       los enlaces repartidos antes con `Co-1` los traduce `contrapunto.js`. */
    'Co-2': 'Retardos (a 2 voces)'
  };

  /* ---------- DE QUÉ CUADERNO SALE UNA LECCIÓN (decisión 266, Diego 16/10/2026) ----------

     Las lecciones `A-` son los temas de su libro de Armonía, y por eso `rotuloLeccion` las
     escribe «Tema 5 · …». La `Co-2` no: sale de otro cuaderno suyo, «Esquemas a dos y tres
     voces para elaborar un preludio barroco», donde los retardos son la **Unidad 2**.
     Llamarla «Tema 1» sería mentirle al alumno, que tiene el cuaderno delante.

     De ahí esta tabla: dice con qué palabra se numera la lección y de qué cuaderno viene.
     Diego, 16/10: «indicar en la franja de color superior, de manera similar a como se
     indica en las tareas de práctica armónica el tema del libro, que se está trabajando la
     Unidad 2. Retardos, y entre paréntesis el nombre del cuadernillo». */
  const CUADERNOS = {
    'Co-2': { rotulo: 'Unidad 2', obra: 'Esquemas a dos y tres voces para elaborar un preludio barroco' }
  };
  const cuadernoDe = lec => (lec ? (CUADERNOS[leccionCanonica(lec)] || null) : null);

  /* ---------- VARIANTES DE UNA LECCIÓN (decisión 265, Diego 16/10/2026) ----------

     «Una lección 5a, previa a la que hay, en la que solo aparezcan fragmentos con acordes
     I o V, pero no V7, para los alumnos que acaban de comenzar esa lección… no sería un
     nuevo tema del libro, sino un subconjunto que solo aparecería en el configurador o en
     la app».

     Así que NO es una lección: no entra en LECCIONES, no cambia ningún código, no viaja al
     cuaderno y no toca el banco. Es una marca del FILTRO de la ficha que hace dos cosas:
     deja fuera los fragmentos cuyo MODELO usa el V7 y le impone al repertorio el suyo, de
     modo que el alumno no ve siquiera el botón. Lo único que cambia en su pantalla es el
     rótulo; lo que se registra sigue siendo el tema 5 (Diego, 16/10: «la distinción sólo
     en el configurador»). */
  const VARIANTES = {
    'A-5': {
      clave: 'sinSeptima',
      rotulo: 'primeros pasos: I y V',
      mando: '5a · primeros pasos: solo I y V (sin V7)',
      repertorio: ['53'],
      acordes: ['I|53', 'V|53']
    }
  };
  const varianteDe = lec => (lec ? (VARIANTES[leccionCanonica(lec)] || null) : null);
  /* ¿CABE EL MODELO en lo que la variante deja? El modelo es la primera respuesta de cada
     acorde, que es la solución que la aplicación enseña; si no cabe, el alumno vería una
     solución que su propia paleta no le deja escribir.

     Se miran LAS DOS VOCES y no solo la principal: `etiquetas.cifras` sale del bajo, y hay
     un fragmento (A-5-29) cuyo bajo se cifra 5/3 y cuya melodía se armoniza con V7.

     Y se pregunta qué CABE, no qué se quita: el repertorio está guardado fragmento a
     fragmento, y en el tema 5 hay uno (A-5-33, la Séptima de Beethoven) que entró con el
     repertorio del paso 3 de otra lección —todas las inversiones, el II7, el VII6—. Quitar
     el 7+ de esa lista lo dejaría casi entero; imponer la de la variante lo deja donde
     debe. */
  function modeloCabe(e, vr) {
    const dentro = (v, lista) => !e[v] || (e[v].respuestas || []).every(r =>
      !r || !r.length || lista.includes(r[0]));
    return dentro('bajo', vr.repertorio) && dentro('soprano', vr.acordes);
  }

  /* Los códigos internos de antes del 8/10/2026 (`A3-1`…`A4-11`). Están escritos en los
     ENLACES DE FICHAS repartidos y en el redirector de los QR impresos, así que se traducen
     al leerlos y no hay que reimprimir nada.

     OJO: esta tabla NO vale para los nombres de los archivos. Los archivos de MuseScore se
     llamaban ya por el número de TEMA —«A3-5. I, V y V7» es el tema 5— y no por el código
     interno, que para ese archivo era A3-1. Traducirlos con esta tabla los mandaría a la
     lección equivocada: los 19 archivos de la carpeta de Diego, todos. De eso se encarga
     `leccionDeNombre`, que simplemente tira el dígito del curso. */
  const CODIGO_ANTIGUO = {
    'A3-1': 'A-5',  'A3-2': 'A-6',  'A3-3': 'A-7',  'A3-4': 'A-8',
    'A3-5': 'A-9',  'A3-6': 'A-10', 'A3-7': 'A-11', 'A3-8': 'A-12',
    'A3-9': 'A-24', 'A4-10': 'A-19', 'A4-11': 'A-20'
  };
  /* EL ÍNDICE DE A4 CAMBIÓ EL 28/12/2026 y los códigos del 13 al 23 se volvieron a repartir
     (el 18, los préstamos, se queda donde estaba): «A-13» era la modulación al V y ahora es el repaso. El código solo no
     dice de cuál de los
     dos se trata, así que lo dice quien lo lleva:

       · un enlace de ficha hecho desde entonces trae `indice: 2` (lo pone `codificar`, y
         `f.html` en los QR); sin esa marca, su código es del índice anterior;
       · el archivo del banco, por su `version`; y si un fragmento lleva el nombre que hoy tiene
         su tema, es de los de hoy diga lo que diga el archivo —lo guardó una pestaña abierta de antes—;
       · el nombre de una partitura, por la cifra del curso («A4-13»), que solo llevan las de
         antes.

     La séptima disminuida (20 y 21) va con el repaso y con la dominante secundaria. */
  const INDICE = 2;
  const INDICE_ANTERIOR = {
    'A-13': 'A-19', 'A-14': 'A-20', 'A-15': 'A-21', 'A-16': 'A-22', 'A-17': 'A-15',
    'A-19': 'A-23', 'A-20': 'A-13', 'A-21': 'A-15', 'A-22': 'A-24', 'A-23': 'A-25'
  };
  const cambioDeSitio = lec => Object.prototype.hasOwnProperty.call(INDICE_ANTERIOR, lec);
  // Un código escrito antes del 28/12/2026, llevado al de hoy. NO se puede aplicar dos veces.
  const delIndiceAnterior = lec => {
    const c = String(lec || '').trim().toUpperCase();
    return CODIGO_ANTIGUO[c] || INDICE_ANTERIOR[c] || String(lec || '').trim();
  };
  // Un código cualquiera, viejo o nuevo, llevado al de hoy
  const leccionCanonica = lec => {
    const c = String(lec || '').trim().toUpperCase();
    return CODIGO_ANTIGUO[c] || String(lec || '').trim();
  };

  /* El número de la lección sale del propio código: ya no hay tabla que consultar.
     Conserva el nombre `temaDeLeccion` porque es como la llaman el configurador y la
     pantalla del alumno, y porque sigue siendo el número de tema del libro en el tramo
     3–21. */
  const numeroDeLeccion = lec => {
    const m = /-(\d{1,2})$/.exec(String(lec || '').trim());
    return m ? parseInt(m[1], 10) : null;
  };
  const temaDeLeccion = numeroDeLeccion;

  /* «A-7. V7 en inversión - Fragmentos bajo.mscz» → «A-7».
     MANDA EL CÓDIGO (Diego, 8/10/2026). Antes mandaba el título, por la ambigüedad que
     ya no existe; ahora el título del archivo no decide nada, de modo que renombrarlo no
     puede llevarse un fragmento a otra lección.

     Y los nombres de antes se leen tirando el dígito del curso, porque **ya estaban
     numerados por el TEMA**: «A3-5. I, V y V7» es el tema 5, o sea A-5 (su código interno
     era A3-1, que es otra cosa); «A4-13. Modulación al V» es el 13 de entonces, hoy A-19. Comprobado contra los
     19 archivos de la carpeta «Fragmentos por lecciones». */
  function leccionDeNombre(nombre) {
    const m = /^\s*([A-Za-z]{1,3})\d*\s*-\s*(\d{1,2})/.exec(String(nombre || ''));
    if (!m) return '';
    const pre = m[1].charAt(0).toUpperCase() + m[1].slice(1).toLowerCase();
    const lec = pre + '-' + m[2];
    // «A4-13. Modulación al V» es de antes del 28/12/2026: lleva la cifra del curso
    return /^\s*[A-Za-z]{1,3}\d/.test(nombre) ? (INDICE_ANTERIOR[lec] || lec) : lec;
  }
  /* El título. Sale de la tabla, que es la única fuente; del nombre del archivo solo se
     saca cuando el código no está en ella —una lección nueva que todavía no se ha dado de
     alta—, y entonces se quita el código, la extensión y la coletilla «- Fragmentos …». */
  function nombreDeLeccion(nombre) {
    const lec = leccionDeNombre(nombre);
    if (lec && LECCIONES[lec]) return LECCIONES[lec];
    let t = String(nombre || '').replace(/\.(mscz|mscx|musicxml|xml|json)$/i, '');
    t = t.replace(/^\s*[A-Za-z]{1,3}\d*\s*-\s*\d{1,2}\s*[.)\-–]?\s*/, '');
    t = t.split(/\s+[-–]\s+/)[0];
    return t.trim();
  }
  /* Etiqueta que se enseña: «Tema 14 · Modulación al relativo mayor». El código interno
     —A4-11— no se enseña en ninguna pantalla: Diego piensa en temas, y tenerlo que
     traducir mentalmente era justo la queja (1/10/2026). Si una lección no tiene tema
     asignado todavía, se enseña su código, que es mejor que nada. */
  function rotuloLeccion(lec, nombre) {
    const t = temaDeLeccion(lec);
    // Una lección que sale de otro cuaderno se numera con la palabra de ese cuaderno (266)
    const cu = cuadernoDe(lec);
    const cabeza = cu ? cu.rotulo : (t ? 'Tema ' + t : (lec || ''));
    return cabeza + (nombre ? ' · ' + nombre : '');
  }
  /* El título lo manda la tabla, no lo que quedó guardado en el fragmento: así cambiar
     un título en LECCIONES se ve en todas las pantallas sin volver a migrar el banco. */
  const etiquetaLeccion = e => rotuloLeccion(e.leccion, LECCIONES[e.leccion] || e.leccionNombre);
  // El repertorio que tiene guardado una lección (el de su primer fragmento)
  function repertorioDeLeccion(entradas, leccion) {
    const e = (entradas || []).find(x => x.leccion === leccion);
    return e ? { cifras: (e.leccionRepertorio || []).slice(), acordes: (e.leccionAcordes || []).slice() } : null;
  }
  /* ---------- EL SELLO: un fragmento CERRADO es criterio del profesor ----------
     (decisión 166, Diego 29/9/2026: «si yo asigno algo a un fragmento no puedes
     modificarlo porque mi criterio es experto y el tuyo es ciego aplicando reglas que aún
     no están terminadas de formular bien»).

     Un fragmento CERRADO lleva dos cosas: la fecha en que el profesor lo firmó (`cerrado`)
     y una HUELLA de su contenido armónico (`huella`). La fecha es el permiso —ningún
     camino del programa reescribe un fragmento cerrado— y la huella es la prueba: al
     cargar el banco se recalcula y, si no cuadra, se avisa con el identificador delante.
     Así el profesor no tiene que fiarse de que nada lo haya tocado: lo comprueba.

     Qué entra en la huella: lo que él asigna —tonalidad, compás, y de cada voz su música,
     sus modulaciones y sus cifrados admisibles con el modelo delante—. NO entra el
     repertorio de la lección: eso se cambia a propósito desde el panel de lecciones y
     haría saltar el aviso en fragmentos que nadie ha tocado. */
  function contenidoArmonico(e) {
    /* El 6.º grado elevado (decisión 179) entra en la huella SOLO cuando lo hay: así los
       fragmentos firmados antes de existir esta marca conservan su huella intacta. */
    const voz = v => (e[v]
      ? [JSON.stringify(e[v].compases || []), JSON.stringify(e[v].modulaciones || []), JSON.stringify(e[v].respuestas || [])]
        .concat((e[v].melodica && e[v].melodica.length) ? [JSON.stringify(e[v].melodica)] : [])
        .concat((e[v].reales && e[v].reales.some(Boolean)) ? ['&' + JSON.stringify(e[v].reales)] : []).join('|')
      : '—');
    /* LA REJILLA (decisión 238) entra también SOLO cuando la hay, y por la misma razón: es
       parte de lo que el profesor firma —dice qué momentos llevan acorde, y él la retoca a
       mano— y sin ella las respuestas no cuadrarían con la música; pero los fragmentos
       cerrados antes de que existiera no la llevan y conservan su huella intacta. */
    const rej = (e.rejilla && e.rejilla.length) ? '%' + JSON.stringify(e.rejilla) : '';
    /* Las cuatro voces escritas (200) entran en la huella SOLO cuando las hay, igual que el
       6.º elevado: los fragmentos firmados antes de que existieran conservan la suya. */
    const cuatro = (e.voces && e.voces.length) ? '#' + JSON.stringify(e.voces) : '';
    return [JSON.stringify(e.tonalidad || {}), JSON.stringify(e.compas || []), voz('bajo'), voz('soprano')].join('#') + cuatro + rej;
  }
  /* Dos pasadas distintas sobre el mismo texto (FNV-1a y la de Java), en hexadecimal: 16
     dígitos. No es criptografía —no hace falta: aquí nadie falsifica nada—, es detección de
     cambios, y para eso sobra. */
  function huellaTexto(t) {
    let a = 0x811c9dc5, b = 0;
    for (let i = 0; i < t.length; i++) {
      const c = t.charCodeAt(i);
      a = ((a ^ c) >>> 0);
      a = (a + ((a << 1) + (a << 4) + (a << 7) + (a << 8) + (a << 24))) >>> 0;
      b = (Math.imul(b, 31) + c) >>> 0;
    }
    return ('0000000' + a.toString(16)).slice(-8) + ('0000000' + b.toString(16)).slice(-8);
  }
  const huellaDe = e => huellaTexto(contenidoArmonico(e));
  /* La huella de TODO el fragmento, procedencia, título y nivel incluidos, para saber si dos
     copias son la misma. Solo queda fuera `tocado`, que es la hora del último cambio y no parte
     de lo que ve nadie. Las claves van ordenadas: la base de datos las devuelve en otro orden. */
  const enOrden = x => (Array.isArray(x) ? x.map(enOrden)
    : x && typeof x === 'object' ? Object.fromEntries(Object.keys(x).sort().map(k => [k, enOrden(x[k])])) : x);
  const huellaEntera = e => { const c = Object.assign({}, e); delete c.tocado; return huellaTexto(JSON.stringify(enOrden(c))); };
  const estaCerrada = e => !!(e && e.cerrado);
  function cerrar(e, fecha) {
    if (!e) return e;
    e.cerrado = fecha || new Date().toISOString().slice(0, 10);
    e.huella = huellaDe(e);
    return e;
  }
  function abrir(e) {
    if (!e) return e;
    delete e.cerrado;
    delete e.huella;
    return e;
  }
  // ¿Cerrado y con el contenido cambiado desde que se firmó? Eso es lo que nunca debería pasar.
  const huellaRota = e => !!(e && e.cerrado && e.huella && huellaDe(e) !== e.huella);
  const rotas = entradas => (entradas || []).filter(huellaRota);
  const cuentaCerradas = entradas => (entradas || []).filter(estaCerrada).length;

  // Nombre de cada lección del banco, por si alguna entrada vieja no lo trae
  function nombresDeLecciones(entradas) {
    const out = {};
    (entradas || []).forEach(e => {
      if (!e.leccion || out[e.leccion]) return;
      const n = LECCIONES[e.leccion] || e.leccionNombre || nombreDeLeccion(e.fuente);
      if (n) out[e.leccion] = n;
    });
    return out;
  }

  return { VERSION, MODOS, modoDe, vozDeModo, paginaDeModo, entrada, nivel, nivelBase, cumple, filtrar, elegir, compasesDe,
    ejercicio, repertorioDe, codificar, decodificar, codigoDeFicha, archivo, leerArchivo, lecciones, comparaLecciones, etiquetar,
    transportarEntrada, transportada, tonicasDeFicha, tonicaEn,
    analizarVoz: analizar, companeraDe: companera,
    candidatas, rejillaAutomatica, enRejilla, conNotasReales, conTiempo, pulso, posicionDe, rehacerConRejilla,
    cifraDeLoEscrito, modeloDeLoEscrito,
    huellaDe, huellaEntera, estaCerrada, cerrar, abrir, huellaRota, rotas, cuentaCerradas,
    leccionDeNombre, nombreDeLeccion, etiquetaLeccion, rotuloLeccion, temaDeLeccion,
    nombresDeLecciones, repertorioDeLeccion, LECCIONES, CODIGO_ANTIGUO, leccionCanonica, INDICE,
    VARIANTES, varianteDe, modeloCabe, CUADERNOS, cuadernoDe };
})();
