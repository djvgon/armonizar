/* =====================================================================
   puente.js — Entrar con la cuenta del centro y que lo hecho se guarde solo.

   Es lo único de Armonizar que habla con la pieza común del registro, que vive en otro
   repositorio (`djvgon/puente-de-mando`, carpeta `pieza/`, con su LEEME.md). La pieza no
   sabe nada de armonía; este archivo sabe qué hay que contarle de una ficha.

   Tres reglas:
     · LA PRÁCTICA NO SE ESTROPEA NUNCA. Si la pieza no carga o falla, se practica igual,
       sin guardar y diciéndolo. Ninguna función de aquí lanza un error ni hace esperar,
       salvo `preparar`, que tiene un tope.
     · NUNCA UN NOMBRE NI UN CORREO. La actividad viaja con el código de cada alumno, y
       quién es lo sabe solo la base de datos.
     · POR DÓNDE VA LA FICHA LO GUARDA ARMONIZAR (`armonizar.ficha`), no la pieza. Aquí solo
       se sabe cuál es la pasada: su identificador, que se guarda junto a la ficha.

   Uso:
     await Puente.preparar({ repartida })   · antes de leer la dirección de la página
     Puente.abrir({ … })                    · empieza una pasada
     Puente.retomar(id, { … })              · tras recargar; false si no se puede seguir
     Puente.foto / suceso / terminar        · cada Comprobar, cada ayuda o escucha, el final
     Puente.liston()                        · el mínimo del alumno; null si no tiene o no se sabe
   ===================================================================== */

