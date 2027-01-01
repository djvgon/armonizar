/* =====================================================================
   app.js — Interfaz del alumno: carga el ejercicio, dibuja las paletas,
   recoge las respuestas y corrige.

   Flujo:
     1. Se lee la URL: #ej=<id> carga un ejercicio del corpus o del banco; #e=<texto>
        carga un ejercicio codificado (Ejercicios.codificar). Sin nada,
        el primero del corpus.
     2. Se dibuja la partitura (partitura.js) y dos paletas: el grado de la
        fundamental (I … VII) y la cifra (las del repertorio del ejercicio).
        Cada tecla lleva un número pequeño que la elige desde el teclado.
     3. Para cada nota el alumno indica cifra y grado; la casilla activa
        avanza sola. Se puede pulsar cualquier casilla para volver a ella.
     4. «Corregir» compara cada pareja (cifra, grado) con las admisibles y
        muestra el resultado; la respuesta modelo aparece bajo cada error.
     5. Sonido: cadencia de referencia, realización propuesta, realización
        de lo escrito y un ▶ por nota (véase «Escuchar» más abajo).
   ===================================================================== */

(() => {

  const $ = sel => document.querySelector(sel);

  const estado = {
    ejercicio: null,
    respuestas: [],           // cifra elegida por nota (id) o null
    romanos: [],              // grado elegido por nota ('V') o null
    romanos2: [],             // en un pivote, grado en la tonalidad nueva (la casilla se parte: romano = anterior, romano2 = nueva)
    funciones: [],            // función tonal elegida por nota ('T' | 'S' | 'D') o null
    modoFun: null,            // null (sin fila «Función») | 'dadas' (rellena, fija) | 'pedir' (la rellena el alumno)
    bajos: [],                // melodía de soprano: bajo deducido de cada respuesta (nota o null)
    bajosMal: null,           // melodía de soprano: tras corregir, qué bajos van en rojo
    avisosVoces: [],          // errores de conducción de voces de la realización que se ve (notas en rojo + globo)
    tecnicas: [],             // prolongaciones y cadencias detectadas, para los cuadros (decisión 155)
    marcas: {},               // modulación según el alumno: índice de nota → tonalidad que rige desde ahí
    modoTon: null,            // fila «Tonalidad»: null (no hay) | 'dadas' (rellena) | 'pedir' (la pone el alumno)
    tonalidadBloqueada: false,// la fila «Tonalidad» ya no se edita (modo completo, o marcas acertadas en un reintento)
    resultadoMod: null,       // corrección de la modulación: {ok, info:[…], sobrantes:[…]}
    pedirRomano: true,
    activa: 0,                // nota activa
    campo: 'cifra',           // 'cifra' | 'romano' | 'romano2' | 'tonalidad': qué casilla de la nota activa está resaltada
    corregido: false,
    resultados: null,
    propuesta: null,          // salida del motor de reglas (para explicaciones)
    intento: 0,               // número de correcciones hechas
    primerIntento: null,      // aciertos en la primera corrección
    /* Por nota: {cifra:bool, romano:bool…} — las casillas que ya estaban bien en la
       corrección anterior. Se pintan en verde, pero SIGUEN EDITÁNDOSE (decisión 126):
       bloquearlas dejaba al alumno sin salida, porque a veces el error de una casilla
       solo se arregla tocando otra que estaba bien —cambiar el cifrado obliga a menudo a
       cambiar la fundamental, y al revés—. */
    acertadas: [],
    mostrarSolucion: false,   // si se enseñan las respuestas modelo y las explicaciones
    reintentos: true,         // si el alumno puede corregir solo los errores antes de ver la solución
    modoEj: 'armonizar',      // 'armonizar' | 'cifrar' (Análisis: se muestra la realización modelo) | 'audicion' | 'soprano' (melodía dada; el bajo se deduce)
    realizacionCuando: 'siempre', // 'siempre' (Análisis) | 'alCerrar' (Armonización y Audición: al mostrar la solución)
    verRealizacion: true,     // siempre: quien decide si se ve la realización es la ficha (Diego, 27/9/2026)
    verGrados: true,          // grados de la escala en circulito sobre el bajo (Gjerdingen)
    gradosPermitidos: true,   // el profesor puede quitarlos en el ejercicio
    rotacion: 0,              // posición inicial de Furno (0, 1, 2)
    rigida: false,            // misma disposición en todos los acordes (solo en pruebas.html; el alumno ya no lo ve)
    sonar: true,              // sonar el acorde al completar cifra y grado (marcada por defecto, decisión 96)
    sonando: null,            // nota cuyo acorde está sonando (para resaltar su botón ▶)
    alSonar: null,            // función que la partitura llama al pulsar el ▶ de una nota
    libre: false,             // práctica libre: la página se abrió sin ejercicio en la dirección (se ve el desplegable del corpus)
    ficha: null,              // ficha en curso: {filtro, lista, k, marcador} (varios ejercicios encadenados)
    avisosRespuesta: [],      // avisos de conducción de voces de lo que el alumno ha escrito (al corregir)
    notasAviso: null,         // Set con las notas implicadas en esos avisos: quedan editables
    verEnlaces: false,        // una vez han salido avisos, la realización se queda a la vista para poder arreglarlos
    leerErrores: false        // leer en voz alta la explicación de los errores al corregir (decisión 121)
  };

  /* ---------- Carga ---------- */

  async function leerBanco() {
    const base = location.href.split('#')[0].replace(/[^/]*$/, '');
    const r = await fetch(base + 'banco.json', { cache: 'no-cache' });
    if (!r.ok) throw new Error('el archivo banco.json no está en el servidor');
    return Banco.leerArchivo(await r.json());
  }
  const avisoSinBanco = e => aviso('No se ha podido leer el banco de ejercicios (banco.json): ' + e.message
    + '. Si has abierto la página desde el disco, las fichas solo funcionan con la aplicación publicada.', 12000);

  /* UN FRAGMENTO DEL BANCO POR SU ID (29/12/2026). La vista de profesor enlaza así cada
     fragmento (#ej=A-10-04), y aquí solo se miraban los ejercicios de fábrica: avisaba de que
     no existía y salía el primero. Se abre en el tipo de siempre cuando el enlace no dice
     otro, bajo dado; si el fragmento solo tiene melodía, en soprano. Los que no están cerrados
     siguen sin servirse (decisión 182). */
  async function fragmentoDelBanco(id) {
    const e = (await leerBanco()).find(x => x.id === id);
    if (!e || !Banco.estaCerrada(e)) return null;
    const ej = Banco.ejercicio(e, { modo: e.bajo ? 'armonizar' : 'soprano' }, 0);
    ej.codigoLeccion = e.leccion;   // `ej.leccion` va en palabras; al registro llega el código, A-10
    return ej;
  }

  async function ejercicioDesdeURL() {
    const h = location.hash.replace(/^#/, '');
    const params = new URLSearchParams(h);
    if (params.has('e')) {
      try {
        const ej = Ejercicios.decodificar(params.get('e'));
        const errores = Ejercicios.validar(ej);
        if (errores.length) throw new Error(errores.join(' '));
        if (!ej.id) ej.id = 'url';
        if (!ej.repertorio) ej.repertorio = Ejercicios.REPERTORIO_RO;
        return ej;
      } catch (err) {
        aviso('No se ha podido leer el ejercicio de la dirección: ' + err.message);
      }
    }
    if (params.has('ej')) {
      const deFabrica = Ejercicios.porId(params.get('ej'));
      if (deFabrica) return deFabrica;
      try {
        const ej = await fragmentoDelBanco(params.get('ej'));
        if (ej) return ej;
      } catch (e) { avisoSinBanco(e); return Ejercicios.CORPUS[0]; }
      aviso('No existe el ejercicio «' + params.get('ej') + '»; se muestra el primero.');
    }
    return Ejercicios.CORPUS[0];
  }
  /* Leer el banco tarda; si mientras tanto la dirección ha cambiado, vale la última. */
  async function cargarDesdeURL() {
    const h = location.hash;
    const ej = await ejercicioDesdeURL();
    if (location.hash === h) cargar(ej);
  }

  function cargar(ej) {
    const n = Ejercicios.numNotas(ej);
    /* Registro de la práctica (etapa 8b). Si el enlace no es de ficha, la práctica es
       este único ejercicio: cada uno, la suya. */
    if (!estado.ficha) {
      const suelto = { tipo: 'ejercicio', titulo: ej.coleccion || ej.titulo || '', modo: Ejercicios.modo(ej), n: 1 };
      const cod = /^[A-Z][a-z]?-\d{1,2}/.exec(String(ej.codigoLeccion || ej.leccion || ''));
      Registro.iniciarPractica(suelto);
      Puente.abrir(Object.assign({ repartida: trabajoEnLaDireccion(), lecciones: cod ? [cod[0]] : [],
        fragmentos: [ej.id || 'sin-nombre'] }, suelto));
    }
    Registro.iniciarEjercicio(ej, estado.ficha ? estado.ficha.k : 0);
    // Si se retoma una ficha con este ejercicio ya comprobado, el de ahora es el intento siguiente
    const llevaba = Registro.enCurso();
    estado.ejercicio = ej;
    /* La posición melódica de salida la trae el ejercicio (decisión 270); sin ella, la
       fundamental, como siempre. El mando sigue en la pantalla y el alumno puede cambiarla:
       esto es solo con qué se encuentra al abrirla. */
    estado.rotacion = (typeof ej.posicion === 'number') ? ej.posicion : 0;
    estado.respuestas = new Array(n).fill(null);
    estado.romanos = new Array(n).fill(null);
    estado.romanos2 = new Array(n).fill(null);
    /* La fila del grado es la de la FUNDAMENTAL en los cuatro tipos (decisión 113). O se
       pide o no hay fila: no existe el estado «viene escrita» de la decisión 94. */
    estado.pedirRomano = Ejercicios.pideRomano(ej) || Ejercicios.esSoprano(ej);   // en la melodía de soprano el grado es imprescindible: de él sale el bajo
    estado.modoFun = Ejercicios.funciones(ej);
    estado.funciones = estado.modoFun === 'dadas' ? ej.respuestas.map((_, i) => Ejercicios.funcionModelo(ej, i)) : new Array(n).fill(null);
    /* La función en el PIVOTE se parte en dos, una por tonalidad (decisión 95): la de
       arriba es la del tono de partida y la de abajo la del de llegada. */
    estado.funciones2 = estado.modoFun === 'dadas'
      ? ej.respuestas.map((_, i) => (Ejercicios.esPivote(ej, i) ? Ejercicios.funcionModelo(ej, i) : null))
      : new Array(n).fill(null);
    if (estado.modoFun === 'dadas') ej.respuestas.forEach((_, i) => {
      if (Ejercicios.esPivote(ej, i)) estado.funciones[i] = Ejercicios.funcionModeloEn(ej, i, Ejercicios.tonalidadAntes(ej, i));
    });
    estado.bajos = new Array(n).fill(null);
    estado.bajosMal = null;
    estado.corregido = false;
    estado.resultados = null;
    estado.resultadoMod = null;
    estado.intento = llevaba.intentos;
    estado.primerIntento = llevaba.primero;
    estado.tocadas = null;   // son del ejercicio anterior, que podía tener menos notas
    estado.acertadas = Array.from({ length: n }, () => ({ cifra: false, romano: false, romano2: false, funcion: false, funcion2: false, tonalidad: false }));
    // Modulación: en modo 'completo' las marcas vienen dadas; en 'existe' las pone el alumno
    estado.modoTon = Ejercicios.tonalidades(ej);
    /* Sin fila y con modulación, el fragmento se cifra igualmente en sus tonalidades
       verdaderas: simplemente no se le dicen al alumno (modulación sin anunciar). */
    estado.marcas = estado.modoTon === 'pedir' ? {} : marcasModelo();
    estado.tonalidadBloqueada = estado.modoTon !== 'pedir';
    /* La primera casilla, la que dicte el ORDEN de la nota 0 (decisión 197): con las
       tonalidades por pedir es la del tono de partida, y si no, la función o el grado.
       Va DESPUÉS de fijar `modoTon` y `marcas`, que son de lo que depende. */
    estado.activa = 0;
    estado.campo = campoInicial(0);
    estado.mostrarSolucion = false;
    estado.avisosRespuesta = [];
    estado.notasAviso = null;
    estado.verEnlaces = false;
    estado.reintentos = ej.reintentos !== false;
    estado.modoEj = Ejercicios.modo(ej);
    estado.realizacionCuando = Ejercicios.realizacion(ej);
    estado.gradosPermitidos = Ejercicios.gradosBajo(ej);
    estado.verGrados = estado.gradosPermitidos;
    estado.sonando = null;
    estado.alSonar = sonarAcorde;
    Sonido.parar();
    try { estado.propuesta = Ejercicios.esSoprano(ej) ? Reglas.proponerSoprano(ej, { funciones: ej.funcionesNotas || null }) : Reglas.proponer(ej); } catch (e) { estado.propuesta = null; }
    // El desplegable del corpus y «Otro ejercicio» solo se ven en la práctica libre
    // (la dirección se abrió sin ejercicio). Un enlace a un ejercicio concreto, sea del
    // corpus (#ej=) o configurado (#e=), muestra solo ese ejercicio.
    const delCorpus = !!Ejercicios.porId(ej.id);
    const navegable = estado.libre && delCorpus;
    $('#selector').value = delCorpus ? ej.id : '';
    document.querySelector('.selector-caja').hidden = !navegable;
    $('#btn-siguiente').hidden = !navegable;
    pintarCabecera();
    pintarPaletas();
    pintar();
    $('#resultado').hidden = true;
    $('#resultado').innerHTML = '';
    Puente.presentar(estado.ficha ? estado.ficha.k + 1 : 1, controlesDeEscucha());
  }

  /* ---------- Lo que se cuenta al registro ----------
     Una ficha repartida —un enlace o un QR, con la ficha o el ejercicio dentro— pide haber
     entrado. La práctica libre y los ejercicios del corpus, no. */
  function trabajoEnLaDireccion() {
    const h = new URLSearchParams(location.hash.replace(/^#/, ''));
    return h.has('f') || h.has('e');
  }
  /* `instrumento_de_entrada`: suena el que viene puesto, porque el alumno no ha elegido nunca.
     Sin eso no se distinguiría de quien escogió el piano a propósito. */
  function controlesDeEscucha() {
    let elegido = null;
    try { elegido = localStorage.getItem('armonizar.instrumento'); } catch (e) { /* sin almacenamiento */ }
    return { instrumento: Sonido.instrumentoActual(), instrumento_de_entrada: !elegido,
      sonar_al_elegir: !!estado.sonar, posicion: estado.rotacion, leer_en_voz: !!estado.leerErrores };
  }
  const escuchado = cual => Puente.escucha(cual, Sonido.instrumentoActual());

  /* La foto de un «Comprobar»: lo que hay en cada nota y qué ha fallado. El formato está
     declarado en el registro (armonizar, foto, versión 1): un campo de más y la rechaza. */
  function fotoDelComprobar() {
    const rm = estado.resultadoMod;
    const tonMal = i => !!rm && (rm.sobrantes.includes(i) || rm.faltan.includes(i)
      || rm.info.some(x => x.idx === i && !x.bien) || (i === 0 && !!rm.partida && !rm.partida.bien));
    return { notas: estado.resultados.map((r, i) => {
      const n = { bien: r.ok, cifra: r.cifra };
      if (pideGrado()) { n.romano = r.romano; if (esDoble(i)) n.romano2 = r.romano2; }
      if (estado.modoFun === 'pedir') { n.funcion = r.funcion; if (esDobleFun(i)) n.funcion2 = r.funcion2; }
      if (estado.modoTon === 'pedir') n.tonalidad = estado.marcas[i] ? Teoria.nombreCorto(estado.marcas[i]) : null;
      const falla = [];
      if (!r.okCifra) falla.push('cifrado');
      if (!r.okRomano || !r.okRomano2) falla.push('fundamental');
      if (!r.okFuncion || !r.okFuncion2) falla.push('función');
      if (!r.okEnlace) falla.push('enlace');
      if (tonMal(i)) falla.push('tonalidad');
      if (falla.length) n.falla = falla;
      return n;
    }) };
  }

  /* ---------- Pintado ---------- */

  function pintarCabecera() {
    const ej = estado.ejercicio;
    const f = estado.ficha;
    /* La banda dice DE DÓNDE viene este ejercicio y nada más: «Lección» y el nombre de la
       lección (Diego, 28/9/2026). Por dónde va la ficha —«Ejercicio 1 de 4»— bajó junto a
       «Comprobar», que es donde el alumno mira cuando termina uno. La palabra «Ficha» no
       aportaba nada, y el renglón «Lección …» que había debajo era lo mismo ocupando sitio. */
    const deDonde = ej.leccion || ej.coleccion || (f && f.filtro.titulo) || '';
    const tema = ej.leccionVista || ej.leccion || deDonde;   // ya viene como «Tema 14 · …» (1/10/2026); con variante, la suya (265)
    /* El título del fragmento solo se añade si dice algo NUEVO: cuando el fragmento no
       tiene título propio hereda el nombre de la lección, y la banda repetía «A3-5 · El
       6/4 cadencial · El 6/4 cadencial». */
    const suyo = (ej.titulo && !tema.includes(ej.titulo) && !String(ej.leccion || '').includes(ej.titulo)) ? ej.titulo : '';
    $('#titulo').textContent = tema + (suyo ? (tema ? ' · ' : '') + suyo : '');
    /* EL CRÉDITO DE LA OBRA, bajo la partitura y desde el principio (decisión 198, Diego
       29/9/2026). No es lo mismo que la banda de arriba, que dice de qué LECCIÓN viene el
       ejercicio: esto dice de qué MÚSICA se ha tomado el fragmento. */
    const cred = $('#procedencia-ej');
    /* ¿SE PUEDE OÍR LA MÚSICA DE VERDAD? (acuerdo con el chat auditivo, apartado 6;
       9/10/2026). El panel se prepara para TODO ejercicio —así se cierra y se calla el que
       estuviera abierto— y dice si este trae conexión con el banco auditivo. Si la trae, el
       crédito de la obra es un botón: al pulsarlo se despliega la partitura del pasaje, su
       grabación y los tres botones. */
    /* Y se le da la manera de encender el acorde que suena sobre la partitura del propio
       ejercicio (Diego, 9/10/2026): es `marcarSonando`, la misma que usa la aplicación cuando
       toca la realización, así que la luz es la de siempre y no hay dos maneras de encender
       lo mismo. */
    const hayEscucha = typeof Escucha !== 'undefined' && Escucha.montar(ej, $('#escucha-sitio'), marcarSonando);
    /* El botón de la grabación solo tiene sentido si hay grabación que escuchar. Y la
       columna se marca, porque de ello depende cómo se ven los dos botones en el móvil: con
       grabación, los dos en iconos (piano y auriculares); sin ella, el de la propuesta solo y
       con su texto de siempre. */
    const botonOriginal = $('#btn-original');
    if (botonOriginal) {
      botonOriginal.hidden = !hayEscucha;
      const columna = botonOriginal.parentNode;
      if (columna && columna.classList) columna.classList.toggle('con-grabacion', !!hayEscucha);
    }
    if (cred) {
      const obra = ej.obra || '';
      const rotulo = obra ? (ej.autor ? ej.autor + ', ' : '') + obra : '';
      cred.textContent = '';
      if (rotulo && hayEscucha) {
        const b = document.createElement('button');
        b.type = 'button';
        b.className = 'escuchar-obra';
        b.textContent = rotulo;
        b.title = 'Ver la partitura de la obra y oír la grabación';
        b.addEventListener('click', () => { Puente.ayuda('partitura_obra'); Escucha.alternar(); });
        cred.appendChild(b);
      } else if (rotulo) {
        cred.appendChild(document.createTextNode(rotulo));
      }
      /* Y, si el fragmento trae enlace, dónde ver la partitura de verdad (decisión 199).
         Se abre en otra pestaña y con `noopener`: es una página de fuera. El texto no
         promete nada del otro sitio —«Ver la partitura»— y el globo dice a qué dominio
         lleva, para que el alumno sepa adónde va antes de pulsar. */
      let dominio = '';
      if (ej.enlace) { try { dominio = new URL(ej.enlace).hostname.replace(/^www\./, ''); } catch (e) { dominio = ''; } }
      if (ej.enlace && dominio) {
        const a = document.createElement('a');
        a.href = ej.enlace; a.target = '_blank'; a.rel = 'noopener noreferrer';
        a.className = 'enlace-obra';
        a.textContent = 'Ver la partitura';
        a.title = 'Se abre en otra pestaña, en ' + dominio;
        cred.appendChild(document.createTextNode(obra ? ' · ' : ''));
        cred.appendChild(a);
      }
      cred.hidden = !obra && !(ej.enlace && dominio);
    }
    /* Por dónde va la ficha, abajo y junto al botón de comprobar */
    const donde = $('#donde-ficha');
    if (donde) {
      donde.textContent = f ? 'Ejercicio ' + (f.k + 1) + ' de ' + f.lista.length : '';
      donde.hidden = !f;
    }
    /* ---- El enunciado ----
       Una sola cosa clara —qué hay que hacer— y, debajo, cómo responde la aplicación. Los
       botones de sonido y la tonalidad del fragmento no se explican: están a la vista, se
       entienden pulsándolos y llenaban el enunciado de letra menuda (decisión 57). Solo se
       dice lo que el alumno no puede adivinar mirando: qué se le pide en cada casilla, qué
       filas ha de rellenar y qué significan las notas en rojo. */
    const señala = [];
    if (estado.modoFun === 'pedir') señala.push('su <b>función tonal</b>');
    if (pideGrado()) señala.push('su <b>sonido fundamental</b>');
    señala.push('su <b>cifrado interválico</b> (la inversión en que lo escribes)');
    const que = señala.length > 1
      ? señala.slice(0, -1).join(', ') + ' y ' + señala[señala.length - 1]
      : señala[0];
    const frases = [];
    if (estado.modoEj === 'cifrar') {
      frases.push('<b>Análisis.</b> Tienes este bajo con su armonización a cuatro voces: di qué acorde es cada uno señalando ' + que + '.');
    } else if (estado.modoEj === 'audicion') {
      frases.push('<b>Audición.</b> Escucha la armonización y reconócela: para cada acorde señala ' + que + '.');
    } else if (estado.modoEj === 'soprano') {
      frases.push('<b>Armonización de soprano.</b> Armoniza esta melodía: para cada nota elige un acorde y señala ' + que + '.');
    } else {
      frases.push('<b>Armonización de bajo.</b> Armoniza este bajo: para cada nota elige un acorde y señala ' + que + '.');
    }
    /* Marcar las tonalidades es tarea suya, así que va en la primera línea (decisión 56) */
    const mods = Ejercicios.modulaciones(ej);
    if (estado.modoTon === 'pedir') {
      frases.push('Marca además, en la fila <b>Tonalidad</b>, desde qué nota rige una tonalidad nueva y cuál es'
        + (mods.length ? ': <b>este fragmento modula</b>.' : ', <b>si es que el fragmento cambia de tono</b>.'));
    }
    /* Segunda línea: lo que la aplicación le DA o le enseña por su cuenta, que no es tarea
       y no debe competir con el enunciado. */
    const notas = [];
    if (estado.modoFun === 'dadas') notas.push('La fila <b>Función</b> te da la función tonal de cada acorde: elige acordes que la cumplan.');
    if (estado.modoTon === 'dadas' && mods.length) {
      notas.push('<b>Modula</b> ' + mods.map(m => 'a <b>' + Teoria.nombreTonalidad(m.tonalidad) + '</b> desde la nota ' + (m.nota + 1)).join(' y ')
        + '; ese acorde es común a las dos tonalidades, así que se te pide su sonido fundamental en las dos.');
    }
    if (estado.modoEj === 'armonizar' || estado.modoEj === 'soprano') {
      notas.push('La realización a cuatro voces se va escribiendo a medida que cifras'
        + (estado.modoEj === 'soprano' ? ', con el bajo debajo y la melodía arriba' : '') + '. '
        + 'Si dos acordes seguidos producen un error de conducción de voces (octavas o quintas seguidas, una sensible o una séptima sin resolver), '
        + 'las notas implicadas salen en <span class="ref-mal">rojo</span>: púlsalas para ver de qué error se trata.');
    } else if (estado.modoEj === 'audicion') {
      notas.push('Al terminar verás el bajo y la realización a cuatro voces.');
    }
    /* Que la ficha se entrega ENTERA, con el enunciado (Diego, 28/9/2026): el alumno tiene que
       saberlo desde el principio, no descubrirlo al final. */
    if (estado.ficha && Puente.guardada())
      notas.push('Se guarda sola. Contará como entregada cuando termines ' + (estado.ficha.lista.length > 1
        ? 'los ' + estado.ficha.lista.length + ' ejercicios.' : 'el ejercicio.'));
    $('#instruccion').innerHTML = frases.join(' ')
      + (notas.length ? '<span class="instruccion-nota">' + notas.join(' ') + '</span>' : '');
    /* Lección y repertorio de acordes. Cada lección tiene el suyo, y en una ficha que
       mezcla lecciones hay que decir con qué acordes se espera armonizar cada fragmento:
       si no, no hay forma de acertar. */
    /* La tonalidad del fragmento, en el recuadro de abajo junto a la lección: el enunciado
       ya no la repite (decisión 57), pero el alumno la necesita para cifrar —una armadura
       de un bemol vale para Fa M y para re m—. */
    $('#tonalidad-fragmento').textContent = Teoria.nombreTonalidad(ej.tonalidad);
    // El título de la pestaña dice qué tipo de ejercicio es (decisión 58)
    document.title = 'Práctica armónica · ' + Banco.modoDe(estado.modoEj).etiqueta;
    const filaLec = $('#leccion-fila');
    // Con una variante de la lección (265), el alumno lee el rótulo de la variante
    if (ej.leccion) { $('#leccion').textContent = ej.leccionVista || ej.leccion; filaLec.hidden = false; }
    else filaLec.hidden = true;
    /* El botón de ayuda solo aparece si la lección tiene cuadro de estructuras. */
    const btnEst = $('#btn-estructuras');
    if (btnEst) {
      /* El tema lo trae ya el ejercicio servido (1/10/2026). Antes se sacaba del código
         de la lección leyendo el principio de `ej.leccion`, y eso dejó de valer el día en
         que esa etiqueta pasó a decir «Tema 14 · …» en vez de «A4-11 · …». */
      const codigo = String(ej.leccion || '').match(/^[A-Za-z]{1,3}\d*-\d{1,2}/);
      const tema = ej.tema || (codigo ? temaDeCodigo(codigo[0]) : null);
      btnEst.hidden = !tema;
      btnEst.dataset.tema = tema ? String(tema) : '';
    }
    const deLaLeccion = ej.leccion ? 'de este tema' : 'en este ejercicio';
    const rep = $('#repertorio');
    rep.innerHTML = '';
    const acordes = Array.isArray(ej.acordes) && ej.acordes.length ? ej.acordes : null;
    /* El inventario de acordes, SIN inversiones (decisión 92). En una ficha es el de
       TODA la ficha —la unión de las lecciones que entran, que por ser acumulativas es
       «todo lo visto hasta la más avanzada»— y no cambia de un fragmento a otro: es la
       lista que Diego escribe en la pizarra al empezar la clase. */
    let acordesFicha = estado.ficha
      ? [...new Set([].concat(...estado.ficha.lista.map(e => e.leccionAcordes || [])))]
      : null;
    /* CON UNA VARIANTE DE LA LECCIÓN (265) ese inventario se recorta igual que el
       repertorio. Se construye de las entradas del banco y no del ejercicio servido, de
       modo que sin esto la ficha le anunciaría al alumno un acorde —el V7— que su propia
       paleta no le deja escribir. */
    const fvar = (estado.ficha && estado.ficha.filtro && estado.ficha.filtro.sinSeptima)
      ? Banco.varianteDe(estado.ficha.filtro.leccion) : null;
    if (fvar) acordesFicha = fvar.acordes.slice();
    const inv = Ejercicios.inventario((acordesFicha && acordesFicha.length) ? acordesFicha : acordes);
    if (inv.length) {
      $('#etiqueta-repertorio').textContent = estado.ficha ? 'En esta ficha entran' : 'En este ejercicio entran';
      inv.forEach(a => {
        const s = document.createElement('span');
        s.className = 'ficha ficha-romano';
        s.textContent = a.nombre;
        // El detalle sigue a mano, sin llenar la cabecera: las inversiones, en el título
        s.title = a.posiciones.length > 1
          ? a.nombre + ' — en este repertorio, en ' + a.posiciones.length + ' posiciones: ' + a.posiciones.join(' · ')
          : a.nombre + ' — solo en ' + a.posiciones[0];
        rep.appendChild(s);
      });
    } else {
      $('#etiqueta-repertorio').textContent = 'Cifrados ' + deLaLeccion;
      ej.repertorio.forEach(id => {
        const c = Teoria.CIFRADOS[id];
        const s = document.createElement('span');
        s.className = 'ficha';
        s.title = c.descripcion;
        s.appendChild(Partitura.iconoCifra(id, 26));
        rep.appendChild(s);
      });
    }
    const gr = $('#grados');
    gr.innerHTML = '';
    const ayuda = Ejercicios.ayudaGrados(ej);
    $('#etiqueta-grados').textContent = 'Sonidos fundamentales en este ejercicio';
    $('#grados-fila').hidden = !pideGrado() || ayuda === 'ninguna' || (estado.modoEj === 'soprano' && !!acordes);
    if (pideGrado() && ayuda !== 'ninguna') Ejercicios.grados(ej).forEach(r => {
      const s = document.createElement('span');
      s.className = 'ficha ficha-romano';
      /* El grado, con el color de su función tonal, igual que su tecla (Diego, 28/9/2026):
         el alumno ve de un vistazo qué funciones entran en el ejercicio. */
      s.dataset.romano = r;
      s.textContent = r;
      gr.appendChild(s);
    });
  }

  function tecla(clase, contenido, titulo, alPulsar) {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'tecla ' + clase;
    b.title = titulo || '';
    if (typeof contenido === 'string') b.textContent = contenido; else b.appendChild(contenido);
    b.addEventListener('click', alPulsar);
    return b;
  }

  // Tecla del teclado que elige la opción k (0-based) de una paleta: 1…9 y 0 para la décima.
  const atajo = k => (k < 9 ? String(k + 1) : k === 9 ? '0' : '');

  function pintarPaletas() {
    /* Paleta de funciones tonales (solo si se piden). El número de cada tecla es el GRADO
       de la escala que da nombre a la función (decisión 107, Diego): tónica 1,
       subdominante 4, dominante 5. Así la tecla se aprende sola y no depende del sitio que
       ocupe el botón. La dominante de la dominante lleva el 2, que es el grado sobre el
       que se construye. */
    const NUM_FUNCION = { T: '1', S: '4', D: '5', DD: '2', N: '0' };   // «ninguna» lleva el 0 (decisión 116)
    const pf = $('#paleta-funciones');
    pf.innerHTML = '';
    $('#paleta-funciones-caja').hidden = estado.modoFun !== 'pedir';
    if (estado.modoFun === 'pedir') {
      Ejercicios.funcionesDelEjercicio(estado.ejercicio).forEach(f => {
        const n = NUM_FUNCION[f] || '';
        const cont = document.createDocumentFragment();
        const txt = document.createElement('span'); txt.className = 'tecla-romano-texto'; txt.textContent = Teoria.textoFuncion(f); cont.appendChild(txt);
        const num = document.createElement('span'); num.className = 'tecla-num'; num.textContent = n; cont.appendChild(num);
        const b = tecla('tecla-fun', cont, Teoria.NOMBRE_FUNCION[f] + (n ? ' (tecla ' + n + ')' : ''), () => responderFuncion(f));
        b.dataset.funcion = f; if (n) b.dataset.atajo = n;
        b.setAttribute('aria-label', 'Función ' + Teoria.NOMBRE_FUNCION[f]);
        pf.appendChild(b);
      });
      pf.appendChild(tecla('tecla-borrar', 'Borrar', 'Vaciar la casilla activa (Retroceso)', borrar));
    }
    // Paleta de grados: el número pequeño es el del grado (I = 1 … VII = 7)
    const pr = $('#paleta-romanos');
    pr.innerHTML = '';
    $('#paleta-romanos-caja').hidden = !pideGrado();
    if (pideGrado()) {
      /* Los grados de la FUNDAMENTAL en romano, en los cuatro tipos de ficha (decisión
         113): los siete diatónicos y, detrás, los CROMÁTICOS —la dominante de la
         dominante (V/V), que no es un grado de la escala sino una dominante secundaria
         (decisión 48)—, que solo aparecen cuando el ejercicio los usa o cuando la paleta
         está completa y la lección los trae en su repertorio. */
      /* El número pequeño es el del GRADO, no el sitio que ocupa en la paleta (I = 1 …
         VII = 7), de modo que la tecla es la misma esté la paleta completa o recortada. */
      const todos = Teoria.ROMANOS.concat(Teoria.GRADOS_CROMATICOS);
      const numeroDe = r => (todos.indexOf(r) >= 0 ? todos.indexOf(r) + 1 : null);
      Ejercicios.paletaGrados(estado.ejercicio).forEach(r => {
        const k = numeroDe(r);
        const cont = document.createDocumentFragment();
        const txt = document.createElement('span');
        txt.className = 'tecla-romano-texto';
        txt.textContent = r;
        cont.appendChild(txt);
        if (k !== null) {
          const num = document.createElement('span');
          num.className = 'tecla-num';
          num.textContent = String(k);
          cont.appendChild(num);
        }
        const b = tecla('tecla-romano', cont, 'Sonido fundamental ' + r + (k !== null ? ' (tecla ' + k + ')' : ''), () => responderRomano(r));
        b.dataset.romano = r;
        if (k !== null) b.dataset.atajo = String(k);
        b.setAttribute('aria-label', 'Sonido fundamental ' + r);
        pr.appendChild(b);
      });
    }
    /* Paleta de cifras: el número pequeño es la posición en la paleta (1, 2, 3…). El orden
       lo pone `ordenarCifras` —tríadas, dominantes y séptimas diatónicas, cada familia por
       inversiones (decisión 107)—, no el orden en que esté guardado el repertorio de la
       lección; así las fichas ya repartidas también salen ordenadas. */
    const pc = $('#paleta');
    pc.innerHTML = '';
    /* Las cifras van dentro del recuadro de su familia —tríada, séptima de dominante y
       demás séptimas diatónicas—, que es como se explican en clase; la lista entera
       seguida era demasiado larga para leerla de un vistazo (Diego, 27/9/2026). */
    let familia = null, caja = null;
    Ejercicios.ordenarCifras(estado.ejercicio.repertorio).forEach((id, k) => {
      const c = Teoria.CIFRADOS[id];
      const f = Ejercicios.familiaCifra(id);
      if (f !== familia) {
        familia = f;
        caja = document.createElement('span');
        caja.className = 'familia-cifras';
        const nom = document.createElement('span');
        nom.className = 'familia-nombre';
        const nombres = (Ejercicios.FAMILIAS && Ejercicios.FAMILIAS[f]) || { larga: '', corta: '' };
        nom.innerHTML = '<span class="etq-larga"></span><span class="etq-corta"></span>';
        nom.querySelector('.etq-larga').textContent = nombres.larga;
        nom.querySelector('.etq-corta').textContent = nombres.corta;
        caja.appendChild(nom);
        pc.appendChild(caja);
      }
      const cont = document.createDocumentFragment();
      cont.appendChild(Partitura.iconoCifra(id, 38));
      const num = document.createElement('span');
      num.className = 'tecla-num';
      num.textContent = atajo(k);
      cont.appendChild(num);
      const b = tecla('tecla-cifra', cont, c.nombre + ' — ' + c.descripcion + (atajo(k) ? ' (tecla ' + atajo(k) + ')' : ''), () => responderCifra(id));
      b.dataset.id = id;
      b.dataset.atajo = atajo(k);
      b.setAttribute('aria-label', 'Cifrado interválico ' + c.nombre);
      caja.appendChild(b);
    });
    pc.appendChild(tecla('tecla-borrar', 'Borrar', 'Vaciar la casilla activa (Retroceso)', borrar));
    pintarPaletaTonalidades();
    colocarMandos();
  }

  /* DÓNDE VAN «SONAR AL ELEGIR» Y «CUADRO DE CIFRADOS»

     En pantalla grande, donde sobra sitio, siguen con las paletas (Diego, 28/9/2026):
     «Sonar al elegir» EN el primer renglón que esté a la vista —el de la función tonal
     cuando se piden— pegado al borde derecho del recuadro de la partitura, porque no es
     una herramienta de audio como las de arriba sino lo que hacen ESTAS teclas; y el
     acceso al cuadro de cifrados al pie, centrado bajo las teclas que explica.

     En el MÓVIL los dos salen del teclado flotante y se van al segundo renglón de la
     barra, bajo el encabezado (decisión 196, Diego 29/9/2026): «saca del espacio flotante
     de los selectores de cifrado la casilla de sonar cuando se selecciona y el botón sobre
     cifrados… de manera que se aproveche más espacio en el espacio flotante». Abajo solo
     quedan TECLAS, y el renglón de la función tonal —que iba estrujado contra «Sonar al
     elegir», con T, S y D en poco más de media pantalla— recupera el ancho entero.

     Se MUEVE el nodo, no se vuelve a crear: conserva su estado (la casilla marcada) y su
     escuchador. Y se recoloca en cada repintado y en cada `resize`, que es cuando puede
     cambiar el tamaño de la pantalla o la paleta que encabeza. */
  function colocarMandos() {
    const barra = $('#realizacion-barra');
    if (!barra) return;
    const etiqueta = $('#sonar') && $('#sonar').closest('label');
    const pie = document.querySelector('.paletas-pie');
    if (compacto()) {
      let hueco = $('#mandos-movil');
      if (!hueco) {
        hueco = document.createElement('span');
        hueco.id = 'mandos-movil';
        hueco.className = 'control mandos-movil';
        barra.appendChild(hueco);
      }
      if (etiqueta && etiqueta.parentElement !== hueco) hueco.appendChild(etiqueta);
      if (pie && pie.parentElement !== hueco) hueco.appendChild(pie);
    } else {
      const caja = [...document.querySelectorAll('#paletas .paleta-caja')].find(c => !c.hidden);
      if (etiqueta && caja && etiqueta.parentElement !== caja) caja.appendChild(etiqueta);
      const panel = $('#paletas');
      if (pie && panel && pie.parentElement !== panel) panel.appendChild(pie);
    }
  }

  /* ---------- Modulación: lecturas y marcas ---------- */

  // Marcas del ejercicio (índice de la nota pivote → tonalidad nueva)
  function marcasModelo() {
    const m = {};
    Ejercicios.modulaciones(estado.ejercicio).forEach(x => { m[x.nota] = x.tonalidad; });
    return m;
  }
  // Tonalidad que rige en cada nota según unas marcas: [{ton, antes}] (antes solo en las notas marcadas)
  function lecturaCon(marcas) {
    const n = estado.respuestas.length;
    let ton = estado.ejercicio.tonalidad;
    const out = [];
    for (let i = 0; i < n; i++) {
      /* La marca de la nota 0 dice en qué tono EMPIEZA: solo es pivote si es un tono
         distinto del del fragmento (decisiones 188 y 194). */
      if (marcas[i] && !(i === 0 && Teoria.mismaTonalidad(marcas[i], ton))) { out.push({ ton: marcas[i], antes: ton }); ton = marcas[i]; }
      else if (marcas[i]) out.push({ ton });
      else out.push({ ton });
    }
    return out;
  }
  const lecturaAlumno = () => lecturaCon(estado.marcas);
  // ¿La casilla de grado de la nota i está partida en dos (nota marcada)?
  // La casilla de grado se parte en dos solo si la fila «Tonalidad» está a la vista: sin
  // ella, el pivote se cifra en la tonalidad que rige, sin desvelar que hay un cambio.
  /* ¿Hay fila de grado? Desde la decisión 113 no hay más que dos posibilidades —se pide o
     no está—, así que `pideGrado` y `estado.pedirRomano` son lo mismo. Se conserva el
     nombre porque por él pasan la navegación, la paleta, el enunciado y la corrección. */
  const pideGrado = () => estado.pedirRomano;
  const marcaPivote = i => !!estado.marcas[i] && !(i === 0 && estado.ejercicio && Teoria.mismaTonalidad(estado.marcas[0], estado.ejercicio.tonalidad));
  const esDoble = i => hayFilaTonalidad() && marcaPivote(i) && estado.pedirRomano;        // la nota 0 incluida (188 y 194)
  const hayFilaTonalidad = () => estado.modoTon !== null;
  const tonalidadEditable = () => estado.modoTon === 'pedir' && !estado.tonalidadBloqueada && !estado.corregido;

  // Paleta de tonalidades: las cinco vecinas de la que rige antes de la nota activa
  function pintarPaletaTonalidades() {
    const caja = $('#paleta-tonalidades-caja');
    const pal = $('#paleta-tonalidades');
    pal.innerHTML = '';
    /* La paleta de tonos hace falta SIEMPRE que la fila «Tonalidad» se pueda editar, y eso
       no tiene nada que ver con que se pida además el sonido fundamental.
       Hasta la decisión 236 esta condición exigía `estado.pedirRomano`, y con ella un enlace
       de los repartidos antes de la decisión 233 —los que llevan `pedirRomano: false`— abría
       la fila editable y sin ninguna manera de rellenarla: ni paleta ni atajos de teclado,
       porque las teclas ni se construían. El ejercicio no se podía terminar (Diego,
       2/10/2026: «no aparecen los controles para seleccionar la tonalidad, con lo que es
       imposible resolver el ejercicio satisfactoriamente»).
       Al salir aquí sin construir las teclas, un número pulsado con el foco en una casilla
       de tonalidad NO rellena nada cuando la fila viene dada: antes las teclas se creaban
       igual, escondidas, y seguían respondiendo al atajo. */
    if (!tonalidadEditable()) { caja.hidden = true; return; }
    caja.hidden = false;
    const i = estado.activa;
    const sinEsta = Object.assign({}, estado.marcas); delete sinEsta[i];
    const antes = lecturaCon(sinEsta)[i].ton;
    /* En la PRIMERA nota, lo que se pregunta es en qué tono empieza el fragmento, así que
       su propio tono ha de estar en la paleta, además de los vecinos, por si el primer
       acorde es ya el pivote de una modulación (decisión 194).

       Y EL ORDEN ES EL DEL CÍRCULO DE QUINTAS, NO «EL SUYO PRIMERO» (decisión 252, Diego
       15/10/2026: «la tonalidad del fragmento siempre aparece la primera. Esto hace que
       resulte irrelevante decidir el tono del fragmento»). Se ordenan por armadura —de los
       bemoles a los sostenidos— y, dentro de cada armadura, el mayor antes que su relativo
       menor: Fa M · re m · Do M · la m · Sol M · mi m. El mismo orden sirve para las
       modulaciones de las demás notas, donde además se lee mejor. */
    const porCirculo = (a, b) => Teoria.armadura(a) - Teoria.armadura(b)
      || (a.modo === 'mayor' ? 0 : 1) - (b.modo === 'mayor' ? 0 : 1);
    const destinos = (i === 0 ? [antes].concat(Teoria.tonalidadesVecinas(antes)) : Teoria.tonalidadesVecinas(antes))
      .filter((t, k, lista) => lista.findIndex(x => Teoria.mismaTonalidad(x, t)) === k)
      .sort(porCirculo);
    destinos.forEach((t, k) => {
      const cont = document.createDocumentFragment();
      const txt = document.createElement('span'); txt.className = 'tecla-romano-texto'; txt.textContent = Teoria.nombreCorto(t); cont.appendChild(txt);
      const num = document.createElement('span'); num.className = 'tecla-num'; num.textContent = String(k + 1); cont.appendChild(num);
      const b = tecla('tecla-ton', cont, Teoria.nombreTonalidad(t) + ' (tecla ' + (k + 1) + ')', () => marcarTonalidad(t));
      b.dataset.atajo = String(k + 1);
      b.dataset.ton = t.tonica + '/' + t.modo;
      if (estado.marcas[i] && Teoria.mismaTonalidad(estado.marcas[i], t)) b.classList.add('elegida');
      pal.appendChild(b);
    });
    pal.appendChild(tecla('tecla-borrar', 'Quitar', 'Quitar la marca de esta nota (Retroceso)', borrar));
  }

  // Estado que la partitura necesita para la fila «Tonalidad» y los rótulos
  function prepararModulacion() {
    const ej = estado.ejercicio;
    if (!hayFilaTonalidad()) {
      estado.filaTonalidad = null;
      estado.dobles = [];
      // Sin fila, la modulación solo se descubre al ver la solución
      const rotulo = m => (m.nota === 0 ? Teoria.nombreCorto(Ejercicios.tonalidadAntes(ej, 0)) + ' ' : '') + '→ ' + Teoria.nombreCorto(m.tonalidad);   // los dos tonos en el pivote de la 1.ª nota (186)
      estado.etiquetas = estado.mostrarSolucion
        ? Ejercicios.modulaciones(ej).map(m => ({ i: m.nota, texto: rotulo(m), clase: 'solucion' }))
        : [];
      return;
    }
    const n = estado.respuestas.length;
    estado.dobles = estado.respuestas.map((_, i) => esDoble(i));
    const celdas = [];
    const resMarcas = estado.corregido && estado.resultadoMod ? estado.resultadoMod : null;
    for (let i = 0; i < n; i++) {
      const c = { texto: '', clase: '', fija: false };
      /* En la nota 0, la casilla enseña la tonalidad del fragmento… salvo que ESA nota sea
         ya el pivote de una modulación (decisión 188): entonces enseña la que empieza ahí, y
         el tono de partida se escribe como rótulo del renglón que se deja.
         Y SALVO QUE LAS TONALIDADES SE PIDAN (decisión 194, Diego 29/9/2026: «no le debe
         aparecer la tonalidad inicial mostrada por defecto, sino que ha de marcarla él»):
         entonces la casilla sale vacía y editable, porque decir en qué tono empieza el
         fragmento es la primera parte del ejercicio. */
      if (i === 0 && !estado.marcas[0] && estado.modoTon !== 'pedir') { c.texto = Teoria.nombreCorto(ej.tonalidad); c.clase = 'inicial'; c.fija = true; }
      else if (estado.marcas[i]) {
        c.texto = Teoria.nombreCorto(estado.marcas[i]);
        if (estado.modoTon === 'dadas') { c.clase = 'dada'; c.fija = true; }
        else if (resMarcas) c.clase = resMarcas.correctas.includes(i) ? 'bien' : 'mal';
        else if (estado.tonalidadBloqueada) c.clase = 'bien fija';   // 'dadas' o 'completo': esta sí es fija de verdad
      } else if (resMarcas && resMarcas.faltan.includes(i)) { c.clase = 'mal'; c.texto = '¿?'; }
      celdas.push(c);
    }
    /* Ya comprobada, la casilla de tonalidad también reabre el ejercicio al tocarla (Diego,
       28/12/2026), como las demás. No basta con `editable`: esa decide además qué casillas
       vacías se dibujan, y con el ejercicio comprobado no se dibujan. */
    const reabre = estado.modoTon === 'pedir' && !estado.tonalidadBloqueada && estado.corregido && !estado.mostrarSolucion;
    estado.filaTonalidad = { visible: true, editable: tonalidadEditable(), reabre, celdas };
    // Rótulos encima del sistema: con las tonalidades dadas, siempre; si las pone el alumno, al mostrar la solución
    estado.etiquetas = [];
    if (estado.modoTon === 'dadas' || estado.mostrarSolucion) {
      const rotulo = m => (m.nota === 0 ? Teoria.nombreCorto(Ejercicios.tonalidadAntes(ej, 0)) + ' ' : '') + '→ ' + Teoria.nombreCorto(m.tonalidad);   // los dos tonos en el pivote de la 1.ª nota (186)
      Ejercicios.modulaciones(ej).forEach(m => estado.etiquetas.push({ i: m.nota, texto: rotulo(m), clase: estado.modoTon === 'dadas' ? 'dada' : 'solucion' }));
    }
  }

  // Estado que la partitura necesita para la fila «Función»
  function prepararFunciones() {
    const ej = estado.ejercicio;
    if (!estado.modoFun) { estado.filaFunciones = null; return; }
    const una = (i, campo) => {
      const lista = campo === 'funcion2' ? estado.funciones2 : estado.funciones;
      const ok = r => (campo === 'funcion2' ? r.okFuncion2 : r.okFuncion);
      const c = { texto: Teoria.textoFuncion(lista[i]), clase: '', fija: false };
      if (estado.modoFun === 'dadas') { c.clase = 'dada'; c.fija = true; }
      else if (estado.corregido && estado.resultados) c.clase = ok(estado.resultados[i]) ? 'bien' : 'mal';
      else if (acertada(i, campo)) c.clase = 'bien';
      /* La función del modelo YA NO se escribe dentro de la casilla vacía (Diego,
         28/9/2026, decisión 152). Se escribía ahí y, como la casilla está corregida, salía
         pintada de rojo: parecía una respuesta del alumno, y encima equivocada. Ahora va al
         renglón naranja de la solución, con el grado y la cifra del mismo acorde. La
         casilla se queda diciendo solo lo tuyo: verde, rojo o vacía. */
      return c;
    };
    const celdas = estado.respuestas.map((_, i) => una(i, 'funcion'));
    const celdas2 = estado.respuestas.map((_, i) => (esDobleFun(i) ? una(i, 'funcion2') : null));
    /* Ya comprobada, la casilla de función también se toca (Diego, 28/12/2026): como las de
       fundamental y cifrado, reabre el ejercicio (decisión 126). Antes se quedaba fija, y con
       la función en rojo había que tocar otra casilla para poder arreglarla. Solo se cierra
       con la solución a la vista, que es lo que mira `reabrir`. */
    estado.filaFunciones = { visible: true, editable: estado.modoFun === 'pedir' && !estado.mostrarSolucion,
      celdas, celdas2, dobles: estado.respuestas.map((_, i) => esDobleFun(i)) };
  }

  // Melodía de soprano: el bajo que corresponde a cada respuesta (fundamental + cifra)
  function prepararBajos() {
    if (estado.modoEj !== 'soprano') { estado.vozDada = null; estado.bajos = []; return; }
    estado.vozDada = 'soprano';
    /* Con la solución a la vista, el bajo que se dibuja es el del modelo: si no, la
       armonización buena se escribiría sobre el bajo que dedujo una respuesta equivocada. */
    estado.bajos = estado.mostrarSolucion
      ? Ejercicios.bajosDe(estado.ejercicio, romanosSolucionBajo(), cifrasSolucion())
      : Ejercicios.bajosDe(estado.ejercicio, estado.ejercicio.respuestas.map((_, i) => romanoDelBajo(i)), estado.respuestas);
    estado.bajosMal = !estado.mostrarSolucion && estado.corregido && estado.resultados ? estado.resultados.map(r => !r.ok) : null;
  }
  const melodia = () => Reglas.notasDe(estado.ejercicio);

  function responderFuncion(f) {
    const campo = estado.campo === 'funcion2' && esDobleFun(estado.activa) ? 'funcion2' : 'funcion';
    if (estado.modoFun !== 'pedir' || !reabrir()) return;
    const i = estado.activa;
    estado.campo = campo;
    if (campo === 'funcion2') estado.funciones2[i] = f; else estado.funciones[i] = f;
    if (estado.tocadas) estado.tocadas[i].funcion = true;
    avanzar();
    pintar();
  }

  function marcarTonalidad(t) {
    if (!tonalidadEditable()) return;
    const i = estado.activa;
    estado.marcas[i] = t;
    if (estado.tocadas) estado.tocadas[i].tonalidad = true;
    /* Al marcar, el acorde se parte en DOS LECTURAS y aparecen la función y el grado de la
       tonalidad nueva. Se salta a la primera casilla de ESTA nota que quede por rellenar,
       en el orden en que se rellenan, para no pasar al acorde siguiente con el pivote a
       medias (Diego, 25/9). Antes solo se miraba el grado, así que con las funciones
       pedidas la segunda función se quedaba sin visitar.
       Con el orden de la 197 —las dos lecturas seguidas y el cifrado al final— esto vale
       igual se marque el tono antes o después de cifrar el acorde: si se marcó antes, se
       sigue por la función de partida; si se marcó después, por la del tono nuevo. */
    const pendiente = camposDe(i).find(c => !acertada(i, c) && !valorDe(i, c));
    if (pendiente) estado.campo = pendiente;
    pintar();
  }

  // ¿Puede verse ahora el pentagrama de sol? En Análisis, siempre; en Armonización y
  // Audición, cuando el ejercicio está cerrado (solución a la vista).
  const puedeVerseRealizacion = () => estado.realizacionCuando === 'siempre' || estado.mostrarSolucion || estado.verEnlaces;
  function realizacionVisible() { return puedeVerseRealizacion() && estado.verRealizacion; }
  // ¿Se dibuja el pentagrama del bajo? En Audición, solo al cerrar el ejercicio.
  const bajoVisible = () => Ejercicios.verBajo(estado.ejercicio) || estado.mostrarSolucion;

  // ¿La nota i tiene ya cifra y grado (o solo cifra, si no se pide el grado)?
  // En una nota marcada como cambio de tonalidad hacen falta los dos grados.
  function notaCompleta(i) {
    return !!estado.respuestas[i] && (!pideGrado() || (!!estado.romanos[i] && (!esDoble(i) || !!estado.romanos2[i])));
  }

  const cifrasModelo = () => estado.ejercicio.respuestas.map((_, i) => Ejercicios.admisibles(estado.ejercicio, i)[0]);
  /* La respuesta modelo, separada en grado y cifra: en las armonizaciones la respuesta se
     guarda como pareja «V|65d», y la realización necesita solo la cifra. */
  const modeloPar = i => Ejercicios.par(Ejercicios.admisibles(estado.ejercicio, i)[0]);
  /* QUÉ SE ENSEÑA AL VER LA SOLUCIÓN (Diego, 28/9/2026, corrigiendo la decisión 145).
     No la respuesta del modelo entera, sino **la del alumno con lo que falló arreglado**:
     donde acertó se queda SU acorde, aunque el modelo prefiera otro de los admitidos. Si no,
     alguien que lo tiene TODO bien veía cambiada media armonización y marcada en naranja,
     que es justo lo contrario de lo que el naranja quiere decir. */
  const acertoElAcorde = i => {
    const r = (estado.resultados || [])[i];
    return !!(r && r.okCifra && (estado.modoEj !== 'soprano' || r.okRomano));
  };
  const cifrasSolucion = () => estado.ejercicio.respuestas.map((_, i) =>
    (acertoElAcorde(i) && estado.respuestas[i] ? estado.respuestas[i] : modeloPar(i).cifra));
  const romanosSolucion = () => estado.ejercicio.respuestas.map((_, i) =>
    (acertoElAcorde(i) && estado.romanos[i] ? estado.romanos[i] : modeloPar(i).romano));

  /* EL GRADO CON EL QUE SE DEDUCE EL BAJO (decisión 272). En el acorde pivote la casilla se
     parte en dos (decisión 95): arriba va el grado leído en la tonalidad que TERMINA y abajo
     el de la que EMPIEZA, que es la que rige. `bajosDe` resuelve el grado en la que rige, de
     modo que con la mitad de arriba construía otro acorde —la decisión 188 otra vez: «el VI
     de Do M, la–do–mi, salía fa–la–do al leerlo en la menor»—. El bajo sale, pues, de la
     mitad de abajo, que es justamente la que se juzga en la tonalidad que rige; mientras no
     esté puesta no hay grado con el que deducirlo, y es mejor no dibujar acorde que dibujar
     otro. */
  const romanoDelBajo = i => (esDoble(i) ? (estado.romanos2[i] || null) : estado.romanos[i]);
  const romanosSolucionBajo = () => estado.ejercicio.respuestas.map((_, i) =>
    (acertoElAcorde(i) && romanoDelBajo(i)) || modeloPar(i).romano);

  /* ---------- EL RENGLÓN DE LA SOLUCIÓN (decisión 152, Diego 28/9/2026) ----------
     Una sola tinta y un solo sitio: bajo cada nota que falló, una línea NARANJA con
     función · grado · cifra. Queda así el reparto: naranja = lo que pone la solución;
     verde = lo que acertaste; rojo = lo que fallaste. Y es el MISMO naranja de las notas
     que la solución cambia en el pentagrama, que era lo que faltaba por explicar.

     Lo importante es de dónde sale: de los mismos pares grado+cifra con los que se realiza
     el pentagrama, así que el cifrado que se lee aquí es siempre el de los acordes
     dibujados arriba («el cifrado ha de coincidir con los acordes escritos», Diego). Antes
     se imprimía `parejas[0].cifra` —la primera admitida— pasara lo que pasara: bastaba
     acertar la cifra con otra admisible y fallar la función para que abajo pusiera un
     acorde y arriba sonara otro. */
  const paresSolucion = () => {
    // En Análisis el pentagrama es siempre el del modelo: el alumno no lo escribe, lo lee.
    if (estado.modoEj === 'cifrar') return estado.ejercicio.respuestas.map((_, i) => modeloPar(i));
    const rom = romanosSolucion(), cif = cifrasSolucion();
    return rom.map((r, i) => ({ romano: r, cifra: cif[i] }));
  };

  /* La función que corresponde al acorde DIBUJADO. Donde la solución es la del modelo la
     da el ejercicio, que sabe de tonalidades, de acordes prestados y de la cadencia rota, y
     respeta la que fije la ficha; donde se conserva el acorde del alumno —porque acertó con
     una admisible distinta— se deduce de SU grado y SU cifra, con sus vecinos. */
  function funcionSolucionEn(pares, i, ton) {
    const ej = estado.ejercicio, mod = modeloPar(i);
    if (pares[i].romano === mod.romano && pares[i].cifra === mod.cifra) {
      return ton ? Ejercicios.funcionModeloEn(ej, i, ton) : Ejercicios.funcionModelo(ej, i);
    }
    const sig = pares[i + 1] || {};
    return Teoria.funcionDe(pares[i].romano, sig.romano || null, pares[i].cifra, sig.cifra || null,
                            i > 0 ? pares[i - 1] : null);
  }

  /* EL PORQUÉ QUE VA EN EL GLOBO (decisión 154, Diego 28/9/2026): «ve al grano, no repitas
     lo que ya está en el cifrado naranja». Las explicaciones del motor vienen con la forma
     «<por qué>: <qué acorde>», y ese acorde es justo lo que se lee debajo de la nota. Así
     que se corta por los dos puntos cuando lo que sigue es corto —un acorde y poco más— y
     se deja entero cuando lo que sigue trae razonamiento de verdad («la armonía ha de
     cambiar…»). Si al cortar queda un jirón de tres palabras, no se corta: «Grado 1» a
     secas no es una frase. Y se quita el paréntesis final del modo soprano —«(bajo do;
     función T, tónica)»—, que repite el bajo y la función una por una. */
  function alGrano(texto) {
    let t = String(texto || '').trim();
    t = t.replace(/\s*\(bajo [^)]*\)\s*(?=\.?$)/i, '');
    const k = t.indexOf(': ');
    if (k >= 14) {
      const cola = t.slice(k + 2);
      if (cola.length <= 45 && !/\.\s/.test(cola)) t = t.slice(0, k);
    }
    return t ? t.replace(/[.;,\s]+$/, '') + '.' : '';
  }

  /* ---------- LAS TÉCNICAS ARMÓNICAS (decisión 155, Diego 28/9/2026) ----------
     Prolongaciones y cadencias, encerradas en un cuadro sobre los acordes que las forman.
     Se calculan AL COMPROBAR y sobre lo que escribió el ALUMNO, acertado o no: lo que
     enseña es ver qué ha construido él. Con la solución a la vista se redibujan sobre la
     buena, que es la que entonces está en el papel. */
  /* El grado del acorde modelo de una nota, en la tonalidad que rige ahí y como un solo
     romano (sin la doble lectura del pivote). */
  function gradoModeloEn(i) {
    try { return Ejercicios.gradoDe(estado.ejercicio, Ejercicios.parejas(estado.ejercicio, i)[0]) || null; }
    catch (e) { return null; }
  }

  function prepararTecnicas() {
    estado.tecnicas = [];
    if (!estado.corregido || typeof Tecnicas === 'undefined') return;
    const ej = estado.ejercicio, res = estado.resultados || [];
    if (!res.length) return;
    const sol = estado.mostrarSolucion ? paresSolucion() : null;
    const funs = sol ? null : cadenaDeFunciones(res);
    const acordes = res.map((r, i) => {
      let ton = null;
      try { ton = Ejercicios.tonalidadEn(ej, i); } catch (e) { ton = ej.tonalidad; }
      if (sol) {
        if (!sol[i] || !sol[i].cifra) return null;
        /* En Análisis y en la armonización de BAJO las respuestas del banco son cifras a
           secas, sin grado, así que `paresSolucion()` trae `romano: null`. El grado existe
           igual —la cifra sobre esa nota del bajo lo determina—, y la corrección ya lo tiene
           calculado: el del modelo en `modeloRomano` y el del alumno en `gradoReal`. Sin
           esto, en esos dos modos no salía ni un solo cuadro. */
        let rom = sol[i].romano;
        if (!rom && r) {
          /* OJO CON `modeloRomano`: en un acorde PIVOTE viene como cadena compuesta —«I = V»,
             las dos lecturas—, y con eso el detector no reconocía ni un grado. Así se perdía
             la cadencia de `A4-10-05`, que salía «imperfecta» porque el «I = V» no casaba con
             «V» (Diego, 28/9/2026). Aquí hace falta UN grado, el de la tonalidad que rige, y
             quien lo da limpio es la pareja modelo de esa nota. */
          const suyo = (sol[i].cifra === (r.cifraReal || r.cifra)) ? r.gradoReal : null;
          rom = suyo || gradoModeloEn(i);
        }
        if (!rom) return null;
        let f = null;
        try { f = funcionSolucionEn(sol, i, null); } catch (e) { f = null; }
        return { romano: rom, cifra: sol[i].cifra, funcion: f, ton };
      }
      /* La cadena del alumno: su grado y su cifra reales —los que de verdad escribió,
         los pida el ejercicio o los deduzca de la cifra— y la función que de ahí sale. */
      if (!r || !r.gradoReal) return null;
      return { romano: r.gradoReal, cifra: r.cifraReal || r.cifra, funcion: funs[i], ton };
    });
    /* La soprano de CADA acorde: es lo que separa la cadencia perfecta de la imperfecta, y
       hace falta por frase, no solo al final del fragmento (decisión 157). Y los cortes, que
       son los que dicen dónde acaba cada frase: los mismos que usa el motor. */
    const voces = estado.realizacion || [];
    const sopranos = acordes.map((_, i) => {
      const ac = voces[i];
      return ac && ac.length ? ac[ac.length - 1] : null;
    });
    let cortes = [];
    try { cortes = Reglas.cortesDe(ej) || []; } catch (e) { cortes = []; }
    /* El BAJO de cada acorde: en la melodía de soprano lo deduce la respuesta y en los demás
       modos es la nota escrita. Hace falta para distinguir la prolongación de la cadencia,
       que es cosa de si el bajo borda o salta (decisión 159). */
    let bajos = [];
    try { bajos = estado.modoEj === 'soprano' ? (estado.bajos || []) : Reglas.notasDe(ej); } catch (e) { bajos = []; }
    const ultimo = acordes[acordes.length - 1];
    const opciones = {
      sopranos: sopranos,
      cortes: cortes,
      bajos: bajos,
      soprano: sopranos[sopranos.length - 1],
      ton: ultimo ? ultimo.ton : ej.tonalidad,
      menor: !!(ultimo && ultimo.ton && ultimo.ton.modo === 'menor')
    };
    try { estado.tecnicas = Tecnicas.detectar(acordes, opciones) || []; } catch (e) { estado.tecnicas = []; }
    /* EL CUADRO ROJO DEL PRIMER FALLO (Diego, 12/12/2026). El mismo que señala el acorde en
       el informe del final de la ficha, pero aquí sobre SU fragmento y en caliente: uno
       solo, el primero que falla, «y al corregir ese, que se muestre en el segundo, y así
       hasta acabarlos». No hace falta llevar la cuenta: al volver a comprobar, el primero
       que falla ya es el siguiente. */
    estado.fallo = primerFallo();
    if (estado.fallo >= 0) {
      estado.tecnicas = estado.tecnicas.concat([{ desde: estado.fallo, hasta: estado.fallo, nombre: 'aquí', clase: 'fallo' }]);
    }
  }

  /* El primer acorde que falla: primero los que están en rojo por la respuesta y, si todas
     son correctas, la primera nota con aviso de conducción de voces. */
  function primerFallo() {
    if (!estado.corregido) return -1;
    const res = estado.resultados || [];
    for (let i = 0; i < res.length; i++) if (res[i] && !res[i].ok) return i;
    const avisos = [...(estado.notasAviso || new Set())].sort((a, b) => a - b);
    return avisos.length ? avisos[0] : -1;
  }

  function prepararSolucion() {
    if (!estado.corregido || !estado.mostrarSolucion || !estado.resultados) { estado.filaSolucion = null; return; }
    const ej = estado.ejercicio, pares = paresSolucion();
    estado.filaSolucion = estado.respuestas.map((_, i) => {
      const r = estado.resultados[i];
      if (!r || r.ok) return null;                  // lo que está bien no necesita solución
      const funciones = [];
      if (estado.modoFun) {
        // En el pivote, las dos lecturas del mismo acorde, la vieja sobre la nueva: T/S.
        if (esDobleFun(i)) funciones.push(Teoria.textoFuncion(funcionSolucionEn(pares, i, Ejercicios.tonalidadAntes(ej, i))));
        funciones.push(Teoria.textoFuncion(funcionSolucionEn(pares, i, null)));
      }
      /* El porqué solo se ofrece cuando el acorde que se enseña ES el del modelo: es el que
         el motor razonó. Donde se conserva el del alumno —acertó con otra admisible— la
         regla no habla de ese acorde, y colgarle la explicación sería mentir. */
      const mod = modeloPar(i);
      let porque = '';
      if (pares[i].romano === mod.romano && pares[i].cifra === mod.cifra) {
        const prop = estado.propuesta && estado.propuesta[i];
        const parejas = Ejercicios.parejas(ej, i);
        const modeloId = parejas[0] ? parejas[0].id : r.modelo;
        if (prop && prop.explicacion && prop.modelo === modeloId) porque = alGrano(prop.explicacion);
      }
      return { funcion: funciones.filter(Boolean).join('/'),
               romano: pideGrado() ? pares[i].romano : null,
               cifra: pares[i].cifra,
               porque };
    });
  }

  // Cifras que se dibujan en el pentagrama de sol: las modelo en Análisis; en
  // Armonización, Audición y Melodía de soprano, las del alumno, solo en las notas completas (grado y cifra).
  function cifrasParaRealizar() {
    if (estado.modoEj === 'cifrar') return cifrasModelo();
    /* Con la solución a la vista, la realización que se dibuja es la BUENA (Diego,
       28/9/2026): ver la solución es ver el ejercicio bien resuelto, no la propia
       armonización fallida con la lista de errores al lado. Las casillas siguen diciendo,
       en verde y en rojo, lo que respondió cada uno. */
    if (estado.mostrarSolucion) return cifrasSolucion();
    return estado.respuestas.map((c, i) => (notaCompleta(i) ? c : null));
  }
  // ¿La nota está respondida del todo (también la función, si se pide)?
  const notaRespondida = i => notaCompleta(i) && (estado.modoFun !== 'pedir' || (!!estado.funciones[i] && (!esDobleFun(i) || !!estado.funciones2[i])));

  // El bajo se dobla a la octava grave al sonar, para que destaque y se oigan bien las inversiones.
  /* ---------- La ayuda con las estructuras armónicas (27/9/2026) ----------
     Cada lección tiene su cuadro de estructuras —las mismas que encabezan la hoja de
     ejercicios en papel—, y el alumno lo abre cuando lo necesita, no siempre. Va en otra
     ventana para poder dejarlo al lado mientras se trabaja. */
  /* Ya no hay tabla: con una sola numeración (8/10/2026) el número de la lección ES el
     número del tema, y sale del propio código. Antes aquí vivía una COPIA de la tabla de
     `banco.js`, que es exactamente la clase de cosa que se queda desfasada. */
  const temaDeCodigo = c => { const m = /-(\d{1,2})$/.exec(String(c || '')); return m ? parseInt(m[1], 10) : null; };

  /* ---------- La tonalidad con la que se abren las ventanas de ayuda (decisión 226) ----------
     Diego, 1/10/2026: los acordes de ejemplo del cuadro de cifrados han de salir «en la
     tonalidad de inicio del fragmento que está analizando o armonizando el estudiante —si
     la tonalidad le viene dada por el ejercicio— o en la tonalidad que haya señalado el
     estudiante —si la tonalidad se le pide—».

     De modo que hay tres casos, y el tercero importa tanto como los otros dos:
     · tonalidad dada (o sin fila): la del fragmento, `ej.tonalidad`;
     · tonalidad por pedir y el alumno ya ha marcado la de la primera nota: LA SUYA, aunque
       se haya equivocado — la ayuda tiene que servirle para comprobar su hipótesis, no para
       desmentirla por la espalda;
     · tonalidad por pedir y todavía no ha marcado nada: NINGUNA. La ventana sale entonces
       en Do mayor, como siempre, porque decir en qué tono empieza el fragmento es la primera
       parte del ejercicio y abrir la ayuda no puede ser la manera de saltárselo. */
  function tonalidadDeAyuda() {
    const ej = estado.ejercicio;
    if (!ej) return null;
    if (estado.modoTon === 'pedir' && !estado.mostrarSolucion) return estado.marcas[0] || null;
    return ej.tonalidad || null;
  }
  /* En la dirección, «C-M» o «A-m». Se codifica porque la tónica puede llevar sostenido,
     y una almohadilla sin codificar partiría la dirección en dos. */
  function paramTon(t) {
    return t && t.tonica
      ? 'ton=' + encodeURIComponent(t.tonica + '-' + (t.modo === 'menor' ? 'm' : 'M'))
      : '';
  }

  /* ---------- Y la marca de versión, también en la dirección (decisión 228) ----------
     Las páginas de ayuda piden sus `.js` con `?v=…`, de modo que el guion nuevo llega
     siempre; lo que NO llevaba marca era el HTML, y ese es el que el navegador se guarda.
     Resultado: se abría una ventana de ayuda GUARDADA DE ANTES, que pedía el guion viejo
     —el que no sabe de `?ton=`— y el cuadro salía en Do mayor por mucho que la dirección
     dijera otra cosa. Diego, 1/10/2026: «los cifrados y las estructuras de ejemplo no se
     muestran en la tonalidad del fragmento». Con la marca en la dirección, cada versión es
     una dirección distinta y no hay copia vieja que valga. */
  const marcaVersion = () => {
    const v = $('#version');
    const m = /\d{8}-\d{4}/.exec((v && v.textContent) || '');
    return m ? m[0] : '';
  };
  function paramsAyuda(extra) {
    const p = [paramTon(tonalidadDeAyuda()), marcaVersion() ? 'v=' + marcaVersion() : '']
      .concat(extra || []).filter(Boolean);
    return p.length ? '&' + p.join('&') : '';
  }

  function abrirEstructuras() {
    const t = $('#btn-estructuras').dataset.tema;
    if (!t) return;
    Puente.ayuda('estructuras');
    /* Sin `noopener`: la ventana de ayuda necesita poder devolver el foco a esta para su
       botón de «Volver a la práctica» (Diego, 27/9/2026). Es una página nuestra. */
    /* Ancha: la música de todos los cuadros va a una misma escala, y esa escala la fija el
       fragmento más largo (ocho compases en un solo sistema). Cuanto más ancha la ventana,
       más grande se ve la música en TODOS los temas. */
    const an = Math.min(1240, (window.screen && screen.availWidth) || 1240);
    const al = Math.min(900, (window.screen && screen.availHeight) || 900);
    /* Las estructuras se transportan solo si la ficha lo pide (decisión 226): aquí la
       opción es del profesor, no automática, porque un cuadro siempre en Do mayor / la
       menor también tiene su razón —es el mismo que hay impreso en el libro—. */
    const tr = estado.ejercicio && estado.ejercicio.estructurasTon === 'fragmento' ? ['tr=1'] : [];
    const v = window.open('estructuras.html?tema=' + t + paramsAyuda(tr),
                          'estructuras-armonicas',
                          'width=' + an + ',height=' + al);
    if (v) v.focus();
  }

  /* El cuadro de cifrados: la misma ventana de ayuda que las estructuras, con cada cifra
     y el acorde que manda escribir (Diego, 27/9/2026). */
  function abrirCifrados() {
    Puente.ayuda('cifrados');
    const an = Math.min(1240, (window.screen && screen.availWidth) || 1240);
    const al = Math.min(900, (window.screen && screen.availHeight) || 900);
    /* Aquí el transporte NO se elige: el cuadro sale siempre en la tonalidad del fragmento
       (decisión 226). Lo que enseña no es un cuadro de referencia, sino qué acorde manda
       escribir cada cifra AQUÍ, y en otra tonalidad que la suya no le sirve de nada. */
    const q = paramsAyuda();
    const v = window.open('cifrados.html' + (q ? '?' + q.slice(1) : ''),
                          'cuadro-cifrados', 'width=' + an + ',height=' + al);
    if (v) v.focus();
  }

  const conBajoDoblado = (bajo, voces) => [{ letra: bajo.letra, alt: bajo.alt, octava: bajo.octava - 1 }, bajo, ...voces];

  /* LO QUE DA EL EJERCICIO, EN COLOR; LO QUE SALE DE LO QUE ESCRIBE EL ALUMNO, EN NEGRO
     (decisión 169, Diego 29/9/2026: «destacar en morado las notas propuestas por el
     ejercicio —y los circulitos del mismo color—, de manera que se distinga fácilmente lo
     propuesto de lo escrito por el estudiante»).

       · Armonización de bajo: el bajo es dado; las voces superiores salen de su cifrado.
       · Armonización de soprano: la melodía es dada; el bajo y las voces de en medio salen
         de los acordes que él elige.
       · Análisis: se le dan el bajo Y la realización a cuatro voces — no escribe ninguna
         nota, solo las nombra—, así que va todo en color.
       · Audición: igual que el análisis, pero solo cuando se destapa al terminar. */
  function marcarVocesDadas() {
    const m = estado.modoEj;
    /* El color solo dice algo cuando en la MISMA partitura hay también algo del alumno. En
       análisis y en audición él no escribe ninguna nota —se le dan el bajo y la realización
       enteros y solo los nombra—, de modo que todo iría en color y el color dejaría de
       distinguir nada: allí la partitura va en negro, como cualquier partitura. */
    const mezcla = m === 'armonizar' || m === 'soprano';
    estado.bajoDado = mezcla && m !== 'soprano';          // en soprano el bajo se deduce de sus acordes
    estado.sopranoDada = mezcla && m === 'soprano';
    estado.realizacionDada = false;                       // las voces de en medio nunca las da el ejercicio
  }

  /* LAS CUATRO VOCES ESCRITAS POR EL PROFESOR (decisión 200, Diego 30/9/2026). Cuando el
     fragmento las trae, son ellas las que se dibujan —no las que deduce el motor—, porque
     son la armonización de verdad de la obra y su criterio es el experto.
     Solo donde lo que se dibuja es el MODELO: en Análisis, que da la realización hecha, y
     al destapar la solución en los demás tipos. Mientras el alumno cifra, lo que se dibuja
     sale de SUS respuestas y ahí no pintan nada. */
  function vocesEscritas() {
    const v = estado.ejercicio && estado.ejercicio.voces;
    if (!Array.isArray(v) || v.length !== estado.respuestas.length) return null;
    if (estado.modoEj !== 'cifrar' && !estado.mostrarSolucion) return null;
    try { return v.map(ac => (Array.isArray(ac) ? ac.map(n => Teoria.nota(n)) : null)); }
    catch (e) { return null; }
  }

  function calcularRealizacion() {
    marcarVocesDadas();
    estado.licenciasVoces = false;      // se enciende solo con las voces escritas (decisión 202)
    if (!realizacionVisible()) { estado.realizacion = null; estado.realizacionMal = null; estado.realizacionCambio = null; estado.paralelas = []; estado.avisosVoces = []; return; }
    const escritas = vocesEscritas();
    if (escritas) {
      estado.realizacion = escritas;
      estado.realizacionCambio = estado.mostrarSolucion ? diferenciasConLaSuya(escritas) : null;
      estado.realizacionMal = null;
      estado.paralelas = [];
      /* LAS LICENCIAS DEL COMPOSITOR (decisión 202, Diego 30/9/2026: «sí que es bueno
         señalar las voces armónicas que no cumplen las reglas en este fragmento de John
         Williams. No tanto como "errores" del compositor, sino como ejemplos narrativos de
         saltarse las reglas: una historia que se salta todo lo esperado»). Deroga el «ni
         auditoría» que puse en la 200.
         Se audita igual que cualquier realización —las reglas son las mismas—, pero lo que
         se dice y cómo se pinta es otra cosa: no van en rojo sino en verde oliva, y cada
         aviso empieza diciendo que ahí la música se aparta de la regla. El juicio lo pone
         el alumno; la aplicación solo señala dónde mirar. Las quintas y octavas del motor
         (`paralelas`) sí se quedan fuera: esas se dibujan como marca de error sobre la
         propia realización, y aquí la realización no es de quien responde. */
      estado.licenciasVoces = true;
      calcularAvisosVoces();
      /* QUÉ SE SEÑALA Y QUÉ NO (Diego, 30/9/2026: «lo único a señalar en verde son las
         séptimas que no resuelven»). Tiene razón, y el motivo es de fondo: estas reglas
         hablan de CUATRO VOCES INDEPENDIENTES, y una partitura de piano no las tiene. El
         mi♭ que «salta» una segunda aumentada al fa♯ es una nota interior de un bloque de
         acordes, no una línea que canta; el salto sin compensar y la quinta por movimiento
         directo entre voces de en medio, lo mismo. Lo que sí sobrevive al cambio de textura
         es el comportamiento ARMÓNICO: una séptima que no baja no baja toque quien toque.
         Se deja `septima` —la resolución— y se callan las demás familias. */
      estado.avisosVoces = (estado.avisosVoces || [])
        .filter(av => av.tipo === 'septima')
        .map(av => Object.assign({}, av, { texto: 'Aquí la música se aparta de la regla. ' + av.texto }));
      return;
    }
    const r = Realizacion.realizar(estado.ejercicio, cifrasParaRealizar(), opcionesRealizacion());
    estado.realizacion = r.acordes;
    estado.realizacionCambio = estado.mostrarSolucion ? diferenciasConLaSuya(r.acordes) : null;
    estado.paralelas = r.paralelas;
    /* Y no se marca en rojo lo que está bien: con la solución a la vista, la realización
       dibujada es la del modelo. */
    estado.realizacionMal = (estado.modoEj !== 'cifrar' && estado.corregido && !estado.mostrarSolucion && estado.resultados)
      ? estado.resultados.map(x => !x.okCifra) : null;
    calcularAvisosVoces();
  }

  /* Qué acordes de la solución hay que mirar: los que el alumno FALLÓ (Diego, 28/9/2026).
     Se probó a comparar nota a nota con su realización, pero entonces un acorde bien
     respondido salía marcado solo porque la disposición cambiaba —la conducción se decide
     para la frase entera—, y eso confunde más que ayuda. Se marca el acorde entero.
     El acorde depende del CIFRADO; en la melodía de soprano, también del grado, porque de
     él se deduce el bajo. */
  function diferenciasConLaSuya(buenos) {
    const modeloC = cifrasSolucion(), modeloR = romanosSolucion();
    return buenos.map((ac, i) => {
      if (!ac) return null;
      /* Lo que cambia en el pentagrama es el ACORDE, y el acorde lo fija el cifrado sobre
         el bajo dado; en la melodía de soprano, también el grado, porque de él se deduce el
         bajo. No vale mirar si la respuesta estaba «bien»: una cifra puede ser admisible
         —y salir en verde— y no ser la del modelo, y entonces el acorde dibujado no es el
         que escribió el alumno y hay que señalarlo igual (Diego, 28/9/2026). */
      const suyaC = notaCompleta(i) ? estado.respuestas[i] : null;
      const distinto = modeloC[i] !== suyaC
        || (estado.modoEj === 'soprano' && modeloR[i] !== (estado.romanos[i] || null));
      /* Con todo bien no hay nada que señalar: lo que se ve es su propia armonización. */
      return ac.map(() => distinto);
    });
  }

  /* Errores de conducción de voces de la realización que se está viendo (octavas y quintas
     seguidas o directas, notas tendenciales sin resolver, cruces). Las notas implicadas se
     dibujan en rojo y, al pulsarlas, se abre un globo con la explicación. Sirve sobre todo
     en la armonización de soprano: un acorde puede ser correcto en sí (II6) y no poder
     usarse ahí porque produce octavas con el bajo. */
  function calcularAvisosVoces() {
    estado.avisosVoces = [];
    if (!Array.isArray(estado.realizacion)) return;
    const bajos = estado.modoEj === 'soprano' ? estado.bajos : Reglas.notasDe(estado.ejercicio);
    try { estado.avisosVoces = Realizacion.auditar(estado.ejercicio, bajos, estado.realizacion); } catch (e) { estado.avisosVoces = []; }
    estado.avisosVoces = avisosDeMelodia().concat(estado.avisosVoces);
  }

  /* LA NOTA DE LA MELODÍA HA DE CABER EN EL ACORDE (Diego, 28/9/2026).
     En la armonización de soprano, el acorde que escribe el alumno puede no contener la
     nota que tiene encima: un 6/4 de tónica bajo una melodía que lleva la sensible, por
     ejemplo. La realización respeta siempre la melodía —el alumno ha de ver lo que ha
     escrito, sin arreglos—, así que el acorde sale con una nota de más y aparecen segundas
     que no son culpa de la conducción, sino del acorde elegido. Hasta ahora eso no se
     decía. Ahora la nota sale en rojo y, al pulsarla, explica qué pasa. */
  function avisosDeMelodia() {
    if (estado.modoEj !== 'soprano' || !Array.isArray(estado.bajos)) return [];
    const notas = melodia();
    const clase = n => ((Teoria.midi({ letra: n.letra, alt: n.alt, octava: 4 }) % 12) + 12) % 12;
    const out = [];
    estado.respuestas.forEach((id, i) => {
      if (!id || !notaCompleta(i) || !estado.bajos[i] || !notas[i]) return;
      let d;
      try { d = Realizacion.describir(id, estado.bajos[i], Ejercicios.tonalidadEn(estado.ejercicio, i)); } catch (e) { return; }
      const s = Teoria.nota(notas[i]);
      if (!d || !Array.isArray(d.tonos) || d.tonos.some(t => clase(t) === clase(s))) return;
      out.push({ i, tipo: 'melodia', notas: [{ i, voz: 3 }],
        texto: 'El acorde que has escrito no contiene la nota de la melodía (' + Teoria.nombreEs(s)
          + '): sobre ese bajo no cabe ahí. Elige otro acorde, u otra inversión.' });
    });
    return out;
  }

  /* ¿Los avisos de conducción de voces cuentan en este tipo de ejercicio? Cuentan donde la
     realización sale de lo que escribe el alumno y puede enseñársele para que la arregle:
     Armonización de bajo y Armonización de soprano. En Análisis la realización que se ve es
     la del modelo —no depende de su respuesta, así que no habría nada que corregir— y en
     Audición no puede enseñarse sin descubrirle el ejercicio; ahí los avisos se siguen
     viendo y explicando, pero no impiden terminar. */
  const ENLACES_CUENTAN = ['armonizar', 'soprano'];
  const enlacesCuentan = () => ENLACES_CUENTAN.includes(estado.modoEj);

  // Audita la conducción de voces de unas cifras, esté o no dibujada la realización
  function auditar(cifras, bajos) {
    try {
      const r = Realizacion.realizar(estado.ejercicio, cifras, opcionesRealizacion());
      return Realizacion.auditar(estado.ejercicio, bajos, r.acordes) || [];
    } catch (e) { return []; }
  }
  const firma = av => av.tipo + '@' + (av.notas || []).map(nv => nv.i).join(',');
  /* Avisos que ha causado el alumno: los de su armonización que NO tiene también la
     respuesta modelo. Si el choque ya está en el modelo no es cosa suya —puede que ese
     bajo no admita nada mejor—, así que no se le pide que lo arregle. */
  function avisosDeLaRespuesta() {
    if (!enlacesCuentan()) return [];
    const esSop = estado.modoEj === 'soprano';
    const notas = Reglas.notasDe(estado.ejercicio);
    const suyos = auditar(cifrasParaRealizar(), esSop ? estado.bajos : notas);
    if (!suyos.length) return [];
    const ids = cifrasModelo();
    const cifras = esSop ? ids.map(id => (id ? Ejercicios.par(id).cifra : null)) : ids;
    const bajos = esSop
      ? Ejercicios.bajosDe(estado.ejercicio, ids.map(id => (id ? Ejercicios.par(id).romano : null)), cifras)
      : notas;
    const delModelo = new Set(auditar(cifras, bajos).map(firma));
    return suyos.filter(av => !delModelo.has(firma(av)));
  }
  const notasDeAvisos = avisos => {
    const s = new Set();
    (avisos || []).forEach(av => (av.notas || []).forEach(nv => s.add(nv.i)));
    return s;
  };

  // «Escuchar propuesta» suena siempre: en Armonización propone solo el bajo.
  const propuestaAudible = () => true;

  function pintarBarraRealizacion() {
    // Controles de la realización visible: solo cuando puede verse ahora
    const puedeVerse = puedeVerseRealizacion();
    $('#control-realizacion').hidden = !puedeVerse;
    $('#sonar').checked = estado.sonar;
    $('#btn-propuesta').hidden = !propuestaAudible();
    $('#btn-parar').hidden = !Sonido.enCurso();
    document.querySelectorAll('#posicion-control .segmentos button').forEach(b => b.classList.toggle('activo', Number(b.dataset.pos) === estado.rotacion));
    $('#posicion-control').hidden = !estado.verRealizacion || estado.modoEj === 'soprano';   // en soprano la disposición la marca la melodía
    // Grados del bajo: solo donde hay bajo a la vista (en Audición no se ve)
    const puedeGrados = estado.gradosPermitidos && estado.modoEj !== 'audicion';
    $('#control-grados').hidden = !puedeGrados;
    $('#ver-grados').checked = estado.verGrados;
    estado.gradosBajo = puedeGrados && estado.verGrados;    // lo que lee la partitura
    /* Los circulitos cuentan el grado desde la tonalidad que el ALUMNO tiene por buena: la
       dada, la que él ha marcado o —si no hay fila de tonalidades— la inicial. Si contaran
       desde las verdaderas, la numeración se reiniciaría en el pivote y descubriría la
       modulación que precisamente se le está preguntando (decisión 56). */
    estado.tonalidadesNota = (estado.mostrarSolucion || estado.modoTon === 'dadas')
      ? null                                                  // la partitura usa las verdaderas
      : hayFilaTonalidad()
        ? lecturaCon(estado.marcas).map(l => l.ton)
        : estado.respuestas.map(() => estado.ejercicio.tonalidad);
    $('#realizacion-barra').classList.toggle('audicion', estado.modoEj === 'audicion');
  }

  function pintar() {
    prepararBajos();
    calcularRealizacion();
    pintarBarraRealizacion();
    prepararModulacion();
    prepararFunciones();
    prepararSolucion();
    prepararTecnicas();
    estado.ocultarBajo = !bajoVisible();
    Partitura.dibujar($('#partitura'), estado.ejercicio, estado, seleccionar);
    pintarGloboEjercicio();              // el globo del primer fallo cuelga del cuadro rojo
    pintarPaletaTonalidades();
    // Tras corregir, el número de intento solo tiene sentido si el ejercicio sigue abierto (hay errores que corregir)
    const enCurso = estado.intento > 0 && !estado.mostrarSolucion;
    /* En una ficha, el progreso dice también por dónde va y que el envío espera al
       final: el alumno tiene que saber desde el principio que enviar exige terminar,
       no descubrirlo cuando ya no le queda tiempo. */
    /* El renglón de progreso se queda con lo que NO se ve solo (Diego, 28/9/2026): el
       recuento de notas es redundante —basta mirar las casillas— y el «Ejercicio k de n»
       ya lo dice la banda. Y el aviso del envío subió al enunciado (Diego, 28/9/2026), que
       es donde se dice lo que la ficha exige: aquí abajo, después de la partitura, llegaba
       tarde. Solo sobrevive el número de intento. */
    const partes = [];
    if (enCurso) partes.push('Intento ' + (estado.intento + 1));
    const texto = partes.join(' · ');
    $('#progreso').textContent = texto;
    $('#progreso').hidden = !texto;
    $('#btn-corregir').disabled = estado.corregido;
    /* El botón dice lo que el alumno ha hecho, no una abreviatura: en los modos en que
       escribe las voces es su ARMONIZACIÓN; en los que solo pone cifras y grados, su
       CIFRADO (Diego, 28/9/2026). */
    $('#btn-mio').textContent = '▶ Escuchar mi '
      + (estado.modoEj === 'armonizar' || estado.modoEj === 'soprano' ? 'armonización' : 'cifrado');
    document.querySelectorAll('.paleta .tecla').forEach(b => { b.disabled = estado.corregido; });
    /* Cuál es la paleta que toca ahora. En pantalla grande solo se destaca; en el móvil
       es además la ÚNICA que se dibuja (decisión 111), así que acertar aquí importa:
       `funcion2` estaba fuera de la lista —llegó con la decisión 95— y en la segunda
       función del pivote se destacaba la de cifrados. */
    document.querySelectorAll('.paleta-caja').forEach(p => p.classList.remove('destacada'));
    if (!estado.corregido) {
      const c = estado.campo;
      const caja = c === 'tonalidad' && tonalidadEditable() ? '#paleta-tonalidades-caja'
        : (c === 'funcion' || c === 'funcion2') && estado.modoFun === 'pedir' ? '#paleta-funciones-caja'
        : (c === 'romano' || c === 'romano2') && pideGrado() ? '#paleta-romanos-caja' : '#paleta-caja';
      $(caja).classList.add('destacada');
    }
    // Con la paleta ya elegida: el hueco que hay que dejarle abajo y la casilla activa a la vista
    ajustarCompacto();
    enfocarActiva();
  }

  /* ---------- Pantalla estrecha (móvil) ----------
     Con menos de 720 px de ancho, las paletas se fijan abajo como un teclado y la
     página deja hueco para ellas; la casilla activa se mantiene a la vista. */
  const compacto = () => document.body.classList.contains('compacto');

  function ajustarCompacto() {
    // Estrecho O bajo: el móvil en horizontal es ancho (844) pero bajísimo (390).
    // Los dos umbrales son los mismos que los de la @media de estilo.css: si se cambia
    // uno hay que cambiar el otro, o el CSS y el JS dejarán de estar de acuerdo.
    const estrecho = window.innerWidth < 720 || window.innerHeight < 560;
    document.body.classList.toggle('compacto', estrecho);
    // Antes de medir: en el móvil, «Sonar al elegir» y el cuadro de cifrados se van
    // arriba, y el teclado flotante mide menos (decisión 196)
    colocarMandos();
    const panel = $('#paletas');
    document.body.style.paddingBottom = estrecho ? (panel.offsetHeight + 12) + 'px' : '';
  }

  // Desplaza lo justo para que la casilla activa se vea (sobre el panel fijo y dentro de la partitura)
  function enfocarActiva() {
    if (!compacto() || estado.corregido) return;
    const g = document.querySelector('#partitura .casilla.activa') || document.querySelector('#partitura .casilla.activa-nota');
    if (!g) return;
    const r = g.getBoundingClientRect();
    const caja = $('#partitura');
    const cr = caja.getBoundingClientRect();
    if (r.left < cr.left + 8) caja.scrollLeft -= (cr.left + 8 - r.left);
    else if (r.right > cr.right - 8) caja.scrollLeft += (r.right - (cr.right - 8));
    const limite = window.innerHeight - $('#paletas').offsetHeight - 12;
    if (r.bottom > limite) window.scrollBy({ top: r.bottom - limite + 8, behavior: 'smooth' });
    else if (r.top < 8) window.scrollBy({ top: r.top - 8, behavior: 'smooth' });
  }

  /* ---------- Interacción ---------- */

  // Casillas de respuesta de la nota j en el ORDEN en que se rellenan: primero el grado
  // de la fundamental (los dos, en un pivote) y después el cifrado (así lo pidió Diego).
  // La fila «Tonalidad» no entra: es opcional.
  // Si se pide la función tonal, va la primera (es el plan del que sale el acorde).
  const conFuncion = () => estado.modoFun === 'pedir';
  /* La casilla de función se parte en el pivote, igual que la del grado: la tonalidad ha
     de estar a la vista para que las dos lecturas signifiquen algo (decisión 95). */
  const esDobleFun = i => hayFilaTonalidad() && marcaPivote(i) && !!estado.modoFun;       // la nota 0 incluida (188 y 194)
  /* EL ORDEN EN QUE SE RELLENA UNA NOTA (Diego, 28/9/2026): función → fundamental →
     cifrado, y a la nota siguiente.

     DOS CAMBIOS DE LA DECISIÓN 197 (Diego, 29/9/2026: «resulta confuso al llegar al punto
     del acorde pivote… hemos de clarificar los movimientos automáticos del cursor»):

     · En la NOTA 0, cuando las tonalidades se piden, lo primero es la casilla del tono de
       PARTIDA: en qué tono empieza el fragmento (decisión 194). Antes no entraba en el
       recorrido —ni se dejaba pulsar—, y la corrección la exigía igualmente: «Tonalidad de
       partida: sin marcar» en un ejercicio que no había manera de contestar. En las demás
       notas la fila «Tonalidad» sigue fuera del recorrido: el cambio de tono se marca
       cuando se oye, pulsando la casilla, no acorde por acorde.

     · En el acorde PIVOTE, las DOS LECTURAS van seguidas y el cifrado cierra la nota:
       función y fundamental en el tono de partida, función y fundamental en el nuevo, y
       después el cifrado, que es uno solo porque el acorde es el mismo. Antes el cifrado se
       colaba entre las dos lecturas y partía en dos el mismo razonamiento. */
  const camposDe = j => {
    const orden = [];
    if (j === 0 && tonalidadEditable()) orden.push('tonalidad');
    if (conFuncion()) orden.push('funcion');
    if (pideGrado()) orden.push('romano');
    if (conFuncion() && esDobleFun(j)) orden.push('funcion2');
    if (pideGrado() && esDoble(j)) orden.push('romano2');
    orden.push('cifra');
    return orden;
  };
  /* Las mismas casillas en su orden VISUAL, de arriba abajo, para las flechas ↑ ↓:
     cifra · fundamental · función, y en el pivote cada una con su segunda lectura
     debajo (decisión 106). */
  const camposVisuales = j => {
    const out = ['cifra'];
    if (pideGrado()) { out.push('romano'); if (esDoble(j)) out.push('romano2'); }
    if (conFuncion()) { out.push('funcion'); if (esDobleFun(j)) out.push('funcion2'); }
    return out;
  };
  /* La primera casilla de una nota es, sencillamente, la primera de su orden: así el tono
     de partida de la nota 0 no hay que repetirlo aquí (decisión 197). */
  const campoInicial = j => camposDe(typeof j === 'number' ? j : estado.activa)[0];
  const valorDe = (j, campo) => (campo === 'cifra' ? estado.respuestas[j] : campo === 'romano2' ? estado.romanos2[j] : campo === 'funcion2' ? estado.funciones2[j] : campo === 'funcion' ? estado.funciones[j] : campo === 'tonalidad' ? estado.marcas[j] : estado.romanos[j]);

  /* ---- Reabrir el ejercicio sin pulsar nada (Diego, 27/9/2026) ----
     Después de corregir, el verde y el rojo son INFORMACIÓN, no una puerta cerrada: en
     cuanto el alumno toca una casilla o una tecla de la paleta, el ejercicio se reabre solo.
     Antes había que pulsar «Corregir los errores» primero, y además el reintento se sentía
     como si solo se pudiera tocar lo rojo; pero para arreglar un rojo hay veces que hay que
     mover un verde —con la fundamental acertada y el cifrado mal, por ejemplo— y entonces
     no había salida. Ahora se toca cualquier casilla, del color que sea.
     Solo se queda cerrado cuando ya está la solución a la vista: ahí no hay nada que hacer. */
  function reabrir() {
    if (!estado.corregido) return true;
    if (estado.mostrarSolucion) return false;
    corregirErrores();
    return true;
  }

  function seleccionar(i, campo) {
    if (!reabrir()) return;
    campo = campo || campoInicial(i);
    /* La casilla de tonalidad de la NOTA 0 también se pulsa (decisión 197): ahí se dice en
       qué tono empieza el fragmento, y hasta ahora el clic no hacía nada. */
    if (campo === 'tonalidad') { if (!tonalidadEditable()) return; }
    else if ((campo === 'funcion' || campo === 'funcion2') && !conFuncion()) return;
    else if (!camposDe(i).includes(campo)) campo = campoInicial(i);
    // (Antes, si la casilla estaba acertada se saltaba a otra; ahora se entra en todas.)
    estado.activa = i;
    estado.campo = campo;
    pintar();
  }

  const acertada = (j, campo) => !!(estado.acertadas[j] && estado.acertadas[j][campo]);

  /* Se avanza SIEMPRE a la casilla siguiente del orden, esté o no rellena (Diego,
     28/9/2026): antes se saltaban las que ya tenían respuesta, y el recorrido daba brincos
     imprevisibles en cuanto se corregía algo. En la última casilla de la última nota se
     queda donde está. */
  function avanzar() {
    const n = estado.respuestas.length, i = estado.activa;
    const campos = camposDe(i);
    const k = campos.indexOf(estado.campo);
    if (k >= 0 && k + 1 < campos.length) { estado.campo = campos[k + 1]; return; }
    if (i + 1 < n) { estado.activa = i + 1; estado.campo = camposDe(i + 1)[0]; return; }
  }

  function responderCifra(id) {
    if (!reabrir()) return;
    estado.campo = 'cifra';
    const i = estado.activa;
    estado.respuestas[i] = id;
    if (estado.tocadas) estado.tocadas[i].cifra = true;
    avanzar();
    pintar();
    if (estado.sonar && notaCompleta(i)) sonarNota(i, id);
  }

  // Suena el acorde de la nota i con la cifra dada (aunque la realización no se vea):
  // en armonización, lo que el alumno ha escrito; el bajo va doblado a la octava grave.
  function sonarNota(i, id) {
    const ej = estado.ejercicio;
    const notas = Reglas.notasDe(ej);
    try {
      if (estado.modoEj === 'soprano') {
        const bajo = estado.bajos[i];
        if (!bajo || !id) { Sonido.acorde([notas[i]], 1.1); return; }
        Sonido.acorde(conBajoDoblado(bajo, Realizacion.acordeConSoprano(id, bajo, Ejercicios.tonalidadEn(ej, i), notas[i])), 1.1);
        return;
      }
      const voces = id ? Realizacion.posicion(Realizacion.trio(id, notas[i], Ejercicios.tonalidadEn(ej, i)), estado.rotacion) : [];
      Sonido.acorde(conBajoDoblado(notas[i], voces), 1.1);
    } catch (e) { /* sin audio */ }
  }

  /* ---------- Escuchar ----------
     Tres cosas pueden sonar, siempre con el bajo doblado a la octava grave:
       · «Escuchar tono»: la cadencia I–IV–V7–I de la tonalidad inicial, para situar el oído;
       · «Escuchar propuesta»: lo que propone el ejercicio. En Análisis, la armonización
         que se ve; en Audición, la armonización que se ha de reconocer (no se ve); en
         Armonización, solo el bajo (no hay armonización propuesta que oír).
       · «Mi cifrado»: la realización de lo que el alumno ha cifrado hasta el momento
         (las notas sin grado y cifra suenan solo con el bajo).
     El ▶ que hay ENCIMA de cada acorde hace sonar ese acorde de la propuesta (en
     Armonización, esa nota del bajo): reproduce el acorde, no el cifrado introducido. */

  const SEG_POR_NEGRA = 0.6;
  const opcionesRealizacion = () => {
    const op = { modo: estado.rigida ? 'rigida' : 'auto', rotacion: estado.rotacion };
    if (estado.modoEj === 'soprano') { op.bajos = estado.bajos; op.sopranos = melodia(); }
    return op;
  };
  const eventos = () => Teoria.eventos(estado.ejercicio.compases);   // notas y silencios, en orden

  // La propuesta: armonización modelo (Análisis y Audición), solo el bajo (Armonización) o solo la melodía (Soprano).
  function acordesPropuesta() {
    if (estado.modoEj === 'armonizar' || estado.modoEj === 'soprano') return estado.respuestas.map(() => []);
    return Realizacion.realizar(estado.ejercicio, cifrasModelo(), opcionesRealizacion()).acordes;
  }
  function acordesMios() { return Realizacion.realizar(estado.ejercicio, estado.respuestas.map((c, i) => (notaCompleta(i) ? c : null)), opcionesRealizacion()).acordes; }
  // Qué suena en cada nota: el bajo (doblado a la octava grave) con las voces, o, en la melodía de
  // soprano, la nota de la melodía sola cuando aún no tiene bajo (en la propuesta, siempre).
  function notasQueSuenan(i, voces, conBajos) {
    const dadas = Reglas.notasDe(estado.ejercicio);
    if (estado.modoEj !== 'soprano') return conBajoDoblado(dadas[i], voces || []);
    const bajo = conBajos ? estado.bajos[i] : null;
    return bajo && voces && voces.length ? conBajoDoblado(bajo, voces) : [dadas[i]];
  }

  // Resalta el botón ▶ de la nota que suena (sin redibujar la partitura)
  function marcarSonando(i) {
    estado.sonando = i;
    document.querySelectorAll('#partitura .boton-sonar').forEach(b => b.classList.toggle('sonando', Number(b.dataset.indice) === i));
  }

  // Si medio segundo después de pedir sonido el navegador no ha arrancado el audio, se avisa
  // (bloqueo del navegador, pestaña silenciada, iPad en modo silencio…).
  function vigilarAudio() {
    clearTimeout(vigilarAudio.t);
    vigilarAudio.t = setTimeout(() => {
      const st = Sonido.estado();
      if (st === 'running') return;
      const causa = st === 'sin web audio' ? 'este navegador no tiene Web Audio'
        : st === 'interrupted' ? 'otra aplicación está usando el audio'
        : 'el navegador mantiene el audio bloqueado (estado: ' + st + '). Vuelve a pulsar el botón; si sigue sin sonar, comprueba el volumen, que la pestaña no esté silenciada y, en un iPad, el interruptor de silencio';
      aviso('No suena: ' + causa + '.', 7000);
    }, 500);
  }

  function reproducir(acordes, conBajos = true) {
    const items = eventos().map(e => (e.k < 0
      ? { notas: [], segundos: SEG_POR_NEGRA * e.dur, alEmpezar: () => marcarSonando(null) }    // silencio
      : { notas: notasQueSuenan(e.k, acordes[e.k], conBajos), segundos: SEG_POR_NEGRA * e.dur, alEmpezar: () => marcarSonando(e.k) }));
    try {
      Sonido.secuencia(items, () => { marcarSonando(null); $('#btn-parar').hidden = true; });
      $('#btn-parar').hidden = false;
      vigilarAudio();
    } catch (e) { aviso('No se ha podido reproducir el sonido en este navegador: ' + e.message); }
  }

  function escucharPropuesta() { if (propuestaAudible()) escuchado('propuesta'), reproducir(acordesPropuesta(), estado.modoEj !== 'soprano'); }
  function escucharMio() {
    if (!estado.respuestas.some((_, i) => notaCompleta(i))) { aviso('Todavía no hay ninguna nota con sonido fundamental y cifrado interválico.'); return; }
    escuchado('propio');
    reproducir(acordesMios());
  }

  function escucharCadencia() {
    const ej = estado.ejercicio;
    escuchado('tono');
    const notas = Reglas.notasDe(ej);
    try {
      const cad = Realizacion.cadencia(ej.tonalidad, estado.modoEj === 'soprano' ? 'C3' : notas[0]);
      const items = cad.map(a => ({ notas: conBajoDoblado(a.bajo, a.voces), segundos: SEG_POR_NEGRA * a.duracion }));
      Sonido.secuencia(items, () => { marcarSonando(null); $('#btn-parar').hidden = true; });
      $('#btn-parar').hidden = false;
      vigilarAudio();
    } catch (e) { aviso('No se ha podido reproducir el sonido en este navegador: ' + e.message); }
  }

  // Botón ▶ sobre la nota i: suena ese acorde de la propuesta (en Armonización, la nota del bajo)
  function sonarAcorde(i) {
    escuchado('acorde');
    const notas = Reglas.notasDe(estado.ejercicio);
    const ac = acordesPropuesta()[i];
    try {
      Sonido.acorde(notasQueSuenan(i, ac, estado.modoEj !== 'soprano'), 1.4);
      marcarSonando(i);
      vigilarAudio();
      setTimeout(() => { if (estado.sonando === i && !Sonido.enCurso()) marcarSonando(null); }, 1400);
    } catch (e) { aviso('No se ha podido reproducir el sonido: ' + e.message); }
  }

  function parar() {
    Sonido.parar(); Voz.parar();
    if (typeof Escucha !== 'undefined') Escucha.parar();      // y la grabación de música real (9/10/2026)
    marcarSonando(null); $('#btn-parar').hidden = true;
  }

  function responderRomano(r) {
    if (!pideGrado() || !reabrir()) return;
    const i = estado.activa;
    // El grado va a la mitad activa de la casilla (en un pivote hay dos: anterior y nueva)
    const campo = estado.campo === 'romano2' && esDoble(i) ? 'romano2' : 'romano';
    estado.campo = campo;
    if (campo === 'romano2') estado.romanos2[i] = r; else estado.romanos[i] = r;
    if (estado.tocadas) estado.tocadas[i][campo] = true;
    avanzar();
    pintar();
    if (estado.sonar && notaCompleta(i)) sonarNota(i, estado.respuestas[i]);
  }

  function borrar() {
    if (!reabrir()) return;
    const i = estado.activa;
    if (estado.campo === 'tonalidad') {
      if (!tonalidadEditable() || !estado.marcas[i]) return;
      delete estado.marcas[i];
      estado.romanos2[i] = null;
      pintar();
      return;
    }
    if (estado.campo === 'romano2') estado.romanos2[i] = null;
    else if (estado.campo === 'romano') estado.romanos[i] = null;
    else if (estado.campo === 'funcion2') estado.funciones2[i] = null;
    else if (estado.campo === 'funcion') estado.funciones[i] = null;
    else estado.respuestas[i] = null;
    pintar();
  }

  /* ---------- Corrección ----------
     Cifra: correcta si está entre las admisibles. Grado: correcto si coincide con el de
     la cifra dada (o, si la cifra no es admisible, con el de alguna admisible), leído en
     la tonalidad que rige en la nota. Con modulación, la lectura depende de las marcas:
     si las del alumno son correctas (una por modulación, en el pivote o hasta la primera
     nota ajena a la tonalidad anterior, con la tonalidad acertada), los grados se leen
     según sus marcas; si no, según las del ejercicio, aceptando en el pivote cualquiera
     de las dos lecturas. */

  function corregirMarcas() {
    const ej = estado.ejercicio;
    const mods = Ejercicios.modulaciones(ej);
    /* Si no modula, no hay nada que marcar… salvo que el alumno haya marcado algo: con las
       tonalidades por pedir, decidir que NO cambia de tono es parte del ejercicio. */
    /* EL TONO DE PARTIDA TAMBIÉN SE MARCA (decisión 194), cuando las tonalidades se piden:
       la casilla 0 pregunta en qué tono empieza el fragmento. Si ahí hay además una
       modulación, la que rige es la nueva y de eso se encarga el bucle de las modulaciones;
       si no, se comprueba aquí y la casilla 0 deja de contar como sobrante. */
    const pidePartida = estado.modoTon === 'pedir' && !mods.some(m => m.nota === 0);
    const marcas = estado.marcas;
    if (!mods.length && !pidePartida) {
      const sobra = Object.keys(marcas).map(Number);
      if (!sobra.length) return null;
      return { ok: false, info: [], correctas: [], faltan: [], sobrantes: sobra, partida: null };
    }
    const indices = Object.keys(marcas).map(Number).sort((a, b) => a - b);
    const usadas = new Set(), correctas = [], faltan = [], info = [];
    let ok = true;
    let partida = null;
    if (pidePartida) {
      usadas.add(0);
      const debe = Ejercicios.tonalidadEn(ej, 0);
      const bien = !!(marcas[0] && Teoria.mismaTonalidad(marcas[0], debe));
      partida = { debe, suya: marcas[0] || null, bien };
      if (bien) correctas.push(0);
      else { ok = false; if (!marcas[0]) faltan.push(0); }
    }
    mods.forEach(m => {
      const ajena = Ejercicios.primeraAjena(ej, m);
      const rango = [m.nota, ajena === null ? m.nota : ajena];
      const idx = indices.find(k => k >= rango[0] && k <= rango[1] && !usadas.has(k));
      const bien = idx !== undefined && Teoria.mismaTonalidad(marcas[idx], m.tonalidad);
      if (idx !== undefined) usadas.add(idx);
      if (bien) correctas.push(idx); else { ok = false; if (idx === undefined) faltan.push(m.nota); }
      info.push({ m, rango, idx, bien, tonAlumno: idx !== undefined ? marcas[idx] : null });
    });
    const sobrantes = indices.filter(k => !usadas.has(k));
    if (sobrantes.length) ok = false;
    return { ok, info, correctas, faltan, sobrantes, partida };
  }

  /* POR QUÉ NO VALE LA CIFRA (decisión 119). «Falla la cifra» no enseña nada: el alumno
     necesita saber cuál de las tres cosas ha pasado. O el acorde no se puede construir
     sobre esa nota del bajo; o se puede, pero no es de su lección; o es de su lección y la
     que no anda es la SUCESIÓN —y entonces se le dice con las palabras de la regla—.
     Cuando no se sabe, no se inventa: se deja el mensaje de siempre. */
  function porQueCifra(ej, i, ton, cifra) {
    const notas = Teoria.notasDeCompases(ej.compases);
    const et = c => (Teoria.CIFRADOS[c] ? Teoria.CIFRADOS[c].etiqueta : c);
    let rom = null;
    try { rom = Teoria.romano(cifra, notas[i], ton); } catch (e) { rom = null; }
    if (!rom) return 'el cifrado interválico ' + et(cifra) + ' sobre esta nota no da ningún acorde de ' + Teoria.nombreCorto(ton);
    const acorde = rom + ' ' + et(cifra);
    const lista = ej.acordes;
    if (lista && lista.length && !lista.includes(rom + '|' + cifra)) return 'el ' + acorde + ' no entra en este tema';
    const ultima = i === notas.length - 1;
    if (ultima && (cifra !== '53' || (rom !== 'I' && rom !== 'V')))
      return 'el fragmento acaba en cadencia o en semicadencia: el último acorde ha de ser la tónica o la dominante, en estado fundamental';
    // La sintaxis: con el acorde de antes y con el de después
    const par = { romano: rom, cifra };
    const suyo = k => {
      const res = estado.resultados[k];
      if (res && res.okCifra && res.romanoReal) return { romano: res.romanoReal, cifra: res.cifra };
      return modeloEn(ej, k);
    };
    try {
      if (i > 0) {
        const ant = suyo(i - 1);
        const previas = ej.respuestas.slice(0, i).map((x, k) => { const a = suyo(k); return a ? a.cifra : null; });
        if (ant && Reglas.sincopaBajo(ej, i, ant.cifra, cifra, previas)) return 'el ' + acorde + ' ya sonaba en el acorde anterior y aquí cae en parte fuerte: en el tiempo fuerte la armonía ha de cambiar';
        const e = ant ? Reglas.enlaceAlumno(ej, i, ant, par, previas) : { ok: true };
        if (!e.ok) return e.motivo;
      }
      if (!ultima) {
        const sig = modeloEn(ej, i + 1);
        const previas = ej.respuestas.slice(0, i).map((x, k) => { const a = suyo(k); return a ? a.cifra : null; }).concat(cifra);
        const e = sig ? Reglas.enlaceAlumno(ej, i + 1, par, sig, previas) : { ok: true };
        if (!e.ok) return 'con el acorde que viene después, ' + e.motivo;
      }
    } catch (e) { /* si algo no se puede leer, no se dice nada */ }
    return null;
  }
  // El acorde modelo de la nota k, como pareja {romano, cifra}
  function modeloEn(ej, k) {
    const id = (ej.respuestas[k] || [])[0];
    if (!id) return null;
    if (String(id).indexOf('|') >= 0) return Ejercicios.par(id);
    try {
      const rom = Teoria.romano(id, Teoria.notasDeCompases(ej.compases)[k], Ejercicios.tonalidadEn(ej, k));
      return rom ? { romano: rom, cifra: id } : null;
    } catch (e) { return null; }
  }

  /* ---------- El esquema de lo que ha escrito el alumno (decisión 122) ----------
     Dos líneas que resumen SU armonización, no la del modelo: la cadena de funciones
     —T – S – D – T, que es como se ve de un vistazo si la sintaxis anda— y el nombre de
     la cadencia con la que cierra. Enseñar aquí el esquema del modelo sería cantarle la
     solución; el suyo, en cambio, es un espejo. */
  const ET = c => (Teoria.CIFRADOS[c] ? Teoria.CIFRADOS[c].etiqueta : c);
  function nombreAcorde(rom, cif) {
    if (!rom) return '';
    if (cif === '53') return rom;
    if (rom === 'V' && cif === '7+') return 'V7';
    return rom + ' ' + ET(cif);
  }
  /* Un acorde de dos funciones —el VI es tónica o subdominante (decisión 88)— se lee por
     el contexto, y quien sabe leerlo es `Teoria.funcionDe`: el MISMO juez que marca la
     función bajo cada nota del fragmento y el que usa el motor, de modo que el esquema y
     lo que está escrito en la partitura no pueden discrepar (decisión 125).

     Antes esto se resolvía aquí con una regla propia y más corta —subdominante solo si lo
     siguiente era dominante—, y tenía dos fallos: el VI que va a OTRA subdominante
     (I – VI – II – V) salía como tónica, cuando el criterio de Diego es que subdominante
     es toda sonoridad que prepara la dominante, aunque entre medias haya otra; y el
     esquema podía contradecir a las etiquetas de la propia partitura. */
  function cadenaDeFunciones(res) {
    const cif = r => (r ? (r.cifraReal || r.cifra) : null);
    return res.map((r, i) => {
      if (!r.gradoReal) return null;
      const sig = res[i + 1], ant = res[i - 1];
      const rSig = sig && sig.gradoReal ? sig.gradoReal : null;
      const rAnt = ant && ant.gradoReal ? { romano: ant.gradoReal, cifra: cif(ant) } : null;
      try { return Teoria.funcionDe(r.gradoReal, rSig, cif(r), rSig ? cif(sig) : null, rAnt); }
      catch (e) { return (r.funcionReal || [])[0] || null; }
    });
  }
  /* ---------- LA EXPLICACIÓN HABLADA (decisión 121, rehecha el 12/12/2026) ----------
     Aquí vivía un comentario que la aplicación armaba nota a nota —«Dos de tres acordes
     correctos. Tu armonización hace tónica, dominante, tónica. Nota 2, sol: el acorde que
     has puesto no vale aquí»—, con sus ayudantes `textoDeLosErrores`, `esquemaDelAlumno` y
     `nombreDeLaCadencia`. Diego lo retiró entero: «muy poco útil y muy máquina y poco
     humano […] lo único que dice sobre la nota 2 no añade nada al cuadrado rojo. Es un
     resto de una etapa previa».

     Lo que se lee ahora es EL GLOBO, que es lo mismo que se está mirando: qué falla ahí,
     qué grado del bajo es y —con la solución a la vista— qué acordes suele llevar y cómo
     se llama eso. Arranca a los dos segundos de aparecer y se silencia con la casilla. */
  function leerGloboEjercicio() {
    clearTimeout(estado.relojVoz);
    if (!Voz.hay() || !estado.leerErrores) return;
    estado.relojVoz = setTimeout(() => {
      const cont = $('#partitura');
      const dicho = cont && cont.vozTexto;
      if (dicho && estado.corregido) Voz.decir(dicho);
    }, 2000);
  }

  function corregir() {
    const ej = estado.ejercicio;
    // Sin fila de tonalidades no hay nada que corregir ahí: el alumno no marcó nada
    estado.resultadoMod = hayFilaTonalidad() ? corregirMarcas() : null;
    const marcasOk = !estado.resultadoMod || estado.resultadoMod.ok;
    const lectura = lecturaCon(marcasOk ? estado.marcas : marcasModelo());
    estado.resultados = ej.respuestas.map((_, i) => {
      const l = lectura[i];
      const parejas = Ejercicios.parejasEn(ej, i, l.ton);
      const adm = parejas.map(p => p.cifra);
      const cifra = estado.respuestas[i], rom = estado.romanos[i], rom2 = estado.romanos2[i];
      const okCifra = cifra !== null && adm.includes(cifra);
      /* El grado se juzga contra las parejas que quedan tras la cifra, cuando la cifra es
         correcta: así «V» solo vale si la cifra elegida da de verdad un V. Esto es lo que
         hace que la fundamental se pueda pedir también en las dos fichas de ARMONIZAR,
         donde el acorde lo elige el alumno: se corrige contra la cifra que él ha puesto,
         no contra un modelo (decisión 113). */
      const cand = pares => (okCifra ? pares.filter(p => p.cifra === cifra) : pares);
      const gr = p => Ejercicios.gradoDe(ej, p);
      const acierta = (pares, r) => r !== null && cand(pares).some(p => gr(p) === r);
      let okRomano = true, okRomano2 = true, modeloRomano = gr(parejas[0]);
      if (pideGrado()) {
        const doble = esDoble(i);
        if (l.antes && !hayFilaTonalidad()) {
          /* Modulación sin anunciar: el pivote tiene una sola casilla, porque el alumno no
             sabe que hay un cambio de tono. Vale leerlo en cualquiera de las dos
             tonalidades: en la anterior, que es donde él se cree, o en la nueva. */
          const antes = Ejercicios.parejasEn(ej, i, l.antes);
          okRomano = acierta(parejas, rom) || acierta(antes, rom);
          okRomano2 = true;
          modeloRomano = gr(antes[0]) + ' = ' + gr(parejas[0]);
        } else if (marcasOk && l.antes) {
          // Nota marcada (pivote): grado en la tonalidad anterior y en la nueva
          const antes = Ejercicios.parejasEn(ej, i, l.antes);
          okRomano = acierta(antes, rom);
          okRomano2 = acierta(parejas, rom2);
          modeloRomano = gr(antes[0]) + ' = ' + gr(parejas[0]);
        } else if (!marcasOk && Ejercicios.esPivote(ej, i)) {
          // Marcas equivocadas: en el pivote vale cualquiera de las dos lecturas
          const antes = Ejercicios.parejasEn(ej, i, Ejercicios.tonalidadAntes(ej, i));
          okRomano = acierta(parejas, rom) || acierta(antes, rom);
          okRomano2 = !doble || acierta(parejas, rom2) || acierta(antes, rom2);
          modeloRomano = gr(antes[0]) + ' = ' + gr(parejas[0]);
        } else {
          okRomano = acierta(parejas, rom);
          okRomano2 = !doble || acierta(parejas, rom2);   // marca sobrante: la segunda mitad se juzga en la tonalidad que rige
        }
      }
      // Función tonal (si se pide): vale la del acorde modelo, la de cualquier admisible o la del acorde dado si es correcto
      let okFuncion = true, okFuncion2 = true;
      const fun = estado.funciones[i], fun2 = estado.funciones2[i];
      const dobleFun = esDobleFun(i);
      const tonAntes = dobleFun ? Ejercicios.tonalidadAntes(ej, i) : null;
      /* En el pivote se juzga cada casilla en SU tonalidad: arriba la de partida, abajo la
         de llegada. El mismo acorde puede ser T en una y S en la otra, y las dos valen. */
      if (estado.modoFun === 'pedir') {
        const vale = (f, adm) => !!f && (adm.includes(f) || (okRomano && okCifra && Teoria.funcionesDeAcorde(rom, cifra).includes(f)));
        okFuncion = vale(fun, dobleFun ? Ejercicios.funcionesAdmisiblesEn(ej, i, tonAntes) : Ejercicios.funcionesAdmisibles(ej, i));
        okFuncion2 = !dobleFun || vale(fun2, Ejercicios.funcionesAdmisibles(ej, i));
      }
      const modeloFuncion = dobleFun
        ? Ejercicios.funcionModeloEn(ej, i, tonAntes) + ' = ' + Ejercicios.funcionModelo(ej, i)
        : Ejercicios.funcionModelo(ej, i);
      /* El grado del acorde que el alumno ha escrito DE VERDAD. En la armonización de bajo
         la cifra y la nota ya determinan el acorde, así que sale aunque no se le pida el
         grado; hace falta para juzgar la sintaxis del enlace. */
      const propio = okCifra ? cand(parejas)[0] : null;
      /* EL ACORDE PIVOTE SE JUZGA EN LA TONALIDAD NUEVA. En la melodía, la casilla de arriba
         del pivote es el grado en la tonalidad que TERMINA; las reglas de enlace lo leen en la
         que rige ya en esa nota, y ese grado allí es OTRO acorde: el I de la menor es el VI de
         Do, no su I. Se pasa al grado de la tonalidad nueva: el de la casilla de abajo, o, si
         la casilla es una sola, el del mismo acorde leído en la nueva. */
      const enLaQueRige = (() => {
        const de = (pares, r) => (r ? cand(pares).find(x => gr(x) === r) || null : null);
        if (esDoble(i)) return de(parejas, rom2);
        const directo = de(parejas, rom);
        if (directo || !Ejercicios.esPivote(ej, i)) return directo;
        const comun = de(Ejercicios.parejasEn(ej, i, Ejercicios.tonalidadAntes(ej, i)), rom);
        return comun ? parejas.find(x => x.id === comun.id) || null : null;
      })();
      const partido = esDoble(i) || Ejercicios.esPivote(ej, i);
      /* El acorde que el alumno ha escrito de verdad, para el esquema (decisión 122). En la
         melodía manda el grado que él ha puesto —la misma cifra puede ser de dos acordes—;
         en el bajo, el que sale de su cifra sobre esa nota. */
      const suyo = estado.modoEj === 'soprano'
        ? (okCifra && okRomano && rom ? enLaQueRige : null)
        : propio;
      return { ok: okCifra && okRomano && okRomano2 && okFuncion && okFuncion2, okCifra, okRomano, okRomano2, okFuncion, okFuncion2, okEnlace: true, enlace: '', modelo: parejas[0].cifra, modeloRomano, modeloFuncion, cifra, romano: rom, romano2: rom2, romanoReal: propio ? propio.romano : null,
        romanoRige: partido ? (enLaQueRige ? enLaQueRige.romano : null) : rom,
        gradoReal: suyo ? suyo.romano : null, cifraReal: suyo ? suyo.cifra : null,
        funcionReal: suyo ? Teoria.funcionesDeAcorde(suyo.romano, suyo.cifra) : null,
        funcion: fun, funcion2: fun2 };
    });
    /* LA SINTAXIS DEL ENLACE (decisión 119). Dos acordes pueden ser los dos correctos
       sobre sus notas y no poder ir seguidos: la subdominante no vuelve a la tónica, la
       sensible del bajo sube, la séptima baja, el 6/4 cadencial resuelve en V, no se
       vuelve de la dominante a la subdominante. `enlaceAlumno` lo dice con esas palabras,
       y es lo que el alumno necesita oír: no «tocaba el V», sino por qué lo suyo no anda.
       Antes solo se miraba en la armonización de melodía; ahora también en la de bajo, que
       es donde el alumno construye la armonía y donde «(falla la cifra)» no explicaba
       nada. La síncopa armónica va aparte porque `sincopaBajo` la ve también cuando el
       bajo se mueve dentro del mismo acorde. */
    if (enlacesCuentan()) estado.resultados.forEach((r, i) => {
      if (i === 0 || !r.okCifra) return;
      const ant = estado.resultados[i - 1];
      if (!ant.okCifra) return;
      const esSop = estado.modoEj === 'soprano';
      /* En la melodía manda el grado que ha escrito el alumno —la misma cifra puede ser de
         dos acordes distintos—; en el bajo, el que sale de su cifra sobre esa nota, que es
         uno solo y no depende de que se le pida el grado. */
      const grado = res => (esSop ? res.romanoRige : res.romanoReal);
      /* LA SÍNCOPA, TAMBIÉN EN LA MELODÍA DE SOPRANO (Diego, 28/9/2026, decisión 160).
         Estaba excluida con un `!esSop` porque la regla no servía allí: tomaba la melodía
         por bajo, y un error mudo hacía que contestara «aquí no hay síncopa» a todo
         (decisión 158). Arreglada aquella, se le pide lo mismo que en los demás modos. Lo
         que cambia es lo que hay que darle: allí basta la cifra sobre el bajo escrito; aquí
         hace falta el acorde entero —«grado|cifra»— para que pueda deducir el bajo. Si el
         alumno aún no ha puesto el grado, no hay acorde que juzgar y se deja pasar. */
      const idDe = res => (esSop ? (grado(res) ? grado(res) + '|' + res.cifra : null) : res.cifra);
      const idAnt = idDe(ant), idAct = idDe(r);
      /* Para saber desde cuándo suena el acorde: lo que ha escrito el alumno en las notas
         anteriores y, donde se ha equivocado, la solución; un fallo suyo no arrastra otro. */
      const previas = estado.resultados.slice(0, i).map((x, k) => (x.okCifra && idDe(x)) || (ej.respuestas[k] || [])[0] || null);
      if (idAnt && idAct && Reglas.sincopaBajo(ej, i, idAnt, idAct, previas)) {
        r.okEnlace = false; r.ok = false;
        r.enlace = 'síncopa armónica: el acorde entra en parte débil y se prolonga sobre la fuerte; en el tiempo fuerte la armonía ha de cambiar';
        return;
      }
      if (!grado(ant) || !grado(r)) return;
      if (esSop && (!ant.okRomano || !r.okRomano)) return;
      const e = Reglas.enlaceAlumno(ej, i, { romano: grado(ant), cifra: ant.cifra }, { romano: grado(r), cifra: r.cifra }, previas);
      if (!e.ok) { r.okEnlace = false; r.enlace = e.motivo; r.ok = false; }
    });
    // Y, cuando la cifra no vale, por qué no vale (decisión 119)
    if (estado.modoEj !== 'soprano') estado.resultados.forEach((r, i) => {
      if (r.okCifra || r.cifra === null) return;
      r.porQue = porQueCifra(ej, i, lectura[i].ton, r.cifra);
    });
    estado.intento += 1;
    const aciertos = estado.resultados.filter(r => r.ok).length;
    if (estado.intento === 1) estado.primerIntento = aciertos;
    Registro.anotarCorreccion(ej, estado);
    Puente.foto(aciertos, estado.resultados.length, fotoDelComprobar());
    estado.corregido = true;
    /* Conducción de voces: los avisos no restan aciertos, pero hay que limpiarlos. Mientras
       queden, el ejercicio no se cierra y sus notas siguen editables; y la realización se
       queda a la vista para que el alumno vea lo que ha de arreglar. */
    estado.avisosRespuesta = avisosDeLaRespuesta();
    estado.notasAviso = notasDeAvisos(estado.avisosRespuesta);
    if (estado.notasAviso.size) estado.verEnlaces = true;
    const todoBien = aciertos === estado.resultados.length && marcasOk && !estado.notasAviso.size;
    // Sin reintentos, o todo correcto: se enseña la solución y se cierra el ejercicio
    estado.mostrarSolucion = todoBien || !estado.reintentos;
    pintar();
    pintarResultado();
    leerGloboEjercicio();              // la casilla manda: si está apagada, no dice nada
    anotarFicha();
    if (!estado.ficha && estado.mostrarSolucion) Puente.terminar(Registro.resumen());
  }

  /* Anota en verde lo que ya estaba bien y deja TODO editable (decisión 126). Antes las
     casillas acertadas quedaban fijas, y eso dejaba callejones sin salida: con la
     fundamental acertada y el cifrado mal, no había manera de escribir un cifrado que
     pertenece a otra fundamental. El verde es información, no una puerta cerrada. */
  function corregirErrores() {
    if (!estado.corregido || estado.mostrarSolucion) return;
    estado.avisosRespuesta = [];
    const conAviso = estado.notasAviso || new Set();
    estado.resultados.forEach((r, i) => {
      // Con un enlace incorrecto —de sucesión o de conducción de voces— el acorde sigue
      // editable aunque sus dos casillas estén entre las admisibles
      const enlaceOk = r.okEnlace && !conAviso.has(i);
      if (r.okCifra && enlaceOk) estado.acertadas[i].cifra = true;
      if (!pideGrado() || (r.okRomano && enlaceOk)) estado.acertadas[i].romano = true;
      if (!pideGrado() || !esDoble(i) || r.okRomano2) estado.acertadas[i].romano2 = true;
      if (estado.modoFun !== 'pedir' || r.okFuncion) estado.acertadas[i].funcion = true;
      if (estado.modoFun !== 'pedir' || !esDobleFun(i) || r.okFuncion2) estado.acertadas[i].funcion2 = true;
    });
    /* El TONO DE PARTIDA, acertado o no (decisión 197): ahora que la casilla 0 entra en el
       recorrido, si no se diera por buena el cursor volvería a ella una y otra vez en cada
       reintento, aunque estuviera bien puesta. */
    estado.acertadas[0].tonalidad = !estado.resultadoMod || !estado.resultadoMod.partida
      || estado.resultadoMod.partida.bien;
    /* La tonalidad acertada tampoco se bloquea (decisión 126): mover el pivote puede ser
       justo la salida cuando los acordes de alrededor no cuadran. */
    if (estado.resultadoMod && !estado.resultadoMod.ok) {
      // Marcas equivocadas: se quitan las sobrantes y se dejan las demás para corregirlas
      estado.resultadoMod.sobrantes.forEach(k => { delete estado.marcas[k]; estado.romanos2[k] = null; });
      // El tono de partida mal marcado también se borra (194)
      if (estado.marcas[0] && !estado.resultadoMod.correctas.includes(0)
        && !estado.resultadoMod.info.some(x => x.idx === 0)) { delete estado.marcas[0]; estado.romanos2[0] = null; }
      estado.resultadoMod.info.forEach(x => { if (x.idx !== undefined && !x.bien) { delete estado.marcas[x.idx]; estado.romanos2[x.idx] = null; } });
    }
    estado.tocadas = estado.acertadas.map(() => ({ cifra: false, romano: false, romano2: false, funcion: false, tonalidad: false }));
    estado.corregido = false;
    estado.resultados = null;
    // Primera casilla editable
    estado.activa = 0; estado.campo = campoInicial(0);
    busqueda: for (let j = 0; j < estado.respuestas.length; j++)
      for (const c of camposDe(j)) if (!acertada(j, c)) { estado.activa = j; estado.campo = c; break busqueda; }
    $('#resultado').hidden = true;
    pintar();
    aviso('En verde, lo que ya estaba bien. Puedes cambiar cualquier casilla —también las verdes— y volver a pulsar «Comprobar».');
  }

  function verSolucion() {
    if (!estado.corregido) return;
    estado.mostrarSolucion = true;
    // Al cerrar el ejercicio ya no queda nada «por arreglar»: los avisos solo se muestran
    estado.avisosRespuesta = [];
    estado.notasAviso = null;
    pintar();
    pintarResultado();
    leerGloboEjercicio();              // ahora el globo dice la regla entera: merece oírse
  }

  /* =====================================================================================
     EL GLOBO DEL EJERCICIO (Diego, 12/12/2026)

     «Quizá sea más útil mostrar el feedback al terminar cada fragmento que al final del
     todo. […] Lo mejor de aquel feedback con lo mejor de este: ir al grano del error y su
     explicación sin palabras no pertinentes; llevar la atención a las notas del bajo en
     circulitos y relacionarlo con los acordes sobre ellas.»

     Son dos momentos distintos, y es lo que separa esta pantalla del informe final:
       · AL COMPROBAR el alumno todavía puede arreglarlo, así que el globo señala qué clase
         de error es y hacia dónde mirar en el bajo, pero NO da el acorde: sería resolverle
         el ejercicio.
       · AL VER LA SOLUCIÓN ya no hay nada que proteger, y entonces sale la explicación
         entera —la regla por grados del bajo y el nombre de la técnica—, igual que en el
         informe pero sobre su propio fragmento y en su propio tono.
     ===================================================================================== */
  function gradoDelBajoEn(i) {
    try {
      const ej = estado.ejercicio;
      const bajos = estado.modoEj === 'soprano' ? (estado.bajos || []) : Reglas.notasDe(ej);
      const n = bajos[i];
      if (!n) return '';
      let ton = ej.tonalidad;
      try { ton = Ejercicios.tonalidadEn(ej, i); } catch (e) { /* la inicial */ }
      return Teoria.textoGrado(Teoria.nota(n), ton) || '';
    } catch (e) { return ''; }
  }

  function queFallaEn(i) {
    const r = (estado.resultados || [])[i];
    if (!r) return 'Aquí hay algo que revisar.';
    const malos = [];
    if (!r.okCifra) malos.push('el cifrado');
    if (!r.okRomano || !r.okRomano2) malos.push('la fundamental');
    if (!r.okFuncion) malos.push('la función');
    if (!r.okEnlace) malos.push('el enlace');
    if (!malos.length) return 'Aquí el enlace de las voces no sale bien.';
    return 'Aquí falla ' + (malos.length > 1 ? malos.slice(0, 2).join(' y ') : malos[0]) + '.';
  }

  /* La técnica que ENCIERRA el acorde fallado, la más corta de las que lo contienen: es la
     que explica qué pinta ahí ese acorde. */
  function tecnicaEn(i) {
    const t = (estado.tecnicas || []).filter(x => x && x.clase !== 'fallo' && x.desde <= i && i <= x.hasta);
    if (!t.length) return null;
    return t.slice().sort((a, b) => (a.hasta - a.desde) - (b.hasta - b.desde))[0];
  }

  /* «En el bajo, ① – ② – ③ suele llevar I – V⁺⁶ – I⁶», con los acordes de la solución y los
     grados del bajo de su propio fragmento. */
  function reglaDelEjercicio(desde, hasta) {
    try {
      const pares = paresSolucion();
      const donde = estado.modoEj === 'soprano' ? 'la melod\u00eda' : 'el bajo';
      const gr = [], ac = [], acVoz = [];
      for (let i = desde; i <= hasta; i++) {
        const g = gradoDadoEn(i);
        if (!g) return null;
        gr.push(g);
        const p = pares[i] || {};
        const rom = p.romano || gradoModeloEn(i) || '';
        if (!rom) return null;
        const et = (Teoria.CIFRADOS[p.cifra] || {}).etiqueta || '';
        const txt = et && et !== '—' ? rom + ' ' + et : rom;
        ac.push(cifraHtml(txt));
        acVoz.push(txt);
      }
      const lista = gr.map(hablado);
      const grados = lista.length > 1
        ? lista.slice(0, -1).join(', ') + ' y ' + lista[lista.length - 1] : lista[0];
      return {
        html: 'En ' + donde + ', <b>' + gr.map(enCirculo).join(' – ') + '</b> suele llevar '
          + ac.join(' <span class="une">–</span> ') + '.',
        voz: 'En ' + donde + ', los grados ' + grados + ' suelen llevar ' + acVoz.join(', ') + '.'
      };
    } catch (e) { return null; }
  }

  /* El grado de la VOZ DADA en la nota i: el bajo, o la melodía en la armonización de
     soprano —donde el bajo lo deduce la respuesta del alumno, y hablarle de «ese bajo»
     sería hablarle de algo que él mismo ha puesto mal—. */
  function gradoDadoEn(i) {
    if (estado.modoEj !== 'soprano') return gradoDelBajoEn(i);
    try {
      const ej = estado.ejercicio, n = Reglas.notasDe(ej)[i];
      if (!n) return '';
      let ton = ej.tonalidad;
      try { ton = Ejercicios.tonalidadEn(ej, i); } catch (e) { /* la inicial */ }
      return Teoria.textoGrado(Teoria.nota(n), ton) || '';
    } catch (e) { return ''; }
  }

  function globoEjercicio() {
    const k = estado.fallo;
    if (!estado.corregido || !(k >= 0)) return null;
    const ver = [queFallaEn(k)], dir = [queFallaEn(k)];
    const g = gradoDadoEn(k);
    if (!estado.mostrarSolucion) {
      /* CADA MODO, SU PISTA (Diego, 13/12/2026: «no puede ser igual en las tres
         modalidades»). Lo que sigue es lo mínimo para no hacer daño mientras se piensa
         bien cada una:
           · En AUDICIÓN no se nombra ningún grado: el bajo no se ve hasta el final, y
             decir «es el grado 2» era chivar una nota en un ejercicio que es de oído.
           · En la SOPRANO la voz dada es la melodía, y de ella es el grado que se dice. */
      if (!bajoVisible()) {
        ver.push('Vuelve a escuchar ese acorde antes de cambiarlo.');
        dir.push('Vuelve a escuchar ese acorde antes de cambiarlo.');
      } else if (estado.modoEj === 'soprano') {
        if (g) {
          ver.push('Esa nota de la melodía es el grado <b>' + enCirculo(g) + '</b>: mira qué acordes la contienen.');
          dir.push('Esa nota de la melodía es el grado ' + hablado(g) + '. Mira qué acordes la contienen.');
        }
      } else if (g) {
        ver.push('Esa nota del bajo es el grado <b>' + enCirculo(g) + '</b>: mira qué acorde le toca.');
        dir.push('Esa nota del bajo es el grado ' + hablado(g) + '. Mira qué acorde le toca.');
      }
    } else {
      const t = tecnicaEn(k);
      const n = (estado.resultados || []).length;
      const desde = t ? t.desde : Math.max(0, k - 1);
      const hasta = t ? t.hasta : Math.min(n - 1, k + 1);
      const r = reglaDelEjercicio(desde, hasta);
      if (r) { ver.push(r.html); dir.push(r.voz); }
      const nombre = seLlama(t);
      if (nombre) { ver.push(nombre); dir.push(nombre); }
    }
    return {
      html: ver.map(x => '<span class="renglon">' + x + '</span>').join(''),
      voz: paraDecir(dir.join(' '))
    };
  }

  function pintarGloboEjercicio() {
    const cont = $('#partitura');
    if (!cont) return;
    const viejo = cont.querySelector('.globo-fallo');
    if (viejo) viejo.remove();
    cont.vozTexto = null;
    const g = globoEjercicio();
    if (!g) return;
    globoDelFallo(cont, g.html, g.voz);
    cont.vozTexto = g.voz;             // lo que leerá la voz, si está encendida
  }

  function pintarResultado() {
    const ej = estado.ejercicio;
    const res = estado.resultados;
    const n = res.length;
    const aciertos = res.filter(r => r.ok).length;
    const caja = $('#resultado');
    /* FUERA EL RECUENTO (Diego, 12/12/2026: «esa estadística es poco humana»). Aquí abría
       «5 de 8 acordes correctos (62 %)», que es lo mismo que ya quitamos del informe final:
       la cifra delante tapa lo que viene detrás, y lo que viene detrás es lo único que
       sirve para arreglarlo. */
    let html = '';
    const enlacesMal = res.filter(r => !r.okEnlace).length;
    const porArreglar = (estado.avisosRespuesta || []).length;          // los que ha causado el alumno
    const vocesMal = Math.max((estado.avisosVoces || []).length, porArreglar);   // los que se dibujan en rojo
    const notasArreglar = [...(estado.notasAviso || new Set())].sort((a, b) => a - b).map(k => k + 1);
    const hayQueArreglar = notasArreglar.length > 0;
    /* El recuento por casillas —funciones, grados y cifrados— se quitó (Diego, 28/9/2026):
       cada casilla ya lleva su contorno y su ✓ o ✗ en la partitura, así que contarlas otra
       vez aquí es decir dos veces lo mismo. Queda lo que NO se ve de un vistazo: los
       enlaces, los avisos de conducción de voces y cómo fue el primer intento. */
    const trozos = [];
    if (enlacesMal) trozos.push('Enlaces incorrectos: ' + enlacesMal);
    if (vocesMal) trozos.push('Conducción de voces: ' + vocesMal + (vocesMal > 1 ? ' avisos' : ' aviso')
      + (porArreglar ? ' (' + porArreglar + ' por arreglar)' : '') + ' (notas en rojo)');
    // «Al primer intento: 3 de 8» se fue con el recuento de arriba: es la misma estadística
    if (trozos.length) html += '<p class="desglose">' + trozos.join(' · ') + '</p>';
    /* LA CASILLA DE LA VOZ, SOLA (Diego, 12/12/2026). Aquí estaba «▶ Escuchar el
       comentario» con su casilla de lectura automática; el comentario se retiró —ver
       `leerGloboEjercicio`— y lo que se lee ahora es el globo, que ya trae su propio
       «🔊 Repetir». De aquella pareja queda solo el interruptor, que es la misma casilla
       que hay en el informe del final de la ficha y el mismo ajuste guardado. */
    if (Voz.hay() && estado.fallo >= 0)
      html += '<label class="control leer-globo" title="La explicación del globo se escucha sola al comprobar">'
        + '<input id="leer-errores" type="checkbox"' + (estado.leerErrores ? ' checked' : '')
        + '><span>Leer la explicación en voz alta</span></label>';
    // Modulación
    const rm = estado.resultadoMod;
    if (rm) {
      const partes = [];
      /* El tono de partida, cuando se pide (decisión 194): va delante de las modulaciones,
         porque es la primera pregunta del ejercicio. */
      if (rm.partida) {
        const nom = Teoria.nombreTonalidad(rm.partida.debe);
        partes.push(rm.partida.bien
          ? 'Tonalidad de partida: <span class="cif bien">bien marcada</span> (' + Teoria.nombreCorto(rm.partida.debe) + ').'
          : !rm.partida.suya
            ? 'Tonalidad de partida: <span class="cif mal">sin marcar</span>' + (estado.mostrarSolucion ? '; el fragmento empieza en ' + nom : '') + '.'
            : 'Tonalidad de partida: has marcado <span class="cif mal">' + Teoria.nombreCorto(rm.partida.suya) + '</span>'
              + (estado.mostrarSolucion ? '; empieza en ' + nom : ' (no es esa)') + '.');
      }
      rm.info.forEach(x => {
        const nombre = Teoria.nombreTonalidad(x.m.tonalidad);
        if (estado.modoTon === 'dadas') { partes.push('Modulación a ' + nombre + ' desde la nota ' + (x.m.nota + 1) + '.'); return; }
        const donde = x.rango[0] === x.rango[1] ? 'en la nota ' + (x.rango[0] + 1) : 'entre la nota ' + (x.rango[0] + 1) + ' (acorde pivote) y la ' + (x.rango[1] + 1) + ' (primera nota ajena a la tonalidad anterior)';
        if (x.bien) { partes.push('Modulación a ' + nombre + ': <span class="cif bien">bien marcada</span> (nota ' + (x.idx + 1) + ').'); return; }
        if (x.idx === undefined) { partes.push('Modulación a ' + nombre + ': <span class="cif mal">sin marcar</span>' + (estado.mostrarSolucion ? '; empieza ' + donde : '') + '.'); return; }
        partes.push('Modulación: has marcado <span class="cif mal">' + Teoria.nombreCorto(x.tonAlumno) + ' en la nota ' + (x.idx + 1) + '</span>' + (estado.mostrarSolucion ? '; es a ' + nombre + ', ' + donde : ' (la tonalidad no es esa)') + '.');
      });
      if (rm.sobrantes.length && !rm.info.length) partes.push('<b>Este fragmento no cambia de tono</b>: la' + (rm.sobrantes.length > 1 ? 's marcas sobran' : ' marca sobra') + ' (nota' + (rm.sobrantes.length > 1 ? 's' : '') + ' ' + rm.sobrantes.map(k => k + 1).join(', ') + ').');
      else if (rm.sobrantes.length) partes.push('Marca' + (rm.sobrantes.length > 1 ? 's' : '') + ' de tonalidad que sobra' + (rm.sobrantes.length > 1 ? 'n' : '') + ': nota' + (rm.sobrantes.length > 1 ? 's' : '') + ' ' + rm.sobrantes.map(k => k + 1).join(', ') + '.');
      html += '<p class="desglose modulacion">' + partes.join(' ') + '</p>';
    }
    const respuestasBien = aciertos === n && (!rm || rm.ok);
    const todoBien = respuestasBien && !hayQueArreglar;
    if (todoBien) {
      html += '<p class="enhorabuena">Todas las respuestas son correctas' + (estado.intento > 1 ? ' (en ' + estado.intento + ' intentos)' : '') + '.</p>';
      /* La síncopa admitida se explica al acertar: es una advertencia, no una prohibición
         (Diego, 28/12/2026). El texto lo firma él y viaja con el fragmento. */
      if (ej.sincopaAdmitida && ej.sincopaAdmitida.texto) html += '<p class="mira-partitura">' + ej.sincopaAdmitida.texto + '</p>';
    } else if (!estado.mostrarSolucion) {
      /* Un aviso de conducción de voces se corrige como cualquier otro error: el alumno
         prueba otra de las cifras admisibles en las notas señaladas. */
      const listaNotas = notasArreglar.length > 1
        ? 'las notas ' + notasArreglar.slice(0, -1).join(', ') + ' y ' + notasArreglar[notasArreglar.length - 1]
        : 'la nota ' + notasArreglar[0];
      const queArreglar = (porArreglar > 1 ? 'hay ' + porArreglar + ' errores de conducción de voces' : 'hay un error de conducción de voces') + ' en ' + listaNotas;
      /* ALIGERADA (Diego, 12/12/2026). Decía «Las casillas en rojo tienen algún error. Toca
         cualquier casilla —también las verdes— para cambiarla, y vuelve a pulsar
         Comprobar», y con el globo delante eso ya solo era instrucción de manejo. Queda lo
         justo, y lo que el globo NO cubre: los avisos de conducción de voces, que no están
         en una casilla sino entre dos acordes. */
      const rojo = '<span class="ref-mal">rojo</span>';
      html += '<p>' + (respuestasBien
        ? 'Tus respuestas están bien, pero ' + queArreglar + '. Pulsa esas notas en ' + rojo + ' y prueba otro cifrado.'
        : 'Cambia lo que quieras —también las casillas verdes— y vuelve a comprobar.'
          + (hayQueArreglar ? ' Además, ' + queArreglar + ': púlsalas en ' + rojo + '.' : ''))
        + '</p>'
        + '<div class="botonera botonera-resultado">'
        + '<button type="button" id="btn-solucion">Ver la solución</button></div>';
    } else {
      /* AL VER LA SOLUCIÓN, UNA FRASE Y NO UNA LISTA (decisión 153, Diego 28/9/2026).
         Aquí iba la lista numerada de errores —«Nota 3 (la): has puesto…; la respuesta
         modelo es…»— y era decir por segunda vez lo que la partitura ya dice mejor: las
         casillas llevan su ✓ y su ✗ y, desde la decisión 152, bajo cada nota fallada está en
         naranja lo que pone la solución. La lista además tiraba la mirada hacia abajo, que
         es justo donde NO está la corrección. Ahora una frase manda mirar el pentagrama y
         explica qué significa cada color; el detalle nota a nota, que es lo único que la
         lista tenía de suyo, sigue en «Escuchar el comentario». */
      /* UNA LÍNEA, NO UN PÁRRAFO (Diego, 12/12/2026: «conviven, pero aligera muchísimo “Mira
         el pentagrama: ahí está…”. Una línea breve»). Lo que explicaba este párrafo —dónde
         está el fallo y por qué va ahí ese acorde— lo dice ahora el globo, colgado del
         acorde. Aquí queda solo la leyenda de los colores, que el globo no puede dar. */
      const fallos = res.filter(r => !r.ok).length;
      const naranja = '<span class="ref-cambio">naranja</span>';
      const partes = [fallos
        ? 'En ' + naranja + ', la solución.'
        : 'Tus respuestas están bien; la solución arregla el enlace de las voces.'];
      partes.push('En <span class="ref-bien">verde</span> lo que acertaste y en <span class="ref-mal">rojo</span> lo que no.');
      /* El porqué no se cuenta aquí: se ofrece (decisión 154). Y solo si de verdad hay
         alguno que enseñar —el motor no razona todos los acordes—, que prometer una ayuda
         que no aparece es peor que no ofrecerla. */
      if ((estado.filaSolucion || []).some(s => s && s.porque))
        partes.push('Toca un cifrado ' + naranja + ' y te dice por qué va ahí.');
      html += '<p class="mira-partitura">' + partes.join(' ') + '</p>';
    }
    // En una ficha, el paso al ejercicio siguiente (o al resumen) va siempre a la vista
    if (estado.ficha) {
      const f = estado.ficha;
      const ultimo = f.k + 1 >= f.lista.length;
      html += '<div class="botonera botonera-resultado botonera-ficha">'
        + '<button type="button" id="btn-ficha-sig" class="' + (todoBien || estado.mostrarSolucion ? 'primario' : 'secundario') + '">'
        + (ultimo ? 'Terminar la ficha y ver el resumen' : 'Ejercicio siguiente (' + (f.k + 2) + ' de ' + f.lista.length + ')') + '</button></div>';
    }
    /* Ejercicio suelto terminado: aquí acaba la práctica, así que va el informe. En una
       ficha el informe espera al resumen final, que abarca los N ejercicios. */
    const cerrado = todoBien || estado.mostrarSolucion;
    if (!estado.ficha && cerrado) html += bloqueInforme();
    caja.classList.remove('resumen');   // esto es el resultado de un ejercicio, no el resumen
    caja.innerHTML = html;
    caja.hidden = false;
    if (!estado.ficha && cerrado) conectarInforme();
    const be = $('#btn-errores'), bs = $('#btn-solucion');
    if (be) be.addEventListener('click', corregirErrores);
    /* «Ver la solución» se apunta aquí, por la PULSACIÓN: `mostrarSolucion` se pone también
       sola, al acertarlo todo o si la ficha no admite reintentos. */
    if (bs) bs.addEventListener('click', () => {
      Puente.solucion();
      verSolucion();
      if (!estado.ficha) Puente.terminar(Registro.resumen());
    });
    /* La casilla vive dentro del informe, así que nace y muere con él: su escucha se
       conecta aquí cada vez, no una sola vez al arrancar. */
    const cv = $('#leer-errores');
    if (cv) cv.addEventListener('change', ev => {
      estado.leerErrores = ev.target.checked;
      try { localStorage.setItem('armonizar.voz', estado.leerErrores ? '1' : '0'); } catch (e) { /* nada */ }
      Puente.control('leer_en_voz', estado.leerErrores);
      clearTimeout(estado.relojVoz);
      if (!estado.leerErrores) { Voz.parar(); return; }
      // Al encenderla con el globo delante, lo lee ya, sin esperar a la próxima corrección
      const cont = $('#partitura');
      if (cont && cont.vozTexto && estado.corregido) Voz.decir(cont.vozTexto);
    });
    const bf = $('#btn-ficha-sig');
    if (bf) bf.addEventListener('click', siguienteDeFicha);
    caja.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }

  /* =================================================================
     Fichas: varios ejercicios encadenados, sacados al azar del banco
     ================================================================= */

  // Apunta el resultado del ejercicio en curso (se actualiza en cada intento)
  function anotarFicha() {
    const f = estado.ficha;
    if (!f || !estado.resultados) return;
    const res = estado.resultados;
    f.marcador[f.k] = {
      titulo: estado.ejercicio.titulo || ('Ejercicio ' + (f.k + 1)),
      tonalidad: Teoria.nombreCorto(estado.ejercicio.tonalidad),
      n: res.length,
      aciertos: res.filter(r => r.ok).length,
      intento: estado.intento,
      primero: estado.primerIntento
    };
    guardarFicha();
  }

  function siguienteDeFicha() {
    const f = estado.ficha;
    if (!f) return;
    if (f.k + 1 >= f.lista.length) { resumenFicha(); return; }
    f.k++;
    cargar(Banco.ejercicio(f.lista[f.k], f.filtro, f.k));
    guardarFicha();                    // ya está cerrado el ejercicio anterior en el registro
    window.scrollTo({ top: 0, behavior: 'smooth' });
    /* El momento bueno para pasar a una versión nueva (20/12/2026): el ejercicio anterior ya
       está guardado y el de ahora, en blanco. La ficha se retoma por este mismo ejercicio. */
    if (typeof Version !== 'undefined') Version.revisar();
  }

  /* ¿SE PIERDE ALGO SI LA PÁGINA SE RECARGA AHORA? (20/12/2026). Lo pregunta `version.js`
     antes de pasar a una versión nueva. Solo se deja con el ejercicio sin contestar ni
     corregir, y nunca en la pantalla final: allí una recarga empezaría otra ficha y el alumno
     se quedaría sin ver su resultado. */
  function nadaQuePerder() {
    if (estado.enResumen || estado.corregido || estado.intento > 0) return false;
    const vacia = a => !a || a.every(x => x === null || x === undefined);
    if (!vacia(estado.respuestas) || !vacia(estado.romanos) || !vacia(estado.romanos2)) return false;
    if (estado.modoFun === 'pedir' && (!vacia(estado.funciones) || !vacia(estado.funciones2))) return false;
    if (estado.modoTon === 'pedir' && Object.keys(estado.marcas || {}).length) return false;
    return true;
  }

  function resumenFicha() {
    estado.enResumen = true;           // aquí la página ya no se recarga sola (ver nadaQuePerder)
    const f = estado.ficha;
    const m = f.marcador;
    const n = m.reduce((a, x) => a + (x ? x.n : 0), 0);
    const bien = m.reduce((a, x) => a + (x ? x.aciertos : 0), 0);
    const primero = m.reduce((a, x) => a + (x && x.primero !== null && x.primero !== undefined ? x.primero : (x ? x.aciertos : 0)), 0);
    /* LA LISTA, LIMPIA (Diego, 12/12/2026). Antes abría con «50 de 58 acordes correctos
       (86 %)» —que ni siquiera se entendía si era de la ficha o del curso— y daba el
       recuento de cada ejercicio en rojo y verde. Diego lo llamó ruido y tiene razón: lo
       único accionable es en cuáles falló. Queda la tonalidad y un punto de color. */
    const prim = f.lista[0] || {};
    /* EL DIBUJO FINAL, ARRIBA (Diego, 12/12/2026). Es lo primero que el alumno ha venido a saber
       \u2014si repite o si ya puede enviarla\u2014, as\u00ed que abre el resumen. Antes quedaba detr\u00e1s de
       la lista y de las f\u00f3rmulas, y hab\u00eda que bajar a buscarlo. El r\u00f3tulo de la lecci\u00f3n
       sirve para el titulillo de la lista Y para la banda de arriba, que dec\u00eda \u00abFicha\u00bb. */
    const dat = datosInforme();
    if (dat) Puente.terminar(dat.r);
    const rot = (prim.leccion ? prim.leccion : 'Ficha')
      + (prim.leccionNombre ? ' \u00b7 ' + prim.leccionNombre : '');
    /* La cabecera entera —leyenda, lección y tonalidades— va a la derecha del
       dibujo final, que hace de capitular. «Resultados», al principio del renglón y en pequeño
       (Diego, 12/12/2026): la frase de arriba —«Has terminado la ficha. Este es el
       resultado de cada ejercicio»— decía lo mismo con doce palabras más. */
    let cabeza = '<h2 class="lec">' + rot + '</h2><ul class="lista-ficha"><li class="rotulo">Resultados</li>';
    f.lista.forEach((e, k) => {
      const x = m[k];
      const ok = x && x.primero !== null && x.primero !== undefined ? x.primero === x.n : (x ? x.aciertos === x.n : false);
      cabeza += '<li class="' + (ok ? 'ok' : 'no') + '"><span class="luz"></span>'
        + Teoria.nombreCorto(e.tonalidad) + '</li>';
    });
    cabeza += '</ul>';
    // Sin listón configurado no hay dibujo, y la cabecera va sola
    let html = (dat ? bloqueFinal(dat.nota, dat.liston, dat.superada, dat.falta, cabeza) : '') || cabeza;
    html += bloqueInforme(dat);
    html += '<div class="botonera botonera-resultado"><button type="button" id="btn-ficha-otra" class="primario">'
      + 'Otra ficha como esta</button></div>';
    const caja = $('#resultado');
    caja.classList.add('resumen');      // sin la barra lateral: ver estilo.css
    caja.innerHTML = html;
    caja.hidden = false;
    conectarInforme();
    $('#btn-ficha-otra').addEventListener('click', () => location.reload());
    // En el resumen se retira todo lo del ejercicio: solo queda el marcador
    /* El marco de la partitura también se va (12/12/2026): escondiendo solo el dibujo
       quedaba una caja vacía con borde encima del resumen, que parecía un campo de escribir. */
    ['#realizacion-barra', '.partitura-caja', '#partitura', '#paletas', '#progreso'].forEach(sel => { const e = document.querySelector(sel); if (e) e.hidden = true; });
    const bot = document.querySelector('main > .botonera'); if (bot) bot.hidden = true;
    document.querySelector('.repertorio-caja').hidden = true;
    /* La banda de arriba decía «Ficha» (Diego, 12/12/2026): es lo que quedaba cuando el
       enlace no traía título. Los enlaces de los QR sí lo traen —«Tema 7 · Armonización de
       bajo»—; si falta, va el rótulo de la lección, que nunca está vacío. */
    $('#titulo').textContent = f.filtro.titulo || rot;
    $('#instruccion').textContent = '';
    caja.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  /* ---------- Informe de la práctica (etapa 8b) ----------
     Al terminar, el alumno ve su resultado y en qué ha fallado. No tiene que llevárselo ni
     enviarlo: si ha entrado con su cuenta, ya está guardado (`puente.js`). */
  /* EL CIFRADO, COMO EN LA PARTITURA (Diego, 12/12/2026): «I – V+6 – I6» cuesta de leer;
     el romano en mayúscula con la cifra en alto se lee de un vistazo. Las cifras de dos
     pisos —6/4, 7/+— se apilan, como en el bajo cifrado de verdad. */
  function cifraHtml(et) {
    const s = String(et || '').trim(), i = s.indexOf(' ');
    if (i < 0) return '<span class="ac">' + s + '</span>';
    const rom = s.slice(0, i), cif = s.slice(i + 1).trim();
    if (!cif || cif === '\u2014') return '<span class="ac">' + rom + '</span>';
    if (cif.indexOf('/') > 0) {
      const p = cif.split('/');
      return '<span class="ac">' + rom + '<span class="pila"><span>' + p[0] + '</span><span>'
        + p.slice(1).join('') + '</span></span></span>';
    }
    return '<span class="ac">' + rom + '<span class="c">' + cif + '</span></span>';
  }
  const formulaHtml = nombre => String(nombre).split(' \u2013 ').map(cifraHtml).join(' <span class="une">\u2013</span> ');

  /* ---------- \u00abVER POR QU\u00c9\u00bb (Diego, 12/12/2026) ----------
     Hasta hoy el bot\u00f3n solo escrib\u00eda \u00abFunciones: T \u2013 D \u2013 T\u00bb, que no explica nada. Lo que
     Diego pidi\u00f3 es que la f\u00f3rmula SUENE, se VEA escrita y se diga en qu\u00e9 fall\u00f3. Las tres
     cosas existen ya en la aplicaci\u00f3n y no se vuelven a programar aqu\u00ed:

       \u00b7 el prototipo de la f\u00f3rmula \u2014las cuatro voces ya realizadas, con su partitura y su
         sonido\u2014 vive en `prototipos.json` y lo sirve `estructuras.js`, que es el mismo
         cuadro de estructuras que abren desde el ejercicio y que tienen impreso en el
         cuaderno. Se busca por la sucesi\u00f3n de grados y cifras en crudo;
       \u00b7 el nombre de la t\u00e9cnica y su explicaci\u00f3n los da `Tecnicas.detectar`, con las
         palabras que escribi\u00f3 Diego (prolongaci\u00f3n, marco, cadencia\u2026);
       \u00b7 en qu\u00e9 fall\u00f3 sale del registro de la pr\u00e1ctica, acorde a acorde.

     Se pinta al pulsar, no antes: as\u00ed la p\u00e1gina no carga el archivo de prototipos a menos
     que alguien quiera leer una explicaci\u00f3n. */
  let formulasInforme = [];

  const NOMBRE_FALLO = {
    cifrado: 'el cifrado',
    fundamental: 'el grado de la fundamental',
    'funci\u00f3n': 'la funci\u00f3n tonal',
    enlace: 'el enlace de las voces'
  };

  /* En qué acorde de la fórmula se falla más. Sirve para la frase y, sobre todo, para
     señalarlo en la partitura, que es lo que de verdad se mira. */
  function peorAcorde(f) {
    let k = -1;
    (f.acordes || []).forEach((a, i) => { if (a.fallos && (k < 0 || a.fallos > f.acordes[k].fallos)) k = i; });
    return k;
  }

  const CORTO = { cifrado: 'el cifrado', fundamental: 'la fundamental', 'función': 'la función', enlace: 'el enlace' };
  function queFalla(a) {
    const tipos = Object.keys((a && a.tipos) || {}).sort((x, y) => a.tipos[y] - a.tipos[x]);
    if (!tipos.length) return 'Aquí fallas.';
    if (tipos.length === 1) return 'Aquí fallas ' + (CORTO[tipos[0]] || tipos[0]) + '.';
    return 'Aquí fallas ' + (CORTO[tipos[0]] || tipos[0]) + ' y ' + (CORTO[tipos[1]] || tipos[1]) + '.';
  }

  /* ---- La regla, dicha por los grados de la voz dada (Diego, 12/12/2026) ----
     «La explicación podría ser sobre las notas de la escala que llevan esos acordes: notas
     1 – 2 – 3 en la melodía del bajo suelen llevar los acordes que aquí ves.» Es la lectura
     a la Gjerdingen que ya está en la partitura —los circulitos sobre el bajo—, puesta en
     una frase. En la armonización de soprano, la voz dada es la de arriba. */
  const CIRCULO = ['①', '②', '③', '④', '⑤', '⑥', '⑦'];
  function enCirculo(texto) {
    const m = String(texto == null ? '' : texto).match(/^(.*?)([1-7])$/);
    if (!m) return String(texto == null ? '' : texto);
    return m[1] + CIRCULO[parseInt(m[2], 10) - 1];
  }
  function vozDada(proto, modoPractica, desde, hasta) {
    const sop = modoPractica === 'soprano';
    try {
      return proto.bajos.slice(desde, hasta).map((b, j) => {
        const i = desde + j;
        const v = proto.voces && proto.voces[i];
        const n = sop && v && v.length ? v[v.length - 1] : b;
        return Teoria.textoGrado(Teoria.nota(n), proto.ton);     // «1», «♯7»…
      });
    } catch (e) { return null; }
  }
  function acordesDelProto(proto, desde, hasta) {
    try {
      return proto.romanos.slice(desde, hasta).map((r, j) => {
        const et = (Teoria.CIFRADOS[proto.cifras[desde + j]] || {}).etiqueta || '';
        return cifraHtml(et && et !== '—' ? r + ' ' + et : r);
      }).join(' <span class="une">–</span> ');
    } catch (e) { return ''; }
  }
  /* Solo el tramo que corresponde a la fórmula del alumno: si el prototipo es más largo
     —siete acordes—, nombrar los siete sería contarle otra cosa. */
  function laRegla(proto, modoPractica, desde, hasta) {
    const g = vozDada(proto, modoPractica, desde, hasta);
    const ac = acordesDelProto(proto, desde, hasta);
    if (!g || !ac) return '';
    const voz = modoPractica === 'soprano' ? 'la soprano' : 'el bajo';
    return 'En ' + voz + ', <b>' + g.map(enCirculo).join(' – ') + '</b> suele llevar ' + ac + '.';
  }

  /* ---- LO MISMO, PARA DECIRLO (Diego, 12/12/2026) ----
     `Voz.comoSuena` ya sabe pronunciar los grados y las cifras —«V +6» es «quinto grado más
     seis»—, pero necesita verlos SEPARADOS y en texto llano: el globo los escribe con el
     romano y la cifra pegados y los grados en circulitos, que el sintetizador no lee. Así
     que la frase hablada se arma aparte, no se saca de la pantalla. */
  function hablado(g) {
    return String(g).replace(/^♯(\d)/, '$1 sostenido').replace(/^♭(\d)/, '$1 bemol');
  }
  function laReglaVoz(proto, modoPractica, desde, hasta) {
    const g = vozDada(proto, modoPractica, desde, hasta);
    if (!g || !g.length) return '';
    let ac = '';
    try {
      ac = proto.romanos.slice(desde, hasta).map((r, j) => {
        const et = (Teoria.CIFRADOS[proto.cifras[desde + j]] || {}).etiqueta || '';
        return et && et !== '—' ? r + ' ' + et : r;
      }).join(', ');
    } catch (e) { return ''; }
    const voz = modoPractica === 'soprano' ? 'la soprano' : 'el bajo';
    const lista = g.map(hablado);
    const grados = lista.length > 1
      ? lista.slice(0, -1).join(', ') + ' y ' + lista[lista.length - 1]
      : lista[0];
    return 'En ' + voz + ', los grados ' + grados + ' suelen llevar ' + ac + '.';
  }
  /* Para decirlo: fuera las etiquetas y fuera la raya larga, que `Voz` lee como «en estado
     fundamental» —es la cifra del acorde sin cifrar— y dejaba frases como «la dominante no
     cadencia en estado fundamental adorna». Visto al oírla. */
  const paraDecir = h => String(h).replace(/<[^>]+>/g, '')
    .replace(/\s*—\s*/g, ', ').replace(/\s+/g, ' ').trim();

  function dondeFalla(f) {
    const k = peorAcorde(f);
    if (k < 0) return '';
    const a = f.acordes[k];
    const tipos = Object.keys(a.tipos || {}).sort((x, y) => a.tipos[y] - a.tipos[x])
      .map(t => NOMBRE_FALLO[t] || t);
    let t = 'Donde m\u00e1s fallas es en el ' + cifraHtml(a.acorde) + ': '
      + a.fallos + (a.fallos === 1 ? ' vez' : ' veces');
    if (tipos.length) t += ', y casi siempre ' + (tipos.length > 1 ? tipos.slice(0, 2).join(' y ') : tipos[0]);
    return '<p class="porque-fallo">' + t + '.</p>';
  }

  function tecnicasDe(f, proto, modo) {
    try {
      const ton = proto ? proto.ton : { tonica: 'C', modo: modo };
      const acs = (f.acordes || []).map(a => ({
        romano: a.romano, cifra: a.cifra, funcion: a.funcion, ton: ton
      }));
      return Tecnicas.detectar(acs, {
        ton: ton,
        bajos: proto ? proto.bajos : null,     // el bajo decide si el marco es bordadura
        sinCadencia: !f.final                  // una fórmula de dentro del fragmento no acaba nada
      }) || [];
    } catch (e) { return []; }
  }

  /* CÓMO SE LLAMA ESTO, EN EL GLOBO (Diego, 12/12/2026). La explicación de la técnica pasa
     a ser el segundo renglón del globo, detrás de la regla por grados: «… suele llevar
     I – V⁺⁶ – I⁶. Se llama prolongación de la tónica: se sale de ella y se vuelve a ella…».
     El texto es el de `tecnicas.js` —el mismo que ya leen en los cuadros del ejercicio—,
     sin la cabeza de acordes, que aquí la tienen delante en la propia partitura. */
  function comoSeLlama(f, proto, modo) { return seLlama(tecnicasDe(f, proto, modo)[0]); }

  function seLlama(t) {
    if (!t || !t.nombre) return '';
    const n = String(t.nombre);
    const nombre = n.charAt(0).toLowerCase() + n.slice(1);
    const i = String(t.porque || '').indexOf(': ');
    const porque = i > 0 && i < 48 ? String(t.porque).slice(i + 2) : String(t.porque || '');
    return 'Se llama <b>' + nombre + '</b>' + (porque ? ': ' + porque : '.');
  }

  function explicacion(f, proto, modo, exacto) {
    let exp = '';
    try {
      const tramos = tecnicasDe(f, proto, modo);
      if (tramos && tramos.length) {
        exp = tramos.map(x => '<b>' + x.nombre + '.</b> ' + x.porque).join(' ');
      }
    } catch (e) { exp = ''; }
    if (!exp) exp = 'Funciones: <b>' + f.funciones + '</b>.';
    /* La variante del prototipo es la letra peque\u00f1a del cuaderno \u2014\u00abel bajo hace una
       bordadura (B): \u2462 \u2013 \u2461 \u2013 \u2462\u00bb\u2014; \u00abla menor\u00bb no es una explicaci\u00f3n, es el tono. Solo se
       pone cuando el prototipo ES la f\u00f3rmula: si solo la contiene, esa letra peque\u00f1a habla
       de otra cosa m\u00e1s larga y despista. */
    if (exacto && proto && proto.variante && !/^la menor$/i.test(proto.variante)) {
      exp += ' <span class="porque-variante">' + proto.variante + '</span>';
    }
    return '<p>' + exp + '</p>';
  }

  /* La ventana flotante, colgada del cuadro rojo (Diego, 12/12/2026: \u00abpreferir\u00eda que se
     rodeara el fallo con un recuadro y que la explicaci\u00f3n estuviera escrita en una ventana
     flotante al lado del cuadro\u00bb). Va debajo de la partitura, alineada con el cuadro y con
     el pico apunt\u00e1ndolo: al lado del acorde, pero sin taparlo. */
  function globoDelFallo(pent, html, texto) {
    const g = document.createElement('div');
    g.className = 'globo-fallo';
    g.innerHTML = '<span class="pico"></span><span class="dice">' + html + '</span>';
    /* Con voz, un botón para repetirlo o callarlo: la lectura automática arranca sola a los
       dos segundos, pero quien la quiera otra vez —o no la quiera— manda. */
    if (texto && Voz.hay()) {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'boton-pequeno hablar';
      b.textContent = '🔊 Repetir';
      b.addEventListener('click', () => { if (Voz.hablando()) Voz.parar(); else Voz.decir(texto); });
      g.appendChild(b);
    }
    pent.appendChild(g);
    const recuadro = pent.querySelector('.tecnica-fallo .tecnica-caja');
    if (!recuadro) return;
    const colocar = () => {
      try {
        const rc = recuadro.getBoundingClientRect(), rp = pent.getBoundingClientRect();
        if (!rc.width || !rp.width) return;
        const cx = rc.left + rc.width / 2 - rp.left;
        const ancho = g.offsetWidth;
        const izq = Math.max(0, Math.min(cx - ancho / 2, rp.width - ancho));
        g.style.marginLeft = izq + 'px';
        const pico = g.querySelector('.pico');
        if (pico) pico.style.left = Math.max(10, Math.min(cx - izq, ancho - 22)) + 'px';
      } catch (e) { /* si no se puede medir, se queda a la izquierda */ }
    };
    colocar();
    window.addEventListener('resize', colocar);
  }

  async function pintarPorque(caja, f) {
    caja.innerHTML = '<p class="porque-espera">Un momento\u2026</p>';
    const modoPractica = (Registro.contexto() || {}).modo;
    const romanos = (f.acordes || []).map(a => a.romano);
    const cifras = (f.acordes || []).map(a => a.cifra);
    const modo = /m\s*$/.test(String(f.tonalidad || '')) ? 'menor' : 'mayor';
    let hallazgo = null;
    try {
      if (window.Estructuras) {
        await Estructuras.cargar();
        // El tema sale del código de la lección: «A-7» → 7
        const cod = String((Registro.contexto() || {}).leccion || '');
        const tema = parseInt((cod.match(/(\d+)\s*$/) || [])[1], 10);
        hallazgo = Estructuras.buscar(romanos, cifras, modo, isNaN(tema) ? null : tema);
      }
    } catch (e) { hallazgo = null; }
    const proto = hallazgo ? hallazgo.p : null;
    let conGlobo = false;                    // ¿se ha podido señalar el fallo en la partitura?
    caja.innerHTML = '';
    if (proto && (hallazgo.aproximado || !hallazgo.exacto)) {
      /* Si solo cuadra «a la segunda» —su V contra el V7 del cuaderno—, se dice que es la
         más parecida y no que es la suya: no es lo mismo y ellos lo notan. */
      caja.insertAdjacentHTML('beforeend', '<p class="porque-aviso">'
        + (hallazgo.aproximado ? 'La estructura del cuaderno que más se parece es esta:'
          : hallazgo.dentro ? 'La estructura del cuaderno que llevas dentro es esta:'
            : 'Esta fórmula es un trozo de esta estructura del cuaderno:') + '</p>');
    }
    if (proto) {
      const fila = document.createElement('div');
      fila.className = 'porque-fila';
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'boton-pequeno sonar-formula';
      b.textContent = '\u25b6 Escuchar';
      b.addEventListener('click', () => {
        Voz.parar();                     // que la voz no hable encima de los acordes
        try { Estructuras.tocar(proto, b); } catch (e) { /* sin sonido */ }
      });
      const pent = document.createElement('div');
      pent.className = 'porque-partitura';
      fila.appendChild(b);
      fila.appendChild(pent);
      caja.appendChild(fila);
      try {
        const ej = Estructuras.ejercicioDe(proto);
        const est = Estructuras.estadoDe(proto, ej);
        /* EL FALLO, SEÑALADO EN LA PARTITURA (Diego, 12/12/2026: «nadie va a leer el texto,
           pero sí mirarán algo que se destaque sobre la partitura»). El rótulo va en la
           banda de arriba, que la partitura ya sabe dibujar, sobre el acorde en que más
           falla. `salto` lo lleva de su fórmula al acorde que le corresponde en el
           prototipo, que puede ser más largo o más corto. */
        const k = peorAcorde(f);
        const kp = k < 0 ? -1 : k + ((hallazgo && hallazgo.salto) || 0);
        const señalado = kp >= 0 && kp < (proto.romanos || []).length;
        if (señalado) est.tecnicas = [{ desde: kp, hasta: kp, nombre: 'aquí', clase: 'fallo' }];
        Partitura.dibujar(pent, ej, est, () => {});
        if (señalado) {
          const salto = (hallazgo && hallazgo.salto) || 0;
          const d0 = Math.max(0, salto);
          const d1 = salto > 0 ? d0 + (f.acordes || []).length : (proto.romanos || []).length;
          const trozos = ['<span class="renglon">' + queFalla(f.acordes[k]) + ' '
            + laRegla(proto, modoPractica, d0, d1) + '</span>'];
          const comoEs = comoSeLlama(f, proto, modo);
          if (comoEs) trozos.push('<span class="renglon">' + comoEs + '</span>');
          /* La letra pequeña del cuaderno, de tercer renglón y solo cuando la estructura ES
             su fórmula: si solo la contiene, habla de algo más largo y despista. */
          if (hallazgo.exacto && !hallazgo.aproximado && proto.variante && !/^la menor$/i.test(proto.variante)) {
            trozos.push('<span class="renglon menor">' + proto.variante + '</span>');
          }
          /* La misma explicación, para decirla en voz alta (Diego, 12/12/2026: «¿se podría
             hacer que el texto del globo se leyera en voz alta, a los 2 segundos de
             desplegar el “Ver por qué”?»). */
          const dicho = paraDecir([queFalla(f.acordes[k]), laReglaVoz(proto, modoPractica, d0, d1),
            comoEs].filter(Boolean).join(' '));
          globoDelFallo(pent, trozos.join(''), dicho);
          caja.vozTexto = dicho;
          conGlobo = true;
        }
      } catch (e) { pent.remove(); }
    }
    /* Con globo no se escribe nada debajo: ahí está dicho todo, y repetirlo en un párrafo
       es el texto que nadie lee. Sin globo —cuando la fórmula no está en el cuaderno— sí,
       que es lo único que queda. */
    if (!conGlobo) {
      caja.insertAdjacentHTML('beforeend', (proto ? '' : dondeFalla(f))
        + explicacion(f, proto, modo, !!(hallazgo && hallazgo.exacto)));
    }
    caja.dataset.pintado = '1';
    leerGlobo(caja);
  }

  /* La lectura arranca DOS SEGUNDOS después de abrir: da tiempo a mirar la partitura antes
     de que empiece a hablar, y si cierra el desplegable antes, no llega a sonar. */
  function leerGlobo(caja) {
    if (!caja || !caja.vozTexto || !Voz.hay() || !estado.leerErrores) return;
    clearTimeout(caja.relojVoz);
    caja.relojVoz = setTimeout(() => {
      if (!caja.hidden) Voz.decir(caja.vozTexto);
    }, 2000);
  }

  /* EL FINAL DE LA FICHA (Diego, 30/12/2026). Lo que el alumno ha venido a saber es si repite
     o si ya la ha superado. Desde el 12/12/2026 lo decía un dragón que engordaba hasta el
     mínimo y reventaba al superarlo; se ve al terminar CADA ficha y a Diego le pareció infantil.
     Ahora lo dice un pentagrama que avanza hacia la doble barra, con signos de verdad:
       · lejos:     «Da Capo», encima y acabando sobre la doble barra;
       · mejorando: «accel.», debajo;
       · casi:      un acento hacia la mitad y la coma de respiración donde se para;
       · superada:  la doble barra, el calderón y «sfz» debajo. Sin acorde: sería siempre el mismo.
     Se dibuja en un segundo y no suena. Es un SVG: no descarga nada, así que sale también sin
     conexión. La distancia al mínimo solo se escribe cuando es corta —«te falta 0,4» anima; «te
     faltan 3,5» es otra manera de decir cuánto vales—. Sin listón configurado no sale nada.
     Los signos son los de Bravura (fuentes/LICENCIA-Bravura-OFL.txt), para un espacio de 10. */
  const SIGNOS = {
    acento: "M13.04-4.20C13.56-4.32 13.56-4.60 13.56-4.92C13.56-5.24 13.56-5.48 13.04-5.64L1.04-9.72C0.88-9.76 0.72-9.80 0.68-9.80C0.32-9.80 0.20-9.56 0.08-9.24C0.04-9.08 0-8.96 0-8.84C0-8.64 0.12-8.44 0.56-8.28C0.56-8.28 9.20-5.36 9.60-5.20C9.80-5.16 9.88-5.04 9.88-4.92C9.88-4.80 9.80-4.72 9.56-4.64C9.12-4.52 0.56-1.60 0.56-1.60C0.12-1.40 0-1.20 0-1C0-0.88 0.04-0.76 0.08-0.64C0.20-0.36 0.36-0.04 0.64-0.04C0.68-0.04 0.76-0.04 0.80-0.08",
    calderon: "M12.08-8.84C20.60-8.84 22.32-2.52 22.72-1C22.76-0.88 22.76-0.76 22.80-0.72C23.08-0.16 23.24 0.12 23.64 0.12C24 0.12 24.20-0.04 24.20-0.44C24.20-0.56 24.20-0.68 24.16-0.84C21.68-13.08 13.32-13.16 12.16-13.16C10.88-13.16 2.60-13.08 0.16-0.84C0.12-0.68 0.12-0.52 0.12-0.40C0.12 0 0.32 0.12 0.64 0.12C1 0.12 1.20-0.16 1.44-0.72C1.48-0.76 1.52-0.92 1.56-1.08C2.04-2.72 3.84-8.84 12.08-8.84M14.32-2.08C14.32-3.24 13.32-4.24 12.12-4.24C10.96-4.24 9.96-3.24 9.96-2.08C9.96-0.88 10.96 0.12 12.12 0.12C13.32 0.12 14.32-0.88 14.32-2.08",
    sfz: "M10.04-10.56C9.60-10.56 9.40-10.36 9.40-9.92C9.40-9.52 9.60-9.32 10-9.32L12.32-9.32C12.56-9.32 12.64-9.32 12.64-9.16C12.64-9.08 12.60-8.96 12.56-8.76L10.04 0C8.92 3.92 8.20 5.20 6.60 5.20C6.08 5.20 5.88 5.04 5.88 4.84C5.88 4.52 6.24 4.72 6.84 4.32C7.32 4 7.64 3.48 7.64 2.84C7.64 1.80 6.92 1.20 5.84 1.20C4.64 1.20 3.76 2.16 3.76 3.40C3.76 5.16 5.08 6.08 6.76 6.08C9.80 6.08 11.68 4.04 13.88-0.48C15.04-2.92 15.92-5.40 16.88-8.80L16.92-8.84C16.92-8.96 17.24-9.32 17.44-9.32L20.04-9.32C20.48-9.32 20.68-9.52 20.68-9.96C20.68-10.36 20.48-10.56 20.08-10.56L17.68-10.56C17.40-10.56 17.28-10.56 17.28-10.76C17.28-10.88 17.32-11 17.36-11.24C18.16-14.72 19.04-16.84 21.04-16.84C21.36-16.84 21.68-16.76 21.68-16.52C21.68-16.28 21.48-16.32 21.04-16.12C20.52-15.88 20.20-15.32 20.20-14.60C20.20-13.48 21-12.92 22-12.92C23.04-12.92 23.96-13.60 23.96-15.08C23.96-16.56 23.04-17.76 20.52-17.76C16.64-17.76 14.48-15 13.16-11.16C12.96-10.56 12.92-10.56 12.36-10.56M5.88-10.92C3.52-10.92 1.88-9.72 1.88-7.60C1.88-6.20 2.64-5.44 4.04-4.48C5.20-3.68 5.56-3.16 5.56-2.36C5.56-1.48 4.80-0.56 3.52-0.56C2.52-0.56 1.84-0.88 1.84-1.16C1.84-1.36 2.08-1.28 2.52-1.56C2.88-1.80 3.08-2.20 3.08-2.72C3.08-3.52 2.40-4.04 1.64-4.04C0.68-4.04 0-3.24 0-2.16C0-0.84 1.36 0.40 3.48 0.40C6.08 0.40 8.08-1 8.08-3.32C8.08-4.44 7.68-5.28 6.12-6.44C4.68-7.52 4.20-7.96 4.20-8.72C4.20-9.36 4.68-10.04 5.92-10.04C6.60-10.04 7.16-9.88 7.16-9.60C7.16-9.44 6.96-9.44 6.68-9.24C6.44-9.04 6.28-8.72 6.28-8.28C6.28-7.48 6.88-7 7.68-7C8.64-7 9.16-7.76 9.16-8.52C9.16-10 7.92-10.92 5.88-10.92M28.80-10.72C28.48-10.72 28.28-10.60 27.84-10.48C27.40-10.36 26.76-10.28 26.20-10.28C23.80-10.28 22.64-10.64 22.16-10.64C21.76-10.64 21.56-10.48 21.44-10.12L20.48-7.32C20.40-7.08 20.36-6.88 20.36-6.72C20.36-6.44 20.56-6.32 20.80-6.32C21.08-6.32 21.24-6.56 21.40-6.92L21.80-7.76C21.92-8 22-8.24 22.24-8.24C22.40-8.24 23.08-8.12 24.24-8.12C24.96-8.12 25.52-8.40 25.76-8.40C25.92-8.40 25.04-7.52 25-7.48L18.84-1.24C18.52-0.92 18.36-0.76 18.36-0.44C18.36-0.16 18.56 0.04 18.88 0.04C19.24 0.04 19.48-0.28 19.68-0.44C20-0.68 20.32-0.84 20.64-0.84C21.76-0.84 22.56 0.40 24.52 0.40C26.76 0.40 27.80-1.20 27.80-2.84C27.80-4.08 27.08-4.60 26.36-4.60C25.64-4.60 25.04-4.04 25.04-3.20C25.04-2.44 25.56-2 26.12-2C26.52-2 26.64-2.20 26.76-2.20C26.84-2.20 26.88-2.16 26.88-2.08C26.88-2 26.80-1.84 26.72-1.68C26.56-1.40 26.28-1.24 25.92-1.24C24.72-1.24 24.36-2.64 22.80-2.64C22.28-2.64 22.04-2.40 21.92-2.40C21.92-2.40 22.20-2.88 22.40-3.08L28.80-9.40C29.12-9.72 29.32-9.96 29.32-10.28C29.32-10.56 29.08-10.72 28.80-10.72",
    coma: "M2.88-10.04C1.16-10.04 0.04-8.92 0.04-7.52C0.04-6.16 0.96-5.28 2.28-5.28C3.28-5.28 3.40-4.44 3.40-4.44C3.44-4.28 3.48-4.16 3.48-4C3.48-3.44 3.20-2.92 2.84-2.44C2.16-1.56 1.12-0.96 1.04-0.88C0.88-0.80 0.72-0.72 0.72-0.48L0.76-0.44C0.80-0.16 0.92-0.08 1.04-0.08C2.36-0.08 4.40-1.84 5.04-2.84C5.84-4.08 6.08-5.48 6.08-6.64L6.08-6.92C6.08-8.80 4.72-10.04 2.88-10.04"
  };
  const RECORRIDO = { lejos: .33, mejor: .6, casi: .86 };
  function dibujoFinal(estado) {
    const W = 124, H = 124, e = 12, x0 = 8, fin = 103, alto = 4 * e, y = 34, k = e / 10, g = 1.6;
    const caja = (x, yy, w, h, c) => `<rect x="${x}" y="${yy}" width="${w}" height="${h}" class="${c}"/>`;
    const lineas = (a, b, c) => [0, 1, 2, 3, 4].map((i) => caja(a, y + i * e - g / 2, b - a, g, c)).join("");
    const signo = (n, x, yy, c = "", s = k) => `<g transform="translate(${x} ${yy}) scale(${s})"><path class="${c}" d="${SIGNOS[n]}"/></g>`;
    const letra = (t, yy, x = x0, ancla = "start") => `<text class="posa letra" x="${x}" y="${yy}" text-anchor="${ancla}">${t}</text>`;
    const grueso = e * .5, fino = 2, xf = fin - grueso - e * .42 - fino, c = (xf + fin) / 2;
    const barras = (a, b) => caja(xf, y - g / 2, fino, alto + g, a) + caja(fin - grueso, y - g / 2, grueso, alto + g, b);
    let s;
    if (estado === "superada") {
      s = lineas(x0, fin, "traza") + barras("baja uno", "baja dos");
      s += signo("calderon", c - 12.15 * k, y - 9, "posa") + signo("sfz", c - 14.6 * 1.05, y + alto + 27, "golpe", 1.05);
    } else {
      const hasta = x0 + (fin - x0) * RECORRIDO[estado];
      s = `<g opacity=".2">${lineas(hasta, fin, "")}${barras("", "")}</g>` + lineas(x0, hasta, "traza");
      if (estado === "casi") s += signo("acento", (x0 + fin) / 2 - 6.8 * 1.4, y - 7, "posa", 1.4) + signo("coma", hasta - 6, y - 5, "posa", 1.7);
      if (estado === "mejor") s += letra("accel.", y + alto + 22);
      if (estado === "lejos") s += letra("Da Capo", y - 8, fin, "end");
    }
    return `<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" aria-hidden="true">${s}</svg>`;
  }

  /* SIN METÁFORA NI PRONOMBRES (Diego, 12/12/2026): el alumno puede leer solo este renglón, y
     «ya casi la superas» no tiene a qué referirse. Se nombra la ficha en los tres. */
  const DICE_FINAL = {
    lejos: 'Todavía no has superado la ficha.',
    mejor: 'Vas mejorando, pero aún no superas la ficha.',
    casi: 'Ya casi superas la ficha.'
  };
  /* COMO CAPITULAR (Diego, 12/12/2026): el dibujo a la izquierda y, a su derecha, la leyenda y
     lo que se le pasa en `dentro` —en la ficha, el rótulo de la lección y las tonalidades—. */
  function bloqueFinal(nota, liston, superada, falta, dentro) {
    if (liston === null || nota === null) return '';
    let estadoFinal, dice;
    if (superada) { estadoFinal = 'superada'; dice = '<b>¡Ficha superada!</b>'; }
    else {
      const p = Math.max(0, Math.min(1, nota / liston));
      estadoFinal = p < 0.55 ? 'lejos' : (p < 0.85 ? 'mejor' : 'casi');
      dice = DICE_FINAL[estadoFinal];
      // En dos renglones, para que se lea mejor (Diego, 30/12/2026)
      if (estadoFinal !== 'lejos' && falta !== null && falta <= 1) {
        dice += '<br>¡Te falta solo <b>' + String(falta).replace('.', ',') + '</b>!';
      }
    }
    return '<div class="final-caja' + (dentro ? ' con-cabeza' : '') + '">'
      + '<div class="final-dibujo">' + dibujoFinal(estadoFinal) + '</div>'
      + '<div class="cuerpo"><p class="final-dice">' + dice + '</p>' + (dentro || '') + '</div></div>';
  }

  /* Los datos del informe se calculan UNA sola vez por práctica terminada: en la ficha los
     necesitan el dibujo final, que abre el resumen, y el resto del informe, que va detrás de
     la lista de ejercicios. Quien ya los tiene se los pasa a bloqueInforme. */
  function datosInforme() {
    Registro.cerrarEjercicio();
    const r = Registro.resumen();
    if (!r) return null;
    const liston = Puente.liston();       // null: sin mínimo, sin cuenta o sin haberlo podido saber
    const nota = typeof r.nota10 === 'number' ? r.nota10 : null;
    const superada = liston === null ? true : (nota !== null && nota >= liston);
    const falta = (liston !== null && nota !== null && !superada)
      ? Math.round((liston - nota) * 10) / 10 : null;
    return { r: r, liston: liston, nota: nota, superada: superada, falta: falta };
  }

  function bloqueInforme(datos) {
    const d = datos || datosInforme();
    if (!d) return '';
    const r = d.r, liston = d.liston, nota = d.nota, superada = d.superada, falta = d.falta;
    const fallos = Registro.formulasFalladas(2);
    let h = '<div class="informe">';
    /* Si los datos vienen dados, el dibujo ya lo ha puesto quien llama —el resumen de la
       ficha, que lo saca arriba del todo—; en un ejercicio suelto lo pone aquí el informe. */
    if (!datos) h += bloqueFinal(nota, liston, superada, falta);
    /* EL ORDEN DEL INFORME (Diego, 12/12/2026). Antes abría con la nota, a 1,6 rem, y lo
       que había que repasar iba debajo. Los metaanálisis de retroalimentación formativa
       —Butler 1988, Koenka y otras 2019— coinciden en que la cifra puesta delante y en
       grande TAPA al consejo que la acompaña: nota más comentario rinde como la nota sola.
       Así que se invierte el orden. La nota no se quita —tienen derecho a saber qué
       envían—: baja al final y en pequeño. */
    /* LAS FÓRMULAS, NO LOS ACORDES SUELTOS (Diego, 12/12/2026): «has fallado el I» no dice
       nada, porque un I se falla por mil motivos; «has fallado en IV6 – V7 – I» sí, porque
       eso es una de las sucesiones del tema. Dos como mucho: es lo que se puede atender al
       terminar una ficha. */
    if (fallos.length) {
      formulasInforme = fallos;            // las necesita «Ver por qué», que se pinta al pulsar
      h += '<h3 class="res">Lo que más se te ha resistido</h3>';
      fallos.forEach((f, i) => {
        h += '<div class="formula">' + formulaHtml(f.nombre)
          + '<span class="cuantas">' + f.fallos + (f.fallos === 1 ? ' vez' : ' veces') + '</span>'
          + '<button type="button" class="boton-pequeno" data-porque="' + i + '">Ver por qu\u00e9</button></div>'
          + '<div class="porque" id="porque-' + i + '" hidden></div>';
      });
      /* EL INTERRUPTOR DE LA VOZ, AQUÍ (Diego, 12/12/2026). Es la misma casilla que hay en
         la corrección de cada ejercicio —el mismo ajuste, guardado en el mismo sitio—, pero
         puesta donde está lo que se lee: si no, hay que acordarse de dónde estaba. */
      if (Voz.hay()) {
        h += '<label class="control leer-globo" title="Al abrir «Ver por qué», la explicación se escucha sola">'
          + '<input id="leer-explicacion" type="checkbox"' + (estado.leerErrores ? ' checked' : '')
          + '><span>Leer la explicación en voz alta</span></label>';
      }
    }
    /* Siempre con un decimal: «3,0 sobre 10», no «3 sobre 10», que al lado del listón
       —«hay que llegar al 9»— se leía como si fueran dos medidas distintas. */
    const nota1 = typeof r.nota10 === 'number' ? r.nota10.toFixed(1).replace('.', ',') : String(r.nota10).replace('.', ',');
    /* La nota y el listón, en UN SOLO RENGLÓN (Diego, 12/12/2026): son la misma idea —cuánto
       has sacado y cuánto hace falta—, y en dos párrafos parecían dos avisos distintos. */
    let linea = 'Nota: <b>' + nota1 + '</b> <span>sobre 10</span>.';
    /* YA NO HAY PUERTA (Diego, 21/12/2026): se guarda toda ficha terminada, llegue o no. El
       mínimo solo informa de cuánto falta para que cuente. */
    if (!superada) {
      linea += ' <span class="hace-falta">Para que cuente hay que llegar al <b>'
        + String(liston).replace('.', ',') + '</b>. Al repetirla salen fragmentos nuevos y '
        + 'cuenta tu mejor intento.</span>';
    }
    h += '<p class="nota-informe menor">' + linea + '</p>';
    h += Puente.renglonFinal() + '</div>';
    return h;
  }

  function conectarInforme() {
    document.querySelectorAll('[data-porque]').forEach(b => b.addEventListener('click', () => {
      const k = b.getAttribute('data-porque');
      const caja = $('#porque-' + k);
      if (!caja) return;
      caja.hidden = !caja.hidden;
      b.textContent = caja.hidden ? 'Ver por qu\u00e9' : 'Ocultar';
      if (!caja.hidden) Puente.ayuda('por_que');
      // Se pinta la primera vez que se abre; al cerrarla se calla todo
      if (caja.hidden) {
        clearTimeout(caja.relojVoz);
        Voz.parar();
        try { Estructuras.parar(); } catch (e) { /* nada */ }
      } else if (!caja.dataset.pintado && formulasInforme[k]) pintarPorque(caja, formulasInforme[k]);
      else leerGlobo(caja);              // al volver a abrirlo, lo vuelve a leer
    }));
    const cv = $('#leer-explicacion');
    if (cv) cv.addEventListener('change', ev => {
      estado.leerErrores = ev.target.checked;
      try { localStorage.setItem('armonizar.voz', estado.leerErrores ? '1' : '0'); } catch (e) { /* nada */ }
      Puente.control('leer_en_voz', estado.leerErrores);
      if (!estado.leerErrores) { Voz.parar(); return; }
      // Al encenderla con una explicación abierta, se lee esa misma, sin esperar a la próxima
      const abierta = [...document.querySelectorAll('.porque')].find(c => !c.hidden && c.vozTexto);
      if (abierta) Voz.decir(abierta.vozTexto);
    });
  }

  /* Cómo se llama esta ficha en el informe y en la hoja del profesor. Si le pusiste
     título en el configurador, ese; si no, uno construido con lo que la distingue
     —lección, tipo de ejercicio y cuántos—, porque «Ficha» a secas en todas las filas
     de la hoja no deja distinguir una práctica de otra. */
  /* El nombre con el que la práctica llega a la hoja de calificaciones (decisión 109).
     Sin título puesto por el profesor sale uno automático, y sale del FILTRO, no de los
     fragmentos que le hayan tocado a este alumno: el sorteo es distinto para cada uno, así
     que antes, con una ficha de varias lecciones, a un alumno le salía «2 lecciones · …» y
     a otro «3 lecciones · …» y sus filas no se agrupaban. Lleva además un código corto
     del filtro, para que dos fichas de la misma lección, tipo y tamaño —la de esta semana
     y la de la que viene— no se confundan entre sí. */
  function nombreDeFicha(filtro, lista) {
    if (filtro.titulo) return filtro.titulo;
    const n = (lista ? lista.length : 0) || filtro.n || 0;
    return [filtro.leccion || 'Varias lecciones',
      Ejercicios.MODOS[filtro.modo] || 'Ejercicios',
      n + (n === 1 ? ' ejercicio' : ' ejercicios'),
      Banco.codigoDeFicha(filtro)].join(' · ');
  }

  /* Lo que el registro guarda de la ficha al abrirla. El tema va como dato —el código, A-7—,
     para que nadie tenga que sacarlo del título: el de la ficha o, si mezcla varios, los de
     los fragmentos que han tocado. */
  function datosDeFicha(texto, lista) {
    const filtro = Banco.decodificar(texto);            // limpio, tal como venía en el enlace
    return { tipo: 'ficha', repartida: true, modo: Ejercicios.modo(filtro), titulo: nombreDeFicha(filtro, lista),
      lecciones: filtro.leccion ? [filtro.leccion] : [...new Set(lista.map(e => e.leccion).filter(Boolean))],
      filtro, fragmentos: lista.map(e => e.id) };
  }

  async function iniciarFicha(texto) {
    let filtro;
    try { filtro = Banco.decodificar(texto); } catch (e) {
      aviso('No se ha podido leer la ficha de la dirección.'); cargar(Ejercicios.CORPUS[0]); return;
    }
    let entradas = null;
    try { entradas = await leerBanco(); } catch (e) {
      avisoSinBanco(e);
      cargar(Ejercicios.CORPUS[0]); return;
    }
    // ¿Dejó esta misma ficha a medias? Entonces se continúa en vez de empezar de cero
    const vuelta = reanudarFicha(texto, entradas);
    if (vuelta) {
      estado.ficha = vuelta;
      aviso('Continúas la ficha que dejaste a medias: vas por el ejercicio '
        + (vuelta.k + 1) + ' de ' + vuelta.lista.length + '.', 9000);
      cargar(Banco.ejercicio(vuelta.lista[vuelta.k], vuelta.filtro, vuelta.k));
      if (estado.intento) aviso('Continúas la ficha que dejaste a medias. El ejercicio ' + (vuelta.k + 1)
        + ' ya lo habías comprobado: tu primer intento se conserva.', 9000);
      return;
    }
    const lista = Banco.elegir(entradas, filtro, await Puente.vistos(Ejercicios.modo(filtro)));
    if (!lista.length) {
      /* Al alumno solo se le sirven fragmentos CERRADOS (decisión 182). Si la ficha se
         queda vacía, casi siempre es eso: los que cumplen el filtro están aún sin revisar. */
      aviso('En el banco no hay todavía ningún ejercicio revisado que cumpla lo que pide esta ficha. '
        + 'Díselo a tu profesor: los ejercicios se publican cuando él los da por buenos.', 12000);
      cargar(Ejercicios.CORPUS[0]); return;
    }
    /* Cuántos ejercicios tiene la ficha: lo necesita el cupo de la armadura ajena
       (decisión 190), que reparte entre el 25 % y el 75 % de los sitios. */
    filtro.nFicha = lista.length;
    estado.ficha = { filtro, lista, k: 0, marcador: [], hash: texto };
    /* LA LECCIÓN, EN CÓDIGO (visto al ejecutarlo, 12/12/2026). El título de la ficha lo
       escribe f.html en palabras —«Tema 7 · V7 en inversión»—, y de ahí no se puede sacar
       el código «A-7» que usan el listón y el cuaderno de calificaciones. El filtro sí lo
       trae, así que se guarda tal cual en la práctica. */
    const datos = datosDeFicha(texto, lista);
    Registro.iniciarPractica({ tipo: 'ficha', titulo: datos.titulo, modo: datos.modo, leccion: filtro.leccion || '', n: lista.length });
    Puente.abrir(datos);
    guardarFicha();
    cargar(Banco.ejercicio(lista[0], filtro, 0));
  }

  /* ---------- Reanudar una ficha a medias (decisión 64) ----------
     Con el envío condicionado a terminarla, una ficha de ocho ejercicios es un
     compromiso largo: si se cierra la pestaña, se va el ordenador o se acaba la clase,
     perderlo todo y tener que repetir los ocho sería injusto. Se guarda qué fragmentos
     le tocaron —no basta el filtro, porque los saca al azar— y por cuál iba. */
  const CLAVE_FICHA = 'armonizar.ficha';

  /* DE QUIÉN ES LA PRÁCTICA GUARDADA (18/12/2026). El navegador guarda dos cosas por
     separado: la ficha —qué fragmentos tocaron y por cuál se va— y la práctica —lo
     contestado, con su título y su fecha—. La ficha se guarda al abrirla; la práctica, al
     primer «Comprobar». Entre lo uno y lo otro, la práctica guardada es todavía LA ANTERIOR,
     de otra ficha o de otra vuelta de la misma. Si en ese rato la página se recargaba —un
     móvil lo hace solo al volver de otra aplicación, o se escanea el QR otra vez—, la ficha
     nueva se quedaba con la práctica vieja: «Continúas la ficha que dejaste a medias», y al
     terminar el formulario decía «Tema 8 · Armonización de bajo», del día 9, en una ficha de
     análisis del tema 7 (lo vio Diego en el envío de una alumna). Y repitiendo la misma
     ficha, la segunda vuelta podía arrastrar la primera entera.
     El arreglo: la ficha guardada apunta a SU práctica por la hora exacta en que empezó, que
     no se repite, y solo se retoma si las dos coinciden. */
  function marcaDePractica() {
    try { const r = Registro.resumen(); return (r && r.fecha) || ''; } catch (e) { return ''; }
  }
  function esLaPracticaDe(g, p, lista) {
    if (g.practica) return p.inicio === g.practica;
    /* Guardado por una versión anterior, sin marca: vale si los ejercicios ya hechos son,
       uno por uno y en orden, los primeros fragmentos de esta ficha. Así quien tenía una
       ficha a medias al llegar el arreglo no la pierde. */
    return p.ejercicios.every((x, i) => !!x && !!lista[i] && x.id === lista[i].id);
  }

  function guardarFicha() {
    const f = estado.ficha;
    if (!f || !f.hash) return;
    try {
      localStorage.setItem(CLAVE_FICHA, JSON.stringify({
        hash: f.hash, ids: f.lista.map(e => e.id), k: f.k, marcador: f.marcador,
        practica: marcaDePractica(), pasada: Puente.id()
      }));
    } catch (e) { /* sin almacenamiento: no se podrá reanudar, y no pasa nada */ }
  }

  function reanudarFicha(texto, entradas) {
    let g = null;
    try { const t = localStorage.getItem(CLAVE_FICHA); g = t ? JSON.parse(t) : null; } catch (e) { return null; }
    if (!g || g.hash !== texto || !Array.isArray(g.ids) || !g.ids.length) return null;
    // Los mismos fragmentos, en el mismo orden. Si el banco cambió y falta alguno, se empieza de nuevo
    const porId = new Map(entradas.map(e => [e.id, e]));
    const lista = g.ids.map(id => porId.get(id));
    if (!lista.every(Boolean)) return null;
    // Si alguno se ha reabierto desde que empezó la ficha, se empieza de nuevo (decisión 182)
    if (!lista.every(e => Banco.estaCerrada(e))) return null;
    const p = Registro.recuperar();
    if (!p || p.tipo !== 'ficha' || !Array.isArray(p.ejercicios)) return null;
    // La práctica guardada puede ser de otra ficha, o de otra vuelta de esta: entonces no se retoma
    if (!esLaPracticaDe(g, p, lista)) return null;
    const k = p.ejercicios.length;
    const comprobado = !!p.aMedias && p.aMedias.k === k + 1;
    if (k >= lista.length || (k <= 0 && !comprobado)) return null;   // terminada, o sin nada hecho
    // Y tiene que ser de quien está dentro: en un ordenador compartido puede ser de otro alumno
    if (!Puente.retomar(g.pasada, datosDeFicha(texto, lista),
      { ejercicio: k + 1, segundos: ((p.reloj && p.reloj.ms) || 0) / 1000 })) return null;
    Registro.restaurar(p);
    const filtro = Banco.decodificar(texto);
    filtro.nFicha = lista.length;                      // el cupo de la armadura ajena (190)
    return { filtro, lista, k, marcador: (g.marcador || []).slice(0, k), hash: texto };
  }

  /* Aquí estuvo `reiniciar()`, que recargaba el ejercicio en blanco. Fuera con su botón
     (decisión 225): los alumnos lo pulsaban sin querer y perdían el ejercicio entero. */

  function siguiente() {
    const lista = Ejercicios.CORPUS;
    const i = lista.findIndex(e => e.id === estado.ejercicio.id);
    const sig = lista[(i + 1) % lista.length];
    location.hash = 'ej=' + sig.id;
  }


  function aviso(txt, ms = 4000) {
    const a = $('#aviso');
    a.textContent = txt;
    a.hidden = false;
    clearTimeout(aviso.t);
    aviso.t = setTimeout(() => { a.hidden = true; }, ms);
  }

  /* ---------- Teclado: flechas para moverse, números para elegir en la paleta activa,
     retroceso para borrar, Esc para parar el sonido ---------- */
  document.addEventListener('keydown', ev => {
    if (ev.target.tagName === 'SELECT' || ev.target.tagName === 'INPUT' || ev.target.tagName === 'TEXTAREA') return;
    if (ev.key === 'Escape') { parar(); return; }
    if (estado.corregido || ev.ctrlKey || ev.metaKey || ev.altKey) return;
    const n = estado.respuestas.length;
    // Filas de casillas de la nota activa, de arriba abajo (la de tonalidad solo si se edita)
    // La nota 0 también llega a su casilla de tonalidad con las flechas (decisión 197)
    const filas = camposVisuales(estado.activa).concat(tonalidadEditable() ? ['tonalidad'] : []);
    const pos = Math.max(0, filas.indexOf(estado.campo));
    if (ev.key === 'ArrowRight') { estado.activa = (estado.activa + 1) % n; if (!camposDe(estado.activa).concat(['tonalidad']).includes(estado.campo)) estado.campo = campoInicial(estado.activa); pintar(); }
    else if (ev.key === 'ArrowLeft') { estado.activa = (estado.activa - 1 + n) % n; if (!camposDe(estado.activa).concat(['tonalidad']).includes(estado.campo)) estado.campo = campoInicial(estado.activa); pintar(); }
    else if (ev.key === 'ArrowDown') { if (pos < filas.length - 1) { estado.campo = filas[pos + 1]; pintar(); } }
    else if (ev.key === 'ArrowUp') { if (pos > 0) { estado.campo = filas[pos - 1]; pintar(); } }
    else if (/^[0-9]$/.test(ev.key)) {
      // El número pequeño de cada tecla de la paleta activa (cifra, grado o tonalidad)
      /* `funcion2` —la segunda lectura del pivote— faltaba en esta lista (Diego, 28/9/2026):
         con el foco ahí, el número iba a parar a la paleta de cifrados y el recorrido se
         quedaba dando vueltas entre el cifrado y la función. */
      const paleta = estado.campo === 'tonalidad' ? '#paleta-tonalidades'
        : (estado.campo === 'funcion' || estado.campo === 'funcion2') && estado.modoFun === 'pedir' ? '#paleta-funciones'
        : (estado.campo === 'romano' || estado.campo === 'romano2') && pideGrado() ? '#paleta-romanos' : '#paleta';
      const b = document.querySelector(paleta + ' .tecla[data-atajo="' + ev.key + '"]');
      if (b) { ev.preventDefault(); b.click(); }
    }
    else if (ev.key === 'Backspace' || ev.key === 'Delete') { ev.preventDefault(); borrar(); }
  });

  /* ---------- Arranque ---------- */
  function rellenarSelector() {
    const sel = $('#selector');
    Ejercicios.colecciones().forEach(col => {
      const og = document.createElement('optgroup');
      og.label = col;
      Ejercicios.CORPUS.filter(e => e.coleccion === col).forEach(e => {
        const o = document.createElement('option');
        o.value = e.id; o.textContent = e.titulo;
        og.appendChild(o);
      });
      sel.appendChild(og);
    });
    sel.addEventListener('change', () => { location.hash = 'ej=' + sel.value; });
  }

  document.addEventListener('DOMContentLoaded', async () => {
    /* Lo primero, la cuenta: al volver de entrar con Google, la ficha no está en la dirección
       hasta que esto termina. */
    await Puente.preparar({ repartida: trabajoEnLaDireccion });
    if (typeof Version !== 'undefined') { Version.cuando(nadaQuePerder); if (Version.revisar()) return; }
    rellenarSelector();
    if ($('#btn-estructuras')) $('#btn-estructuras').addEventListener('click', abrirEstructuras);
    if ($('#btn-cifrados')) $('#btn-cifrados').addEventListener('click', abrirCifrados);
    $('#btn-corregir').addEventListener('click', corregir);
    $('#btn-siguiente').addEventListener('click', siguiente);
    $('#ver-grados').addEventListener('change', ev => { estado.verGrados = ev.target.checked; pintar(); });
    $('#sonar').addEventListener('change', ev => { estado.sonar = ev.target.checked; Puente.control('sonar_al_elegir', estado.sonar); });
    /* La voz: la casilla solo aparece si el navegador tiene sintetizador, y se recuerda.
       No se enciende sola: en el iPhone y en el iPad la voz solo arranca después de que el
       alumno toque algo, y de todos modos empezar a hablar sin que nadie lo haya pedido
       asusta más que ayuda. */
    if (Voz.hay()) {
      try { estado.leerErrores = localStorage.getItem('armonizar.voz') === '1'; } catch (e) { /* sin almacenamiento */ }
    }
    document.querySelectorAll('#posicion-control .segmentos button').forEach(b => b.addEventListener('click', () => { estado.rotacion = Number(b.dataset.pos); Puente.control('posicion', estado.rotacion); pintar(); }));
    // Instrumento: lista, elección guardada y aviso de carga
    const selInst = $('#instrumento');
    /* EL MENÚ, AGRUPADO (Diego, 15/10/2026). Con trece instrumentaciones, la lista plana no
       decía de qué familia era cada una. Los grupos los da `Sonido.GRUPOS` y cada instrumento
       dice el suyo; si alguno viniera sin grupo, va al final, suelto, para que no desaparezca
       del menú por un dato que falte. */
    const porGrupo = gr => Sonido.INSTRUMENTOS.filter(x => x.grupo === gr);
    const opcion = x => { const o = document.createElement('option'); o.value = x.id; o.textContent = x.nombre; return o; };
    (Sonido.GRUPOS || []).forEach(gr => {
      const dentro = porGrupo(gr);
      if (!dentro.length) return;
      const og = document.createElement('optgroup');
      og.label = gr;
      dentro.forEach(x => og.appendChild(opcion(x)));
      selInst.appendChild(og);
    });
    Sonido.INSTRUMENTOS.filter(x => !(Sonido.GRUPOS || []).includes(x.grupo)).forEach(x => selInst.appendChild(opcion(x)));
    try { const g = localStorage.getItem('armonizar.instrumento'); if (g && Sonido.INSTRUMENTOS.some(x => x.id === g)) Sonido.elegirInstrumento(g); } catch (e) { /* sin almacenamiento */ }
    selInst.value = Sonido.instrumentoActual();
    selInst.addEventListener('change', () => {
      Sonido.parar(); marcarSonando(null); $('#btn-parar').hidden = true;
      Sonido.elegirInstrumento(selInst.value);
      try { localStorage.setItem('armonizar.instrumento', selInst.value); } catch (e) { /* nada */ }
      Puente.control('instrumento', selInst.value);
    });
    /* EL ⓘ: QUÉ INSTRUMENTOS SUENAN (decisión 253, Diego 15/10/2026: «¿cómo se podría hacer
       explícito al estudiante qué instrumentos están sonando?»). El texto lo escribe
       `Sonido.describir`, que lo saca de las capas con las que suena de verdad cada
       instrumentación; aquí solo se dibuja. Se cierra al pulsar fuera, con Esc y al cambiar
       de instrumentación. */
    const btnInst = $('#btn-instrumentos'), cajaInst = $('#caja-instrumentos');
    let verTodas = false;
    function pintarInstrumentos() {
      if (!cajaInst) return;
      const d = Sonido.describir(Sonido.instrumentoActual());
      cajaInst.textContent = '';
      if (!d) { cajaInst.textContent = 'No hay datos de esta instrumentación.'; return; }
      const h = document.createElement('h3'); h.textContent = d.nombre; cajaInst.appendChild(h);
      if (d.lineas.length) {
        const ul = document.createElement('ul');
        d.lineas.forEach(l => {
          const li = document.createElement('li');
          const b = document.createElement('strong'); b.textContent = l.instrumento; li.appendChild(b);
          const v = document.createElement('span'); v.className = 'voz'; v.textContent = ' — ' + l.voces; li.appendChild(v);
          ul.appendChild(li);
        });
        cajaInst.appendChild(ul);
      }
      if (d.nota) { const p = document.createElement('p'); p.className = 'nota-estilo'; p.textContent = d.nota; cajaInst.appendChild(p); }
      const pie = document.createElement('p'); pie.className = 'todas';
      const enlace = document.createElement('button');
      enlace.type = 'button';
      enlace.textContent = verTodas ? 'Ocultar las demás' : 'Ver todas las instrumentaciones';
      enlace.addEventListener('click', () => { verTodas = !verTodas; pintarInstrumentos(); });
      pie.appendChild(enlace); cajaInst.appendChild(pie);
      if (verTodas) {
        const caja = document.createElement('div'); caja.className = 'lista-todas';
        (Sonido.GRUPOS || []).forEach(gr => {
          const dentro = Sonido.INSTRUMENTOS.filter(x => x.grupo === gr);
          if (!dentro.length) return;
          const t = document.createElement('p'); t.style.margin = '6px 0 2px';
          const st = document.createElement('strong'); st.textContent = gr; t.appendChild(st); caja.appendChild(t);
          const ul = document.createElement('ul');
          dentro.forEach(x => {
            const o = Sonido.describir(x.id);
            const li = document.createElement('li');
            li.textContent = x.nombre + (o && o.lineas.length ? ': ' + o.lineas.map(l => l.instrumento).join(', ') : '');
            ul.appendChild(li);
          });
          caja.appendChild(ul);
        });
        cajaInst.appendChild(caja);
      }
    }
    function abrirInstrumentos(abrir) {
      if (!btnInst || !cajaInst) return;
      const v = abrir === undefined ? cajaInst.hidden : abrir;
      if (v) pintarInstrumentos();
      cajaInst.hidden = !v;
      btnInst.setAttribute('aria-expanded', v ? 'true' : 'false');
    }
    if (btnInst) {
      btnInst.addEventListener('click', ev => { ev.preventDefault(); ev.stopPropagation(); abrirInstrumentos(); });
      document.addEventListener('click', ev => {
        if (cajaInst.hidden) return;
        if (!cajaInst.contains(ev.target) && ev.target !== btnInst) abrirInstrumentos(false);
      });
      document.addEventListener('keydown', ev => { if (ev.key === 'Escape' && !cajaInst.hidden) abrirInstrumentos(false); });
      selInst.addEventListener('change', () => { verTodas = false; if (!cajaInst.hidden) pintarInstrumentos(); });
    }

    // Indicador de carga del instrumento: solo si tarda más de medio segundo, y sin desplazar nada
    let avisoCarga = null;
    Sonido.alCargar = (id, listo) => {
      const e = $('#instrumento-estado');
      clearTimeout(avisoCarga);
      if (!listo) avisoCarga = setTimeout(() => { e.textContent = 'cargando ' + (Sonido.INSTRUMENTOS.find(x => x.id === id) || {}).nombre + '…'; e.hidden = false; }, 500);
      else e.hidden = true;
    };
    // El audio del navegador solo arranca tras un gesto del usuario: se prepara en el primero
    // (y se precarga el instrumento elegido)
    ['pointerdown', 'keydown', 'touchstart'].forEach(ev => document.addEventListener(ev, () => Sonido.desbloquear(), { once: true, passive: true }));
    $('#btn-cadencia').addEventListener('click', escucharCadencia);
    $('#btn-propuesta').addEventListener('click', escucharPropuesta);
    /* La grabación de la obra, desde la barra: suenan los mismos compases que «El fragmento»
       del panel, sin abrirlo (Diego, 9/10/2026). Mientras suena se ve «■ Parar», que es el
       único sitio desde donde detenerla con el panel cerrado. */
    const bOrig = $('#btn-original');
    if (bOrig) bOrig.addEventListener('click', () => { if (typeof Escucha !== 'undefined') Escucha.sonarFragmento(); });
    if (typeof Escucha !== 'undefined' && Escucha.anotarEstado) {
      Escucha.anotarEstado(suena => { if (suena) { Puente.escucha('grabacion'); $('#btn-parar').hidden = false; } else if (!Sonido.enCurso()) $('#btn-parar').hidden = true; });
    }
    $('#btn-mio').addEventListener('click', escucharMio);
    $('#btn-parar').addEventListener('click', parar);
    const inicial = new URLSearchParams(location.hash.replace(/^#/, ''));
    estado.libre = !inicial.has('e') && !inicial.has('ej') && !inicial.has('f');
    /* ---- Los enlaces de la banda oscura, fuera cuando el enlace trae trabajo (decisión 225)
       En una ficha —o en un ejercicio que viene en la dirección— los tres enlaces no llevan
       al alumno donde él cree: «Ejercicio» no devuelve a SU ejercicio, sino a la práctica
       libre, y los otros dos abandonan la página y se llevan por delante lo escrito. Las
       estructuras y el cuadro de cifrados ya tienen sus botones, que abren una ventana
       aparte sin perder nada. En la práctica libre los enlaces se quedan: allí son la única
       manera de moverse y no hay ficha que perder (Diego, 3/10/2026). */
    if (!estado.libre) document.querySelectorAll('.barra-app a').forEach(a => { a.hidden = true; });
    ajustarCompacto();
    window.addEventListener('resize', ajustarCompacto);
    // En pantalla estrecha el enunciado va recortado; pulsarlo lo despliega
    $('#instruccion').addEventListener('click', () => { if (compacto()) $('#instruccion').classList.toggle('desplegada'); });
    // Ventana baja (móvil en horizontal): plegar y desplegar las filas de referencia.
    // Al desplegarlas la partitura baja, así que se vuelve a enfocar la casilla activa.
    $('#btn-datos').addEventListener('click', () => {
      const abierto = document.body.classList.toggle('datos-abiertos');
      const b = $('#btn-datos');
      b.setAttribute('aria-expanded', abierto ? 'true' : 'false');
      b.textContent = 'Fundamentales y cifrados ' + (abierto ? '▴' : '▾');
      enfocarActiva();
    });
    window.addEventListener('hashchange', () => { if (!estado.ficha) cargarDesdeURL(); });
    if (inicial.has('f') && typeof Banco !== 'undefined') iniciarFicha(inicial.get('f'));
    else cargarDesdeURL();
  });

})();

/* =====================================================================
   LA VERSIÓN DEL PIE, LEÍDA DEL PROPIO SELLO  (decisión 207, 30/9/2026)

   Estaba escrita A MANO en el HTML, en un <span id="version">, y el sello
   `?v=…` que se cambia en cada despliegue va en los <script> y <link>: dos
   sitios distintos para el mismo dato. El resultado fue que el pie se quedó
   anclado en `20261001-1605` mientras el código cambiaba diez veces, Diego
   lo leyó como «la web no se actualiza» y estuvimos una hora buscando en
   GitHub Pages un problema que no existía.

   Ahora el pie no puede mentir: sale del `?v=` con el que el navegador ha
   pedido este mismo archivo. Un solo dato, un solo sitio.
   ===================================================================== */
(function () {
  try {
    const caja = document.getElementById('version');
    if (!caja) return;
    const m = [...document.querySelectorAll('script[src*="v="], link[href*="v="]')]
      .map(x => String(x.src || x.href).match(/[?&]v=([0-9][0-9-]*)/))
      .find(Boolean);
    if (m) caja.textContent = caja.textContent.replace(/\d{8}-\d{4}/, m[1]);
  } catch (e) { /* si algo falla, se queda lo que ponga el HTML */ }
})();