window.Puente = (() => {

  // La misma web que Armonizar: djvgon.github.io/puente-de-mando. El número es la versión.
  const PIEZA = new URL('../puente-de-mando/pieza/1.0.0/puente.js', location.href).href;
  const ESPERA_MS = 8000;
  const ASPECTO = { aspecto: 'armonizar' };   // los colores de la casa, y el nombre recogido en un círculo

  /* Lo que ha cambiado, contado en la entrada de las fichas (Diego, 29/12/2026). Pasado ese día deja
     de salir solo: no hay que tocar nada. */
  const NOVEDAD = { hasta: '2027-01-17',
    texto: 'tus fichas se guardan solas. Ya no hay que enviar nada.',
    guia: 'sigue estos tres pasos:',
    pasos: ['Escribe tu correo de estudiante.', 'Recibes un código en ese correo.', 'Con el código, accedes a la ficha.'] };

  let puente = null;       // la pieza, o null si no ha cargado
  let abrirla = null;      // cómo se abre la pasada de ahora: en la práctica libre, al primer uso
  let pasada = null;       // la pasada en curso
  let ficha = null;        // de qué ficha es, para pedir su listón
  let minimo;              // el listón: sin definir mientras no se sabe; null si no tiene
  let ejercicio = null;    // el ejercicio que hay delante, contando desde 1
  let controles = null;    // los que tenía puestos al empezar, mientras no se hayan apuntado
  let final = null;        // cómo acabó la pasada: 'bien', o por qué no se pudo dar por terminada
  let apartadosAntes = 0;  // lo rechazado que ya había en este aparato antes de esta pasada

  // Una ficha que se sigue sin cuenta: hay pasada, pero no lleva a ninguna parte
  const SIN_CUENTA = { id: null, foto() {}, suceso() {}, terminar: () => ({ guardada: false }) };

  const caja = id => document.getElementById(id);
  const segundos = () => { try { return Registro.resumen().segundos; } catch (e) { return 0; } };

  function recuadro(texto, boton, alPulsar) {
    const c = caja('puente-aviso');
    if (!c) return;
    c.textContent = '';
    c.hidden = !texto;
    if (!texto) return;
    const p = document.createElement('p'); p.textContent = texto; c.appendChild(p);
    if (!boton) return;
    const b = document.createElement('button');
    b.type = 'button'; b.textContent = boton; b.addEventListener('click', alPulsar);
    c.appendChild(b);
  }

  /* Carga la pieza y, si la ficha es repartida, espera a que el alumno entre. Hasta que
     vuelve no se puede leer la dirección de la página: al venir de Google, la ficha que
     llevaba la repone la pieza. */
  async function preparar({ repartida }) {
    // El nombre que guardaba el informe de antes: ya no hace falta, y el ordenador puede ser compartido
    try { localStorage.removeItem('armonizar.alumno'); } catch (e) { /* sin almacenamiento */ }
    document.body.classList.add('sin-entrar');
    recuadro('Un momento…');
    try {
      const { crearPuente } = await Promise.race([import(PIEZA),
        new Promise((_, mal) => setTimeout(() => mal(new Error('tarda demasiado')), ESPERA_MS))]);
      puente = await crearPuente({ aplicacion: 'armonizar', version: Version.propia || 'sin-version', formatos: { foto: 2 } });
    } catch (e) { console.error('Puente:', e); puente = null; }
    recuadro('');
    if (!puente) {
      recuadro('Ahora mismo no se puede entrar con tu cuenta: lo que practiques no se guarda.',
        'Volver a intentarlo', () => location.reload());
    } else {
      puente.ponerBarra(caja('puente-barra'), ASPECTO);
      if (repartida()) {
        document.body.classList.add('en-la-puerta');      // sin menú, como dentro de la ficha
        await puente.ponerPuerta(caja('puente-puerta'), { ...ASPECTO, novedad: NOVEDAD });
        document.body.classList.remove('en-la-puerta');
      }
      puente.alCambiar(haCambiado);
      puente.alCambiar(refrescar);
    }
    document.body.classList.remove('sin-entrar');
  }

  /* Ha entrado o ha salido alguien con la página abierta. Lo de una persona no se queda
     delante de otra: se recarga, y la recarga ya decide (la puerta, o una ficha nueva). */
  function haCambiado(e) {
    const por = pasada && pasada.id ? pasada.impedimento : null;
    if (por === 'nadie_dentro' || por === 'otra_persona') { location.reload(); return; }
    /* Al revés no se recarga: la entrada puede volver sola a mitad de una ficha empezada sin
       cuenta, y se llevaría por delante lo hecho. Se dice, y decide el alumno. */
    if (pasada && !pasada.id && e.alumno) {
      recuadro('Ya has entrado, pero esto lo empezaste sin tu cuenta y no se guarda.',
        'Empezar de nuevo y guardarlo', () => location.reload());
    }
  }

  /* QUÉ PASA CON LO QUE SE ACABA DE TERMINAR, para la pantalla final. Se dice lo que de verdad ha
     pasado (Diego, 22/12/2026: «Me parece bien que digan la verdad en cada caso»). Las palabras son
     las suyas (24/12/2026): se nombra lo que se guarda, la ficha o los resultados. La última, para lo
     raro —sesión caducada, navegador que no deja guardar, algo rechazado—, manda al aviso de la barra,
     que es quien lo explica. En la práctica libre no hay ficha, y se dice «ejercicio». */
  const enLaBarra = () => 'Tus resultados en ' + (ficha ? 'esta ficha' : 'este ejercicio') + ' todavía no están guardados: mira el aviso de arriba.';
  const guardada = () => (ficha ? 'Ficha guardada' : 'Ejercicio guardado') + ': no tienes que enviar nada.';
  function comoQueda() {
    if (!pasada || !pasada.id) {
      if (puente && puente.estado.profesor) return 'Has entrado como profesor: esta práctica no se guarda.';
      return 'Esta práctica no se guarda, porque la empezaste sin entrar con tu cuenta.';
    }
    if (final === 'ficha_terminada') return 'Esta ficha ya la terminaste en otra pestaña: lo de esta no se ha guardado.';
    const e = puente.estado;
    if ((final && final !== 'bien') || e.apartados > apartadosAntes) return enLaBarra();
    return { al_dia: guardada(),
      guardando: 'Guardando tus resultados… No cierres todavía.',
      sin_conexion: 'Sin conexión: tus resultados se enviarán cuando vuelvas a abrir Armonizar en este mismo dispositivo.' }[e.guardado] || enLaBarra();
  }
  // La pantalla final se queda delante mientras se envía: el texto cambia solo.
  function refrescar() {
    const p = document.querySelector('[data-como-queda]'), t = comoQueda();
    if (!p || p.textContent === t) return;
    p.textContent = t;
    p.dataset.comoQueda = t === guardada() ? '' : 'falta';
  }

  const deAhora = () => {
    if (!pasada && abrirla) { pasada = abrirla(); abrirla = null; anunciar(); }
    return pasada;
  };

  // Con qué controles de escucha empieza el ejercicio que hay delante
  function anunciar() {
    if (!pasada || !controles) return;
    const c = controles;
    controles = null;
    suceso('ejercicio', { controles: c });
  }

  /* datos: { tipo:'ficha'|'ejercicio', repartida, modo, titulo, lecciones, filtro, fragmentos }
     `modo` es el de dentro ('cifrar'); el nombre que lee el profesor lo pone Envio. */
  function abrir(datos) {
    pasada = null; abrirla = null; ejercicio = null; controles = null; ficha = null; final = null;
    if (!puente) return;
    apartadosAntes = puente.estado.apartados;
    const d = Object.assign({}, datos, { modo: Envio.nombreDeModo(datos.modo) });
    abrirla = () => puente.abrirFicha(d);
    /* Un ejercicio suelto se abre al primer uso: en la práctica libre se pasa por muchos sin
       hacerlos, y cada uno dejaría una pasada vacía en la vista del profesor. */
    if (d.tipo === 'ficha') { ficha = d; deAhora(); pedirListon(); }
  }

  /* Lo tiene el profesor en su hoja, por curso, modo y tema; aquí no hay ninguna copia. Con
     varios temas mezclados vale el general. Si no hay conexión, se vuelve a pedir en el
     ejercicio siguiente. */
  function pedirListon() {
    if (!puente || !ficha || minimo !== undefined) return;
    puente.liston(ficha.modo, ficha.lecciones.length === 1 ? ficha.lecciones[0] : null)
      .then(x => { minimo = x; }, () => {});
  }

  /* ¿Se puede seguir con la ficha guardada en este aparato? No, si es de otra persona o si se
     empezó sin cuenta y ahora hay un alumno dentro: entonces se empieza otra. */
  function retomar(id, datos, donde) {
    if (!id) {
      if (puente && puente.estado.alumno) return false;
      pasada = SIN_CUENTA; abrirla = null;
      return true;
    }
    const vuelta = puente ? puente.retomarFicha(id, donde) : null;
    if (!vuelta) return false;
    pasada = vuelta; abrirla = null; final = null; apartadosAntes = puente.estado.apartados;
    ficha = Object.assign({}, datos, { modo: Envio.nombreDeModo(datos.modo) });
    pedirListon();
    return true;
  }

  function suceso(tipo, datos) {
    if (!deAhora()) return;
    pasada.suceso(tipo, { ejercicio, segundos: segundos(), datos: datos || {} });
  }

  return {
    preparar, abrir, retomar, suceso,
    id: () => (pasada && pasada.id) || null,
    guardada: () => !!(pasada && pasada.id),

    // El renglón de la pantalla final, que se pone al día solo mientras se envía
    renglonFinal: () => '<p class="ayuda-informe" data-como-queda="' + (!pasada || !pasada.id || comoQueda() === guardada() ? '' : 'falta')
      + '" role="status">' + comoQueda() + '</p>',
    liston: () => (typeof minimo === 'number' ? minimo : null),

    // Un ejercicio delante, con los controles de escucha que tiene puestos al empezar
    presentar(k, puestos) { ejercicio = k; controles = puestos; anunciar(); pedirListon(); },
    foto(aciertos, total, datos) {
      if (deAhora()) pasada.foto({ ejercicio, segundos: segundos(), aciertos, total, datos });
    },
    ayuda: cual => suceso('ayuda', { cual }),
    escucha: (cual, instrumento) => suceso('escucha', instrumento ? { cual, instrumento } : { cual }),
    control: (cual, valor) => suceso('control', { cual, valor }),
    solucion: () => suceso('solucion'),

    // Los valores de la fila, los mismos que rellenaban el formulario. `r` es Registro.resumen()
    terminar(r) {
      if (!r || !r.completa || !deAhora()) return;
      const x = pasada.terminar({ valores: Envio.valores(r) });
      ejercicio = null;
      // Si se vuelve a pedir lo mismo en esta página, vale lo que se contestó la primera vez
      if (final !== 'bien') final = x.guardada ? 'bien' : x.por;
      if (!x.guardada && pasada.id && x.por !== 'ficha_terminada') puente.apuntarError('terminar: ' + x.por);
    }
  };
})();
