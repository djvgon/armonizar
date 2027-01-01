# Bitácora

Dónde vamos, qué queda y qué está esperando a alguien. Se actualiza **al final de
cada sesión de trabajo**, antes de entregar.

Aquí no van las decisiones: esas viven en `ESPECIFICACION.md`, numeradas (1 … 84),
y no se repiten. Aquí va lo demás: lo que está a medias, lo que has propuesto y
todavía no hemos hecho, y lo que no puedo hacer yo porque depende de ti.

---

## Estado a 12 de diciembre de 2026

- **SIN SUBIR: la pantalla final de la ficha, con el listón y el dragón.** Tocados:
  `js/app.js`, `js/registro.js`, `js/envio.js`, `css/estilo.css`, `envio.json` y el `?v=`
  de las páginas, que pasa a `20261212-1320`. Nuevos: `img/dragon-1..4.png`.
  - Al terminar la ficha, lo primero que se ve es **el dragón**, no la nota: engorda según
    la realización se acerca al listón y revienta al superarlo. Debajo, la lección y los
    ejercicios con su punto de color; después, **las dos fórmulas que más se han fallado**,
    con el cifrado en alto (`I⁶ – V⁺⁴ – I⁶`) y un botón «Ver por qué»; y al final, en
    pequeño, la nota.
  - **El botón de enviar al profesor solo aparece al superar el listón** (`envio.json`,
    apartado `listones`). Es la norma de clase, que hasta ahora era verbal y la aplicación
    no hacía cumplir. Sin listón configurado, se envía como siempre.
  - Fuera el campo del nombre, «Copiar el informe» y «Descargar el detalle».
  - **Dos fallos que solo aparecieron al ejecutarla**: la práctica no guardaba el código de
    la lección (`A-7`), y el listón se buscaba con el nombre interno del modo
    (`armonizar`) contra una clave escrita en corto (`bajo`), de modo que **no se encontraba
    nunca y la puerta se quedaba abierta sin que se notase**. Arreglados: ahora la lección
    viaja en la práctica y el listón se busca por los tres nombres —el interno, el corto y
    el de la hoja de Diego—, sin tildes ni mayúsculas.
  - Comprobado con una ficha real de A-7 terminada entera en el navegador, con los cuatro
    estados del dragón, y con las 11 comprobaciones de `probar-formulas.js`. Sin errores de
    página.
  - **Falta**: que «Ver por qué» suene la fórmula, enseñe la partitura y señale el fallo
    —hoy solo escribe las funciones (`T – D – T`)—, y el botón de «hazle saber al profesor
    que has practicado».
  - **Pendiente de ti**: publicar.

## Estado a 15 de octubre de 2026

- **SIN SUBIR: el apunte del retardo, en dos renglones y debajo de su rótulo**, decisión
  **267** (`js/reja.js`, `js/contrapunto.js`). Lo que pediste de «Ver la solución»: el
  «(se vuelve disonante con respecto a la nota real)» va ahora en dos renglones, centrado
  con «nota retardada» y **debajo** de ella, vaya la retardada en la voz de arriba o en la
  de abajo —antes, en la de abajo, salía encima—. 154 comprobaciones.

- **SIN SUBIR: la Co-1 ya se llama como tu cuaderno, y la cadena puede darse por cualquiera
  de las dos voces**, decisión **266**. Tocados: `js/banco.js`, `js/cadenas.js`,
  `js/contrapunto.js`, `js/configurador.js` y `configurar.html`.
  - La lección es **«Unidad 2 · Retardos (a 2 voces)»**, y debajo, entre paréntesis, el
    nombre del cuadernillo. El «(a 2 voces)» está porque de esa Unidad 2 la aplicación solo
    hace, de momento, el 7–6 y el bajo ligado a dos voces.
  - El enunciado de la cadena es el que elegiste: «Realiza la voz superior sobre este bajo:
    3 retardos 7–6 encadenados y una cadencia compuesta al final.»
  - **En el configurador, con «Cadena de retardos», hay un mando nuevo: «Qué voz se da»** —al
    azar, la inferior o la superior—. Con la superior dada, el alumno escribe el bajo y el
    enunciado cambia solo.
  - 28 comprobaciones nuevas (`probar-cadena-voz.js`).
  - **Pendiente de ti**: publicar, y después montar la ficha de Co5 y repartirla.

- **SIN SUBIR: la variante «5a» del tema 5**, decisión **265**. Tocados: `js/banco.js`,
  `js/app.js`, `js/configurador.js` y `configurar.html`. **El banco no se toca.**
  - En el configurador, con el tema 5 elegido sale una casilla, **«5a · primeros pasos:
    solo I y V (sin V7)»**. Con ella la ficha baja de **33 a 16 fragmentos** —los que se
    pueden armonizar entero con I y V— y el alumno no ve el V7 por ninguna parte: ni en la
    paleta, ni en el inventario de la ficha. Lee «Tema 5 · primeros pasos: I y V».
  - **Al cuaderno sigue llegando el tema 5**, como pediste. Si alguna vez quieres
    distinguirlas en los resultados, ponle a esa ficha un título propio: esa columna sí
    viaja.
  - **Y una cosa del banco que te toca a ti**: **A-5-33** —la Séptima de Beethoven,
    cc. 16–18— guarda el repertorio del paso 3 de otra lección (todas las inversiones, el
    II7, el VII6, el V/V), así que cuando cae en una ficha del tema 5 NORMAL el alumno
    recibe esa paleta entera y la ficha le anuncia «entran I, II, II7, IV, V, V7, VII».
    Con la variante no pasa. Se arregla en un clic: elige el tema 5, deja marcados en el
    paso 3 solo 5/3 y 7+, pulsa «Dar al tema 5 el repertorio del paso 3» y vuelve a subir
    el `banco.json`.
  - 36 comprobaciones (`probar-leccion-5a.js`).

- **SIN SUBIR: la cadena de retardos y la cadencia compuesta**, decisión **260**. Archivo
  nuevo: `js/cadenas.js`; tocados: `js/celulas.js` (la regla de la tónica), `js/reja.js`
  (varias barras y sistemas largos), `js/contrapunto.js` y `contrapunto.html`.
  - En la pantalla hay ahora un selector **«Ejercicio»**: célula suelta o cadena de retardos.
    En la cadena se da **el bajo entero** y el alumno escribe la voz superior, con sus
    ligaduras y todas las barras, acabando en cadencia compuesta (perfecta o imperfecta).
  - **La regla de la tónica rige también en las células sueltas**, en las consonancias, y el
    **suelo del registro sube a do3** —el segundo espacio de la clave de fa, que es la nota que
    describiste—: de 460 pasan a **193** las células que puede sacar una ficha, y las cadenas
    son **54**. De sobra para cualquier ficha, pero lo anoto porque cambia lo ya aprobado.
  - **El fondo de la casilla elegida ya no tapa el pentagrama** (Diego, 15/10): se dibuja lo
    primero de todo, y las líneas, las notas y las ligaduras quedan por encima.
  - **Una duda para ti, y no es menor**: a esa nota la llamaste **do2** y la aplicación la
    llama **do3**. He hecho caso a la posición en el pentagrama, que es inequívoca. Pero si tú
    lees las octavas una más baja que la aplicación, entonces habría que revisar los nombres
    que ven los alumnos en todas las pantallas —y los de tus propios ejemplos, «sol3»—.
  - 30 + 97 comprobaciones (`probar-cadenas.js` y `probar-pagina-contrapunto.js`).
  - **Pendiente de ti**: el enunciado de la cadena es mío —«Sobre este bajo, escribe la voz
    superior: una cadena de N retardos 7–6 que acabe en cadencia compuesta»—, y si quieres que
    la cadena tenga también sus dos niveles de dificultad (ahora no los tiene: con el bajo
    dado la respuesta es una sola).

- **SIN SUBIR: la reja de escritura y la corrección**, decisión **259**. Archivos:
  `js/contrapunto.js` (rehecho), `js/reja.js`, `contrapunto.html` y `css/estilo.css`.
  **El ejercicio ya se hace entero**: el alumno escribe la célula —flechas por grados, ♯/♮,
  ligar, barra— y «Comprobar» le dice, regla por regla, qué no cumple. Al acertar, suena.
  - En el nivel difícil la corrección acepta **cualquiera de los retardos que caben** sobre la
    nota dada **en la voz en que se la ve**: con la retardada arriba son dos, el 6–7–6 y el
    3–7–3; el 3–2–3 la pondría abajo y no es respuesta posible. Lo encontró la comprobación.
  - 78 comprobaciones en `probar-pagina-contrapunto.js`, una de ellas escribiendo la célula
    entera pulsando los mandos de verdad. Probado a 390 px: no desborda.
  - **Cómo llegar a ella**: hay un enlace **«Contrapunto» en la barra de arriba** de
    `index.html` y del configurador. Y, sin subir nada, se puede abrir con doble clic el
    archivo `contrapunto.html` de «1 WEB»: la pantalla no necesita servidor —las células se
    generan y las muestras de sonido se cargan como `<script>`—, de modo que escribir, corregir
    y oír funcionan desde el disco. Comprobado.
  - En el **configurador no sale nada todavía**, y es a propósito: su desplegable de tipos es
    el del BANCO, y el contrapunto no sale del banco. Su ficha se monta aparte y es lo
    siguiente.
  - **Del piloto quedan dos cosas**: la ficha desde el configurador (elegir tipos, tonos,
    dirección, nivel y cuántas, y sacar el enlace) y el **envío al cuaderno**, que pide una
    línea en la tabla `MODOS` del `.gs` y volver a implementar el cuaderno.

- **SIN SUBIR: el modo «Contrapunto» y la lección `Co-1`**, decisión **258**. Archivos
  nuevos: `contrapunto.html`, `js/contrapunto.js` y `js/reja.js`; tocados: `js/celulas.js`,
  `js/banco.js`, `js/ejercicios.js`, `js/configurador.js` y `css/estilo.css`. Es el primer
  paso de los seis del piloto; **ya se puede abrir y mirar**: `contrapunto.html`, sin nada en
  la dirección, es práctica libre —tipo, tonalidad, qué nota se da e instrumentación— y
  enseña una célula con su enunciado, su nota dada, su realización y su sonido.
  - (Lo de «todavía no se escribe» se quedó atrás el mismo día: ver la 259.)
  - El **▶ ya no tapa las notas** (Diego, 15/10): se colgaba de la línea superior del
    pentagrama y se le montaba encima a la célula cuando esta subía hasta ahí. Ahora el alto
    se mide sobre la tinta —plicas y ligaduras incluidas— y el botón tiene su banda propia por
    encima de todo. Comprobado en las 460 células de una ficha.
  - 68 + 59 comprobaciones en `3 PROYECTO/herramientas-contrapunto/`
    (`probar-modo-contrapunto.js`, sin navegador, y `probar-pagina-contrapunto.js`).

  **Lo que decidió Diego el 15/10, ya programado:**
  - **Uno o dos pentagramas, según quepa.** Las dos voces van juntas en un pentagrama cuando
    caben con dos líneas adicionales a lo sumo (442 de las 460 células de una ficha), con las
    plicas contrarias; cuando no, una voz por pentagrama.
  - **El registro de las fichas, do2–do5**: 460 células y ninguna pasa de dos líneas
    adicionales. La REGLA sigue siendo la suya, fa1–do5.
  - **Dos niveles de dificultad**: en el fácil el enunciado dice el tipo de retardo; en el
    difícil no se dice en ninguna parte de la pantalla. Ojo a lo que eso arrastra: sin decir el
    tipo valen **varios** retardos con la misma nota (con sol3 como retardada, los tres), de
    modo que **la corrección del nivel difícil tendrá que aceptar cualquiera de ellos**. Está
    preparado (`Celulas.posibles`) y se hará con la corrección, que es el paso 3.
  - **Las células de una ficha, lejos unas de otras** —«para que no puedan simplemente
    transportar la solución anterior»—: la siguiente va a 4.ª o 5.ª de la anterior, o a 3.ª o
    6.ª si no hay manera; nunca al unísono, a la octava, a la 2.ª ni a la 7.ª. Medido en 200
    fichas: ninguna corta, y el 76 % a 4.ª o 5.ª.

  **Lo que sigue esperando a Diego, y es rápido:**
  1. **El título de la lección `Co-1`**: he puesto «El retardo a dos voces». Es lo que verán
     los alumnos.
  2. **El tipo con tres cifras.** En el enunciado digo «un retardo 6–7–6» y no «7–6», porque
     con el 3–7–3 en juego «7–6» ya no dice cuál de los dos se pide.
  3. **Si el nivel difícil ha de ser así de abierto.** Hoy, sin decir el tipo, valen los tres
     retardos sobre la misma nota, **incluido el que la pone en la voz de abajo**. Si prefieres
     que el alumno sepa al menos en qué voz va la nota dada, se dice y queda en dos.

- **SIN SUBIR: el «tiempo» en compás compuesto**, decisión **257** (`js/escucha.js`).
  `escucha.js` medía el `compás.tiempo` del banco auditivo en negras; ahora distingue las
  negras —la unidad del ejercicio— de los tiempos del compás —la del banco—. Los tres usos de
  Beethoven no se mueven; en `BEE-SYM-C52`, que es 3/8, el `14.3` ya cae dentro de su compás.
  **Era lo que quedaba pendiente antes de que el chat auditivo entregue sus usos.**

- **SIN SUBIR: lo que suena se ciñe a lo que se muestra**, decisión **256** (`js/sonido.js`),
  y **arreglado A-8-17** en `banco.json`.
  - **256**: los refuerzos de octava (la flauta sobre la soprano, el contrabajo bajo el bajo,
    el 4 pies del órgano) suenan solo con las cuatro voces escritas. Con bajo y soprano, la
    orquesta sonaba en seis líneas y cuatro octavas. **Pregunta para Diego**: con el bajo solo
    desaparece también su doblado a la octava grave; ¿se deja así o se devuelve?
  - **A-8-17**: el tenor del acorde 3 pasa a si3 y la entrada se vuelve a firmar. **Diego:
    carga el `banco.json` nuevo en el configurador**, o la copia que tiene ahí guardada volverá
    a pisar el arreglo al descargar.
  - **Queda A-14-09** (Schindler's List), con la misma clase de octava: el tenor del acorde 18,
    si♭3 en vez de do4. No lo he tocado: Diego solo pidió el A-8-17.

- **SIN SUBIR: el detector de paralelas en las voces escritas**, decisión **255**. Archivos:
  `js/realizacion.js`, `js/banco.js`, `js/configurador.js`, `css/estilo.css` y la herramienta
  `3 PROYECTO/herramientas-interfaz/probar-banco-paralelas.js`.
  - **TE TOCA A TI, DIEGO**: dos fragmentos del banco llevan octavas paralelas entre el bajo y
    el tenor en la armonización escrita, que es la que el alumno ve como modelo. **A-8-17**
    (Mendelssohn), acordes 2→3 y 3→4: el tenor del acorde 3, **si3** en vez de re4. **A-14-09**
    (Schindler's List), acordes 17→18: el tenor del acorde 18, **si♭3** en vez de do4. Los dos
    están cerrados y las voces van dentro de la huella: hay que corregirlos en el
    configurador, yo no toco el banco.

- **SIN SUBIR: la célula del retardo con las decisiones de Diego**, decisión **254**: tres
  tipos (fuera el 6–2–6), registro fa1–do5, sin distancia máxima y **la sensible del menor**.
  Archivos: `js/celulas.js` y `celulas.html`. 568 células en las diez tonalidades, y en
  ninguna choca una regla con el modelo. 47 + 21 comprobaciones.
  - **Esperan a Diego**: oír las células con sensible y decir si alguno de los 6.º o 7.º que
    se quedan naturales ha de elevarse; y confirmar «Contrapunto» como nombre del modo.

- **SIN SUBIR: el ⓘ de la instrumentación**, decisión **253**: dice qué instrumentos suenan y
  qué voz lleva cada uno, con el texto generado de las propias capas. Archivos: `js/sonido.js`
  (`describir`), `index.html`, `js/app.js` y `css/estilo.css`. 22 comprobaciones en
  `3 PROYECTO/herramientas-interfaz/probar-info-instrumentos.js`, en pantalla grande y en
  móvil.

- **SIN SUBIR: dos arreglos de la instrumentación y de la fila de tonalidades**, decisiones
  **251** y **252**, más el renombrado de «Maderas «a la italiana»». Archivos: `js/sonido.js`
  y `js/app.js`.
  - **251**: el ▶ del acorde se encendía antes de oírse el acorde con las instrumentaciones de
    ataque lento (la cuerda entra en 0,2 s). Ahora cada estilo dice cuánto tarda en oírse y el
    aviso espera, sin pasar del 40 % del acorde. **El sonido no se ha tocado.**
  - **252**: en la fila «Tonalidad», el tono del fragmento salía siempre en la tecla 1. Ahora
    las teclas van por el círculo de quintas. **Ojo**: el conjunto de teclas sigue centrado en
    el tono del fragmento, así que la respuesta es siempre la 3.ª (mayor) o la 4.ª (menor).
    Mover la ventana cambia qué tonos se ofrecen: lo decide Diego.
  - Comprobaciones nuevas: la sincronía del ▶ en `probar-instrumentacion.js` y el orden de
    las tonalidades en `herramientas-interfaz/probar-tonalidades.js` (carpeta nueva).

- **SIN SUBIR: el motor de la célula del retardo**, decisión **250**. Archivos nuevos:
  `js/celulas.js` y `celulas.html`. **Diego decidió el 15/10 que el piloto de Schemata va
  dentro de `armonizar`**, como modo nuevo con `Co-1` y su pestaña en el mismo cuaderno, y que
  lo programo yo; **no habrá repositorio `schemata`**. Esto es el primer paso: el generador y
  las reglas, con la página de revisión. **Todavía no hay nada para el alumno.**
  - 256 células en las diez tonalidades del curso, y **en ninguna choca una regla con la
    realización modelo**, que es la comprobación que pide el 2.7.
  - 62 comprobaciones entre `probar-celulas.js` (44, con solo `node`) y `probar-pagina.js` (18,
    en un navegador), en `3 PROYECTO/herramientas-contrapunto/`.
  - **Esperan a Diego**: si valen en el bajo el 3–2–3 y el 6–2–6; el registro; la distancia
    máxima; los textos de los mensajes; el nombre del modo nuevo; y si en el menor la célula
    cerrada ha de poder llevar la sensible. Todo eso está en `celulas.html`, con el número de
    células que deja cada opción.

- **SIN SUBIR: la instrumentación nueva**, decisión **249**: el desplegable pasa a
  **«Instrumentación»** y ofrece **trece**, agrupadas. Archivos: `js/sonido.js` (sustituido
  entero), **34 bancos de muestras nuevos** en `sonidos/` (17 MB en total la carpeta),
  `sonidos/LICENCIA-muestras.txt`, `index.html` (la etiqueta), `js/app.js` (el menú agrupado) y
  `prueba-instrumentacion.html` (página nueva, sin enlazar desde ninguna parte).
  - **Las muestras las preparó el chat «Schemata app»** y Diego las oyó y aprobó una por una;
    el paquete entró por `3 PROYECTO/Instrumentación 2026-10-15/` (su `LEEME.md` lo explica
    todo). **Desde el 15/10 la instrumentación es de este chat.**
  - Comprobado: **97 comprobaciones** en un navegador de verdad con el `app.js` de verdad
    (`3 PROYECTO/herramientas-musica-real/probar-instrumentacion.js`): el menú agrupado, las
    trece sonando con «Escuchar propuesta» sin un solo error de consola, la marca del acorde,
    «Parar», el ▶ de un acorde suelto, el aviso a la escucha de música real, el cajón
    apagado y encendido, y que **abrir un ejercicio no descarga ninguna muestra**.
  - **Falta probarlo en el teléfono**, Safari incluido: es lo único que no se puede hacer sin
    publicar.
  - `sonidos/piano.js` y `sonidos/clave.js` (FluidR3) ya no se usan; **no los he borrado**.

## Estado a 9 de octubre de 2026

- **SIN SUBIR: el `20261016-0714`**, con las decisiones **246** (**oír la música de verdad
  desde el ejercicio**), **247** (el aviso de `fueraDeParte`) y **248** (**los botones del
  cuaderno y de los resultados, siempre a la vista en la cabecera**). Archivos:
  `js/escucha.js` (nuevo), `js/musicxml.js`, `js/banco.js`, `js/app.js`, `js/sonido.js`,
  `js/configurador.js`, `index.html`, `configurar.html`, `css/estilo.css` y la marca
  en las ocho páginas. Comprobado: 21 comprobaciones del panel en un navegador de pruebas
  (`3 PROYECTO/herramientas-musica-real/prueba-panel.js`), los tres botones contra lo que
  espera el chat auditivo (`prueba-escucha.js`) y los tres archivos de Beethoven por el
  importador de verdad (`verificar.js`).
- **Para verlo funcionando hacen falta dos publicaciones**: primero el código; después,
  importar en el configurador los tres archivos de Beethoven que hay en
  `3 PROYECTO/ejemplos/Fragmentos por lecciones/Música real/Beethoven/`, promover a mano el
  `I6/4` del de A-9, descargar `banco.json` y volver a publicar. **El orden importa**: los
  auriculares de la tabla y la conexión solo aparecen con el código nuevo publicado; los
  fragmentos de Beethoven que entraron antes no la tienen, y la ganan volviendo a arrastrar su
  archivo (aunque estén cerrados: la conexión está fuera de la huella del sello).
- **El repositorio del banco auditivo ya está en línea**: `djvgon/auditivo`, en
  `djvgon.github.io/auditivo`. De ahí lee la aplicación la rejilla, el audio y la partitura.
  **Aviso pendiente del chat auditivo**: `auditivo.json` marca el fonograma de Bernstein (1960)
  como `difusion: "libre"`, y es de dominio público en España pero protegido en los Estados
  Unidos; Diego ha decidido (9/10/2026) mantenerlo hasta que haya una grabación libre en todas
  partes. Está anotado en `claude/Coordinacion-desde-armonia.md`, apartado 8.1.

## Estado a 7 de octubre de 2026

- **SIN SUBIR: el `20261007-1054`**, con la decisión **245**: el **cuaderno a un toque desde
  el configurador**. Archivos: `configurar.html`, `js/configurador.js`,
  `herramientas/probar-botones-cuaderno.js` (nuevo), las ocho páginas (la marca) y los dos
  documentos. **No toca el banco, ni el motor, ni nada que vea el alumno**: solo la zona C del
  configurador y la cabecera. Las 24 comprobaciones de
  `node herramientas/probar-botones-cuaderno.js` pasan con el servidor local.

- **EL CUADERNO YA ESTÁ PUBLICADO** (7/10/2026), como aplicación web de Apps Script con acceso
  **«Solo yo»**, desde la hoja «Práctica armónica — resultados». La dirección está en el
  proyecto, en `Cuaderno-de-resultados-panel.md`. Hay que **pegarla en la casilla «Dirección
  del cuaderno»** del configurador para que se enciendan los dos botones; se queda en ese
  navegador y no se publica. **El acceso tiene que seguir siendo «Solo yo»**: en
  `murciaeduca.es` están también los alumnos.

- **PUBLICADO el `20261006-0845`**, con la decisión **244**: en la interfaz del alumno la
  fila **«Tonalidad» pasa a ser la primera**, encima del cifrado, porque es lo primero que el
  alumno escribe. Comprobado el 7/10: el clon y GitHub en el mismo punto (`054ecdb`) y ningún
  archivo tocado desde el último commit.

- **PUBLICADO el `20261005-1000`**, con las decisiones 235 a 239. Comprobado en la web: la
  marca, los `.js` servidos con ella y la rejilla cargada.

- **PUBLICADO el `20261005-2330`**, con las decisiones **240**, **241**, **242** y **243**.
  Archivos: `js/reglas.js`, `REGLA-DE-LA-OCTAVA-ENTERA.md`,
  `herramientas/generar-regla-octava.js` (nuevo), **`banco.json`**, las ocho páginas (la
  marca) y los dos documentos. **Comprobado en la web el 6/10**: marca `20261005-2330`,
  **151 fragmentos**, la Marcha (`A3-3-27`) dentro y el `A3-4-16` con la lista de acordes de
  su lección. **En el banco publicado no cambia nada**: las respuestas guardadas no se
  recalculan nunca. Los cinco modelos de melodía que cambian (241) y los cinco fragmentos de
  práctica que cambian (243) lo hacen al reimportar.
  · La **243** cierra el caso que quedaba suelto de la 240: el 4.º grado al que el bajo llega
  **saltando desde el 6.º** camino del 5.º no lo atiende la regla de la octava sino R5
  funcional, que tenía su propio orden y ponía el II6 delante. Ahora las dos reglas dicen lo
  mismo: `II6/5 · II6 · IV`. Afecta a cinco fragmentos de práctica de A4-10 y A4-11, en una o
  dos notas cada uno, y a **ningún** fragmento de música real.

- ~~**EL DOCUMENTO DE LA REGLA DE LA OCTAVA ESTÁ DESFASADO**~~ **ARREGLADO** el 5/10/2026
  (decisión 242). El guion que lo genera vive ya en `herramientas/generar-regla-octava.js`
  y se vuelve a pasar cada vez que se toca una regla:
  `node herramientas/generar-regla-octava.js > REGLA-DE-LA-OCTAVA-ENTERA.md`.
  Necesita Playwright, porque ejecuta los módulos de la aplicación en un navegador.
  **6279 contextos, 73 respuestas distintas.** Las dos filas que estaban mal ya dicen lo que
  dice el motor.

- **PENDIENTE, DE FONDO: separar las dos decisiones del proponedor de melodía** —qué grado
  lleva el bajo y qué cifra va encima—. Hoy `RO_PREF` las mezcla en una sola tabla plana, y
  por eso el orden dentro de un grado no se puede tocar sin mover el bajo (decisión 241).
  Mientras no se separe, cualquier retoque de ese orden tendrá efectos laterales.

- **Lo anterior, ya publicado.** Clon y Drive estuvieron por `20261005-1000`, con las
  decisiones **235**, **236**, **237**, **238** y **239**. Archivos pendientes de subir:
  `js/app.js`, `js/registro.js`, `js/envio.js`, `js/partitura.js`, `js/banco.js`,
  `js/configurador.js`, `css/estilo.css`, `envio.json`, las ocho páginas (la marca) y los dos
  documentos. La decisión **234**
  —`js/configurador.js`, `configurar.html`, `cifrados.html`, `estructuras.html`— ya está
  publicada.
  · La **236** corrige un ejercicio sin salida: con los enlaces repartidos antes de la
  decisión 233 (`pedirRomano: false`), la fila «Tonalidad» salía editable y sin paleta ni
  atajos con que rellenarla. **Conviene que esto llegue a los alumnos pronto.**

- **LA MARCHA EN RE YA ESTÁ EN EL BANCO: `A3-3-27`** (5/10/2026). La importación la hizo
  Claude con el configurador de verdad, partiendo del `banco.json` del clon —146
  fragmentos, con el `A3-3-26` viejo ya quitado por Diego— y con las opciones de la lección
  copiadas de los fragmentos que ya estaban (`A3-3`, «V7 en inversión», las seis cifras y
  los nueve acordes). **Banco: 146 → 151.** Ninguna de las 146 entradas anteriores cambia ni
  un byte: las 20 que el importador reconoció están **cerradas** y se dejaron intactas.
  · `A3-3-27` · **la Marcha**: 5 compases, Re mayor, las dos voces, rótulo
  `@C. Ph. E. Bach: Marcha en Re`, **rejilla de 15 acordes de 22 ataques**, **sin un solo
  aviso**. Bajo `53 +4 6 +6 | 53 +4 6 +6 | 6 53 6 53 | 53 53 53`; melodía
  `I53 V+4 I6 V+6 | I53 V+4 I6 V+6 | I6 I53 V6 V53 | I53 I53 I53`, una a una con el bajo. La
  anacrusa se queda sin acorde, como debe.
  · `A3-3-26` · **sobra: es el `A3-3-25` leído en la tonalidad equivocada.** Misma música
  —bajo do–re–do, melodía la–si–do—, pero en Do mayor en vez de la menor, y de ahí su aviso:
  el la de la melodía sobre el do del bajo no tiene acorde posible en Do mayor. La armadura
  del fragmento está vacía y el importador se queda con la mayor; el `A3-3-25` lo tiene bien
  porque Diego lo arregló a mano y lo cerró. **Conviene borrarlo desde la tabla del banco.**
  · `A4-10-09`, `A4-10-10`, `A4-10-11`, del archivo `A4-13. Modulación al V`: los tres con
  las dos voces. El `-09` trae aviso, y tiene causa conocida: es el fragmento del rótulo
  «Sol M» mal colocado —el importador avisa de que abre un fragmento cuya armadura es de Do
  M / la m—, así que el fa♯ de la melodía se queda sin acorde. **Se arregla en la partitura**,
  moviendo ese rótulo a donde de verdad llega la modulación.
  · Los **otros 7 del archivo A4-13 están cerrados** y siguen siendo de **bajo solo**: el
  importador no les puso la melodía. Si se quiere, hay que **reabrirlos** uno a uno en la
  tabla del banco y volver a importar el archivo.

- **LA LISTA DE ACORDES DE LA LECCIÓN, CORREGIDA EN `A3-4-16` Y `A3-4-17`** (5/10/2026).
  Los dos fragmentos que vienen de `A3-8. IV, II y II6 - Fragmentos bajo y partituras
  reales.mscz` llevaban guardada **la lista de acordes de A3-3** —«V7 en inversión»: I, I6,
  los cinco de V y VII6—, sin IV ni II, porque al importarlos el configurador tenía marcadas
  las casillas de la lección anterior. De ahí el aviso «fuera de la lista de acordes de esta
  lección» sobre el II6 del 4.º grado, que es justamente el acorde que da nombre a la
  lección. Ahora llevan la de A3-4, **la misma, literal, que los trece primeros**
  (Diego: «ponles la lista de la lección, porque será la referencia que demos a los
  estudiantes»): `I53 · I6 · IV53 · II53 · II6 · V53 · V7+ · V6 · V65d · V+6 · V4/2 · VII6`.
  Comprobado con `Reglas.acordePermitido`: **todas** las cifras marcadas de los dos
  fragmentos quedan dentro. El repertorio de cifras no hacía falta tocarlo: era ya el mismo.
  · **No se puede hacer desde la aplicación.** `guardarEnBanco` no reescribe
  `leccionRepertorio` ni `leccionAcordes` —solo tonalidad, compás, voz y respuestas—, y
  reimportar encuentra el fragmento y lo deja. Se ha corregido en el `banco.json`, sin tocar
  ni una respuesta. **Si esto vuelve a pasar, hace falta un botón** que refresque las
  opciones de la lección de un fragmento del banco.
  · El `A3-4-14` y el `A3-4-15` **conservan la lista completa a propósito**: el Beethoven
  del `-15` usa el **II6/5**, que la lista de la lección no trae.

- **DOS FRAGMENTOS REPETIDOS EN EL TEMA 8: `A3-4-14` y `A3-4-16`.** Misma música —bajo
  `re fa | sol sol | fa`, 3 compases, 4/4— y, desde que Diego puso el `-16` en re menor, la
  misma tonalidad; vienen de los dos archivos del tema, el nuevo y el viejo. Antes no se
  notaba porque el `-16` estaba leído en Fa mayor. Conviene quedarse con uno: el **`-16`**
  lleva ya la lista de la lección, que es la referencia del alumno; el `-14` admite además
  el IV en la nota 3 y lleva la lista completa.

- ~~**DESPUÉS DEL *PUSH*: REIMPORTAR LA MARCHA EN RE**~~ **HECHO** (decisión 238). El fragmento
  `A3-3-26` que hay en el banco se cerró **antes** de que existiera la rejilla, así que no la
  lleva: sigue pidiendo 16 cifrados al bajo y 19 a la melodía, y conserva su aviso. Para que
  tenga los **15 acordes**, hay que volver a importarlo del archivo
  `A3-7. V7 en inversión - Fragmentos bajo y soprano.mscz`.
  · Entrará como fragmento **nuevo**, porque la huella se calcula del contenido y el
  contenido cambia; el viejo seguirá ahí con su sello intacto y **hay que quitarlo a mano**
  desde la tabla del banco.
  · Lo mismo vale para los otros dos de música real, `A3-4-15` (Beethoven) y `A4-11-09`
  (Schindler): los dos salen con rejilla y sin aviso, pero su música no cambia y **no corre
  prisa**.
  · Al reimportar cualquier fragmento que tenga las dos voces, el modelo de la melodía saldrá
  distinto del que esté guardado, y mejor: es la decisión **239**. Nada de lo ya guardado se
  toca solo.
  · **Comprobado el 5/10/2026 con el archivo de Diego** (`A3-7. V7 en inversión`, MuseScore
  4.7.5, un solo instrumento de dos pentagramas y una voz cada uno): el importador saca
  **15 fragmentos**, y el **15.º es la Marcha** —5 compases, bajo y soprano, rótulo
  `@C. Ph. E. Bach: Marcha en Re`, **sin un solo aviso**—. Si parece que «la toma como un
  bajo» es porque la lista del banco marca el fragmento con **`· dos voces`** mientras la
  vista previa y el editor muestran **solo la voz del tipo de ejercicio elegido**; y porque,
  si el `A3-3-26` viejo sigue en la tabla, el importador **deja el viejo intacto** y el nuevo
  no aparece. **Quitar primero el viejo.**

- ~~**LOS TRES PASOS DE LA DECISIÓN 235**~~ **HECHOS** el 4/10/2026, ejecutados por mí en tu
  cuenta a petición tuya («¿puedes ejecutar tú mismo el script? Estoy liado con la tesis»).
  1. **Formulario.** `CrearFormularioPractica.gs` actualizado con el campo `MODO` y ejecutado:
     el formulario pasa de 16 a **17 preguntas** y la hoja de respuestas tiene ya su columna
     **«Modo»** (la S), en blanco en las entregas anteriores, que es lo correcto.
  2. **Plantilla.** `envio.json` reescrito con la dirección nueva —17 marcas `ZZ…ZZ`, con
     `ZZMODOZZ` al final, mismo formulario de siempre— en el clon y en Drive. **Falta subirlo
     a GitHub**: va en el mismo *commit* pendiente.
  3. **Cuaderno.** `MontarCuadernoPractica.gs` sustituido y ejecutado: la hoja tiene ahora
     **«Calificaciones»** —con las cuatro medias por modo— y **«Contenidos»**, y «Cuaderno» ha
     desaparecido. Comprobado sobre las 24 entregas reales: 5 alumnos, 11 títulos distintos,
     9 modos deducidos del título (los anteriores al campo) y dos títulos sin modo, «Ficha» y
     «RO ascendente en Do mayor», fuera de las cuatro medias. El disparador sigue en pie.
  · A partir del primer envío que haga un alumno con la web ya publicada, el modo dejará de
  deducirse para ese título y las medias por modo serán exactas.

- **VERSIÓN ESTABLE MARCADA: `v2026.10.04-estable`** (Diego, 4/10/2026: «marquemos una
  versión estable… esto es un cambio que me gustaría poder revertir»). El punto al que
  volver antes de meter mano a las casillas por tiempo (lo de la blanca con dos acordes).
  - **Qué es:** marca `20261005-0800`, commit **5bc95c78**, banco de **145 fragmentos, los
    145 cerrados**, decisiones hasta la **237**. Clon y GitHub en el mismo punto.
  - **Copia en Drive:** `4 VERSIONES ESTABLES/v2026.10.04-estable/`, con la carpeta web
    entera, los dos `.gs` de Apps Script —que no viven en GitHub— y un `LEEME.txt` que
    explica cómo volver. 5 MB. No depende de git para nada.
  - **Etiqueta: HECHA** el 4/10/2026. Publicada como *release* en GitHub sobre el commit
    `5bc95c7`: <https://github.com/djvgon/armonizar/releases/tag/v2026.10.04-estable>.
    Lleva adjuntos el zip y el tar.gz del código completo, así que se puede descargar entera
    sin usar git. La copia de Drive es la red por debajo.
  - **Cómo volver, si hiciera falta:** descargar el zip de esa *release*, o copiar encima la
    carpeta `web/` de `4 VERSIONES ESTABLES/v2026.10.04-estable/` y subirla.

- **PARA QUE EL BOTÓN DE RESULTADOS FUNCIONE, UNA SOLA VEZ.** La hoja donde caen los envíos
  de los alumnos es **«Práctica armónica — resultados»**:
  `https://docs.google.com/spreadsheets/d/1yHGzGOOovaF5VqcSc0xl85ArLmFSHiecAvYfbTXIT6A/edit`
  Hay que pegarla en «C · Recogida de resultados → Dirección de la hoja de respuestas». Se
  queda en ese navegador —no viaja en `envio.json`—, así que **hay que pegarla en cada
  navegador** desde el que se quiera el botón.

- **PENDIENTE, A RETOMAR (Diego, 2/10/2026): la síncopa armónica en la melodía.** Un alumno dio
  por bueno un I prolongado sobre la barra con el bajo arpegiado (I → I6), y la aplicación no
  se lo marcó. Diagnóstico hecho: **la regla está escrita dos veces y no dicen lo mismo**.
  `sincopaBajo` (la que corrige) la ve —«el mismo acorde: síncopa, mueva o no el bajo»— y, de
  hecho, devuelve `true` para ese caso exacto; `enlaceValido` (la que PROPONE y valida enlaces)
  exige que coincidan bajo y cifra, de modo que **exime el arpegio a propósito**, pensando en
  la regla de la octava. De ahí sale la etiqueta «I arpegiado».
  **Medido**: de los 547 enlaces de los 143 modelos de melodía, solo 9 mantienen el mismo
  acorde al pasar a parte más fuerte. **3 son arpegios sobre la cabeza del compás** —`A3-2-01`
  n.º 3, `A3-2-03` n.º 3, `A3-3-22` n.º 4—, que habría que rehacer; 4 ganan o sueltan la
  séptima **dentro** del compás, que es lo que Diego permitió el 28/9 y no se toca; y 2 son
  repeticiones literales que la regla ya prohíbe y aun así son el modelo (`A3-1-32` n.º 3,
  `A4-11-06` n.º 9): hay que mirarlas.
  **Qué falta antes de tocar nada**: el identificador del fragmento de la captura, para ver por
  qué al alumno le salió en verde si el motor rechaza ese enlace cuando se le pregunta.
- **El revisor del banco cabe ya en una pantalla** (decisión 233): escribir el fragmento y sus
  datos se han plegado, la voz que se revisa se conserva al pasar de un fragmento a otro, y los
  mandos del banco han bajado a la sección B, que es donde se buscan.

- **PENDIENTE, PEDIDO POR DIEGO (2/10/2026): el nivel avanzado de audición.**
  «Quizá un nivel avanzado de audición puede ser que incluya modulación pero que no se diga
  dónde tiene lugar ni a qué tono.» **Está hecho y probado, pero sin ofrecer**: es el valor
  `tonalidades: 'oculta'` (decisión 232). No hay fila ni aviso, y el fragmento se cifra
  igualmente en sus tonalidades verdaderas. La regla de audición —allí la tonalidad se da
  siempre— está escrita de modo que **respeta `'oculta'`**, precisamente para que esto siga
  siendo posible el día que se quiera.
  **Para activarlo** basta añadir una tercera opción al desplegable *Fila tonalidad* del
  configurador —algo como «Modulación sin anunciar (avanzado)», valor `oculta`—; el filtro ya
  lo deja viajar y el motor ya lo entiende. Si se quisiera solo para una tarea concreta del
  libro, se pone en esa línea de `MODOS` o `LECCIONES` de `f.html`.

- **CINCO DE LAS CUARENTA TAREAS DEL LIBRO NO DAN EJERCICIO**, y no por el cambio de hoy:
  comprobado que fallaban igual antes. Son los cuatro códigos de **`a38`** —lección A3-8,
  tema 12, que no tiene **ni un fragmento** en el banco— y **`a410-soprano`** —el tema 13
  solo tiene fragmentos de bajo, sin melodía—. El alumno que los escanee ve el aviso «en el
  banco no hay todavía ningún ejercicio revisado que cumpla lo que pide esta ficha». Se
  arregla metiendo fragmentos en el banco, no tocando los QR.
- **OJO, QUE ESTO NO ES SOLO INTERFAZ** (decisión 231): al quitar «Sin fila…» de los dos
  controles, **toda ficha que generes desde ahora lleva la fila de funciones y la de
  tonalidad**. Lo único que eliges es si el alumno las lee o las escribe. Las fichas ya
  repartidas no cambian: el motor sigue entendiendo las que no llevan fila.
- **Dos nombres que me he inventado yo** y que cambias en una palabra si no te cuadran: los
  rótulos de grupo «Tamaño y título de la ficha» (parte A) y la coletilla «el otro botón» del
  cuadro de cifrados. Los demás son los que dictaste.
- **Dos opciones menos en el configurador** (decisión 229): «dar los grados solo en el primer
  fragmento» y «pedir también el sonido fundamental». Salen del configurador, **no del motor**:
  una ficha ya repartida que las lleve sigue funcionando igual. Si alguna vez hiciera falta
  volver a generarlas, el soporte está intacto en `banco.js` y en `app.js`.
- **El cuadro de estructuras se transporta ya por defecto**, así que las fichas que generes
  desde ahora salen con las estructuras en la tonalidad del fragmento sin tocar nada.
- **Si el cuadro de cifrados sale en Do mayor cuando no debería**, es una copia guardada de
  `cifrados.html` en el navegador: la decisión 228 lo arregla metiendo la marca de versión en
  la dirección. Mientras tanto, cerrar la ventana de ayuda y recargar sin caché
  (⌘+⇧+R) basta.
- **Y recuerda que el transporte de las estructuras es una opción de la ficha**: los enlaces
  generados antes del `20261003-2000` no lo piden, por mucho que la versión sea la nueva. Para
  verlo hay que generar una ficha con *Cuadro de estructuras armónicas → En la tonalidad del
  fragmento*. El de cifrados, en cambio, se transporta siempre y sin opción.
- **El semáforo del banco ya dice quién va delante** (decisión 227), no solo que no coinciden.
  Cada fragmento lleva un sello `tocado` con la hora de su último cambio, y el semáforo lo usa
  para decir si hay que **descargar y subir** o **traer el publicado** —y para avisar, en rojo
  y sin ofrecer botón, cuando cada lado va por delante en algo—.
  **Cuidado con el primer uso**: los 143 fragmentos de hoy no tienen sello todavía, así que
  hasta que se vayan tocando la comparación se hace con `cerrado`, que es de grano de día: dos
  versiones del mismo día salen como empate. **El sello solo se pone al guardar desde el
  configurador**, de modo que un `banco.json` que yo reconstruya con un script traerá los
  sellos que ya hubiera, y los fragmentos nuevos entrarán sin fecha hasta que se toquen allí.
- **Las ventanas de ayuda hablan en el tono del alumno** (decisión 226). El cuadro de
  cifrados, siempre; el de estructuras, si la ficha lo pide —opción nueva en la zona A del
  configurador—. Con la tonalidad por pedir, la ayuda sigue **la que marque el alumno**, y
  mientras no marque nada sale en Do mayor, que es lo único que no le chiva la respuesta.
  **Queda por decidir**: al transportar, las estructuras se mueven por ARMADURA (fragmento
  en re menor → menores en re menor, mayores en Fa mayor). La alternativa sería por tónica
  (re menor y Re mayor), que parte el cuadro en dos armaduras; se eligió la primera.
- **Los dos nombres de los temas 13 y 14: SE QUEDAN COMO ESTÁN, y no por descuido.**
  La pantalla del alumno dice «Tema 14 · Modulación al relativo mayor» y la ventana de
  estructuras, «Tema 14 · El III y el VII». Diego, 1/10/2026: **el que vale es el nombre de
  la lección** —«Modulación al V», «Modulación al relativo mayor»—; el del tema viene del
  texto de armonía que escribió en el pasado y reutilizó «por ahorrar tiempo», y lo revisará
  más adelante, quizá retocando entonces los títulos de los temas.
  **Por qué no se unifica hoy.** Los títulos de los temas no viven en la aplicación: viven en
  `TEMAS`, en `hoja_tema.py`, que es de donde salen a la vez el encabezado de la **hoja de
  ejercicios impresa** y el de `prototipos.json`. Y están escritos para que casen con los
  capítulos del texto (de ahí el `paginas='133–149'`). Cambiarlos ahí arreglaría la pantalla
  y, a cambio, pondría en el libro una hoja titulada «Modulación al relativo mayor» detrás de
  un capítulo titulado «El III y el VII»: un desajuste peor, y dentro del papel. Mientras el
  texto sea el viejo, cada nombre está bien en su sitio —la pantalla dice de qué va el
  ejercicio, la ventana repite lo que el alumno tiene impreso— y **el número, que es lo que
  le permite encontrarlo, es el mismo en los dos**.
  **Cuándo se unifica**: el día que Diego revise el texto. Entonces son dos líneas de
  `TEMAS` y volver a publicar los prototipos.
- **La pantalla del alumno ya no deja salirse sin querer** (decisión 225): en cuanto la
  dirección trae ficha o ejercicio, los tres enlaces de la banda oscura se ocultan —queda
  el logotipo—, y el botón **«Reiniciar» se ha ido para siempre**. En la práctica libre los
  enlaces siguen ahí. Las estructuras y los cifrados se abren con sus botones, que no sacan
  al alumno de la página.
- **Los archivos de fragmentos se llaman ya por el tema** (`A3-5. I, V y V7 - …`). Los
  diecinueve renombrados en Drive. El de dominantes secundarias pasó a `A4-22`, que es su
  tema en el libro; si Diego prefiere otro número, es un renombrado y una línea de tabla.
- **Las pantallas hablan de temas**, no de códigos: «Tema 14 · Modulación al relativo
  mayor». El código interno sigue siendo `A4-11` y no se ve en ninguna parte.
- **Ya no hay dos ejercicios iguales en ninguna hoja.** Los repetidos salen transportados.
- **LO QUE SIGUE CORTO, y es material que falta en el banco, no reparto:**

  | Tema | A · dos voces | B · bajo | C · soprano | total | presupuesto |
  |---|---|---|---|---|---|
  | 5 | 14 cc | 10 cc | **8 cc** | 32 | 34–46 |
  | 10 | 15 | 11 | **7** | 33 | |
  | **13** | **0** | 10 | **0** | **10** | |
  | 12 | — | — | — | **0** | sin fragmentos |

  - **Tema 13**: sus 8 fragmentos del banco son **todos de bajo solo**, de un archivo viejo
    (`15.mscz`) que ya no existe. En Drive está
    `A4-13. Modulación al V - Fragmentos bajo y soprano.mscz` con **10 fragmentos, los diez
    con las dos voces, 39 compases**, que nunca llegó al banco. Cinco de ellos son los
    mismos bajos que hay guardados, pero con su melodía; tres son nuevos; y tres de los
    guardados no están en el archivo. **Pendiente de que Diego diga si se importa.**
  - **Temas 5 y 10**: su bloque C no llega a 10 compases porque esas lecciones no tienen
    ningún fragmento de soprano sola.

## Estado a 30 de septiembre de 2026 (tarde)

- **LO PRIMERO: hay que hacer el *commit* y el *push*.** El clon y Drive van por
  `20261003-1400`, con las decisiones **219** —el modelo de cada nota lo pone la
  armonización escrita—, **220** —el VI7 como objetivo de la cadencia rota—, **221** —los
  tres saltos del configurador y las dos subsecciones de trabajo delante de la tabla— y
  **222** —el orden de la hoja, de lo corto a lo largo—. Archivos tocados: `js/banco.js`,
  `js/reglas.js`, `js/configurador.js`, `css/estilo.css`, `banco.json`, `prototipos.json`
  y las ocho páginas HTML.
- **EL FRAGMENTO DE JOHN WILLIAMS ESTÁ SIN CERRAR, a propósito.** El que había en el banco
  **no era el de la partitura**: cotejado contra
  `ejemplos/Fragmentos por lecciones/A4-11…mscz`, se diferenciaba en la soprano de los
  compases 4 y 8 y en la armonización de las notas 9, 16, 17 y 18. Era otra versión, no un
  fallo del importador. Se ha vuelto a construir desde ese archivo conservando su
  identificador `A4-11-09`, y ha entrado **sin firmar**: el banco va en **142 de 143
  cerrados**. Diego lo revisa y lo cierra.
  Con la 219, sus veinte modelos salen de la armonización escrita; solo hizo falta añadir
  un acorde a los admisibles, el de la nota **18** (el IV7). La nota **15** es el **VI7**.
- **El VI7** está encendido en la lección del tema 14 (sus nueve fragmentos) y tiene
  estructura propia en el cuadro: `I – V7 – VI7`.
- **EL LIBRO YA ESTÁ PUBLICADO** (1/10, de madrugada), con el visto bueno de Diego. `0b.`,
  **317 páginas**. El procedimiento, para la próxima vez:
  - El inventario (`InventarioLibro.gs`) descubrió que **dos clases** llevaban el libro y
    las dos apuntaban a archivos **en la papelera**: `A3 Martes y Viernes` → `1RvbLv1w…` y
    `MAESTRA A3` → `1-gPXN518…`. El `0b.` que Diego había subido por la mañana era un
    archivo **nuevo**, con otro identificador, y por eso ninguna clase lo veía. **La lección:
    el libro no se sustituye subiendo otro al lado; se sustituye el CONTENIDO del archivo,
    que conserva su identificador y con él todos los adjuntos de Classroom.**
  - Diego restauró los dos de la papelera. La carpeta de los alumnos no se puede conectar
    a la sesión —su ruta lleva acentos que el diálogo de permiso no sabe mostrar—, así que
    se hizo por el otro camino: **mover** los dos archivos con el conector de Drive a la
    carpeta de trabajo (que sí está conectada), copiarles dentro el libro con `cp`,
    renombrarlos y devolverlos. Mover y renombrar no rompe ningún adjunto.
  - `1RvbLv1w…` vuelve a `00. COMÚN… / Armonía / A partir de 3º de EEPP` con su nombre de
    siempre. `1-gPXN518…` se queda en la carpeta de trabajo como
    `Libro de Armonía - copia a la que apunta MAESTRA A3 (no borrar).pdf`, para que en la
    carpeta de los alumnos no haya dos libros iguales. Los dos con md5 `137a4fa6…`.
  - A la papelera, el duplicado de la mañana (`1GaCsMj…`).
  - **Ninguna clase se ha tocado.** Las dos de A3 ven el libro nuevo por su propio adjunto.
- **A4 ya tiene el libro** (1/10): `LibroEnA4.gs` ha creado el Material «Contenidos del
  curso» en `A4 Miércoles y viernes` y en `MAESTRA A4`, **en borrador**, dentro del tema
  «00. Documentos generales del curso» —que en A4 se llama así y no «00. Contenidos del
  curso», como en A3: por poco se crea un tema duplicado—. **Diego los publica cuando los
  vea bien.** Todo lo del libro y sus identificadores está en el documento de proyecto
  `Libro-de-Armonia-distribucion.md`.
- El tercer PDF suelto de la carpeta de los alumnos
  (`…con hojas de ejercicios 2.pdf`, `1eQlEBxD…`) está en la papelera, con el visto bueno
  de Diego.
- **Visto de paso, sin tocar**: `A4-11-03`, `A4-11-04` y `A4-11-05` tienen **el mismo bajo**
  con tres armonizaciones distintas. En la aplicación se distinguen; en el papel salen tres
  ejercicios seguidos con el mismo pentagrama y parece un error. Pendiente de decidir.

- **Versión en la carpeta de Drive y en el clon de GitHub: 20261001-1605.** Pendiente de que
  Diego haga el *commit* y el *push* desde GitHub Desktop. Lleva la decisión 176 —en la
  melodía de soprano, los acordes que contienen la nota salen siempre, marcados o no— y la
  **177, que deroga la 167** —cada ejercicio enseña su voz y el motor deduce las demás— y la
  **178** —cambiar la función de una nota ya no rehace el fragmento entero— y la **179**:
  el 6.º grado elevado, marcado nota a nota, y la **180**: las reglas de duplicación avisan en
  vez de esconder acordes, la **181** —la lección, junto al título del revisor—, la **182** —al alumno, solo
  fragmentos cerrados— la **183** —el primer acorde puede ser pivote— la **184** —la tonalidad de partida se puede cambiar con una modulación puesta— y la
  **185** —la armadura puede no ser la del fragmento—, la **186** —el acorde común, leído en
  los dos tonos— y la **187**: volver al tono del fragmento siempre es posible. Toca además
  `js/partitura.js` y
  `js/app.js`, `js/ejercicios.js` y `REGLAS-DEL-MOTOR.md`. Toca además `js/teoria.js`, `js/reglas.js`, `js/banco.js` y
  `css/estilo.css`.
  Archivos tocados en esta entrega: `js/configurador.js`, `js/reglas.js` y las ocho páginas
  HTML (marca de versión). **`banco.json` no cambia.**
- **Lo que destapó la 176** (Diego, 29/9, revisando `A3-3-01` en melodía): una nota que se
  ha quedado sin ningún acorde marcado **no tenía ni una casilla que pulsar** —«NO puedo
  introducir ningún acorde aquí»—, y en un fragmento cerrado tampoco valía volver a
  analizar, porque el cierre lo impide, que es lo que se quiere. Ahora la nota 3 de
  `A3-3-01` ofrece `I 5/3` y `I 6` sin marcar, y basta un clic. Comprobado en el navegador
  sobre el banco de verdad.
- **Versión anterior: 20260930-1930.** Pendiente de que
  Diego haga el *commit* y el *push* desde GitHub Desktop. Archivos tocados: las ocho páginas
  HTML (marca de versión; `index.html`, `configurar.html` y `cifrados.html` además por el
  vocabulario), `css/estilo.css`, y `js/app.js`, `js/banco.js`, `js/configurador.js`,
  `js/partitura.js`, `js/registro.js`, `js/teoria.js`. **`banco.json` no cambia.**
- **El sello (decisión 166) está puesto y probado.** Comprobado en el navegador sobre los 140
  fragmentos de verdad: la huella es estable y distinta en los 140; cualquier cambio en la
  tonalidad, en una nota, en una modulación, en un cifrado admisible o en cuál es el modelo
  la rompe; cambiar el repertorio de la lección, el nivel o las etiquetas no la rompe;
  «Analizar» y «Guardar» se niegan sobre un cerrado; al cerrar con la cola en «sin cerrar»
  se pasa solo al siguiente; y un banco tocado por debajo dispara el aviso con el id delante.
- **Firmar un fragmento es ahora PUBLICARLO** (decisión 182): al alumno solo se le sirven
  los cerrados. Con 26 de 139, las fichas de las lecciones sin firmar salen vacías, y el
  configurador lo avisa al generar el enlace. Es el motivo para terminar la revisión.
- **Lo siguiente es de Diego: revisar los 140 y firmarlos.** El procedimiento técnico ya
  está; la revisión es suya. Contador en la tabla: «N de 140 fragmentos cerrados», y el
  candado junto a la partitura para cerrar sin subir a la tabla (168).
- **La 167 queda derogada por la 177** (Diego, 29/9). Forzar las dos voces obligaba a que
  casaran, y son dos ejercicios distintos: de las 461 notas de los 103 fragmentos con las
  dos voces, 110 no casaban —78 de ellas el mismo acorde en otra inversión—, y de ahí
  salían 92 de los 103 avisos de conducción. Ninguno era un error del banco.
- **Diego está firmando el banco**: 26 de 140 cerrados en la copia subida el 29/9 (toda la
  lección A3-1 salvo `A3-1-28`, que dejó abierto para corregirle la primera nota de la
  melodía —re5 por do5—; hecho, con la pareja de esa nota puesta a `I|53`, que es lo que
  manda su propio bajo). **Para que la corrección entre en su navegador**: quitar `A3-1-28`
  de la tabla y volver a cargar `banco.json`.
- **`A3-2-10`, fuera del banco** (Diego, 29/9): su bajo —re fa | mi do♯ | re— obliga a un
  VII6 sobre el mi y él quiere ahí una tónica, que sobre un mi no existe en re menor. El
  banco pasa a **139 fragmentos**; A3-2 se queda con 12. No se renumera nada: los
  identificadores son direcciones y renumerarlos rompería los enlaces ya repartidos.
  **Falta quitarlo también en su navegador**, con «Quitar» en la tabla.
- **42 notas en las que los modelos de las dos voces son acordes distintos** (de 461
  comparadas en los 103 fragmentos con las dos voces alineadas; otras 116 difieren solo en
  V contra V7 y 303 coinciden del todo). No es forzosamente un error —son dos ejercicios
  distintos—, pero conviene revisarlas cuando haya tiempo. La columna nueva las enseña
  fragmento a fragmento.
- **Quedan 17 fragmentos con algún aviso de conducción** (30 avisos en total, banco de 139):
  `A3-4-03`, `A3-4-08`, `A3-4-13`, `A3-5-14`, `A3-6-05`, `A3-6-08`, `A3-6-09`, `A3-6-10`,
  `A3-7-06`, `A3-7-11`, `A3-7-13`, `A4-11-01`, `A4-11-03`, `A4-11-04`, `A4-11-05`,
  `A4-11-06` y `A4-11-08`. Tres sensibles sin resolver (`A4-11-01` y `A4-11-06` ×2) siguen
  siendo faltas de verdad que hasta ahora nadie decía.
- **`REGLAS-DEL-MOTOR.md`**: el borrador de las 57 reglas que el motor aplica hoy, escritas
  en lenguaje de armonía, para que Diego las marque (✓ / ✗ / ~ / fuera). Cuando esté
  corregido, cada regla del código citará su número.
- **Pendiente, acordado con Diego el 29/9 pero APLAZADO por la tesis: una sola lista de
  acordes por nota.** Hoy el banco guarda dos listas por fragmento —`bajo.respuestas` y
  `soprano.respuestas`— y el desplegable de tipo de ejercicio del configurador decide cuál se
  edita. La idea es marcar **una vez** todos los acordes admisibles en ese momento de la
  música y que el programa derive las tres vistas con dos filtros que ya existen:
  · **qué voces se ven** — armonización de bajo: los acordes cuyo bajo es la nota escrita;
    armonización de soprano: los que contienen la nota de la melodía; análisis y audición: la
    intersección, que normalmente es uno;
  · **el repertorio de la lección** — `leccionAcordes`, que ya viaja con cada fragmento.
  Ventaja añadida que pidió Diego: **filtrar por lección al servir, no al marcar**. Hoy la
  lista guardada ya viene filtrada por la lección que tenía el fragmento al marcarlo, así que
  el mismo fragmento no se puede reutilizar en una lección más amplia sin volver a marcarlo;
  con la lista única sí. Lo que se pierde: poder admitir un acorde para el ejercicio de bajo y
  no para el de soprano por un motivo pedagógico y no de notas.
- **Pendiente: corregir por función** (Diego, 29/9). El I6/4 y el V son la misma función con
  notas distintas, y ahí la respuesta del alumno no es una decisión armónica sino de qué notas
  escribe. Opción de ficha: dar por buena cualquier respuesta cuya función sea la correcta,
  frente a exigir el acorde exacto. Tiene sentido en las lecciones donde se trabaja la
  sintaxis funcional, no en las que trabajan el 6/4 cadencial.
- **La disyuntiva de fondo, planteada por Diego el 29/9**: «¿quiero una máquina que razone
  sintaxis armónica o un aparato que revise las elecciones de acordes de los alumnos?». La
  respuesta que le di: no son opuestos, y la aplicación ya es el segundo con una capa fina del
  primero. Lo que el motor tiene que seguir razonando es lo que no se puede enumerar de
  antemano —escribir las cuatro voces, juzgar la conducción de la realización concreta del
  alumno y nombrar la técnica—. Lo que NO tiene que decidir es qué acordes caben: eso es de
  Diego, y el sello lo garantiza. Decisión aplazada, sin prisa.

- **Queda decidido cómo tratar la variedad de armonizaciones** de un mismo fragmento a dos
  voces (Diego, 29/9): lo que cambia el fragmento entero —sol menor o si♭ mayor, modular o
  no— pide **varias lecturas** del mismo fragmento, no copias; la variedad dentro de una
  lectura —T-D-T o T-S-T— es lo que ya hacen los cifrados admisibles más las reglas de
  sucesión. **Falta implementar las lecturas**: hoy un fragmento tiene una sola.
- **Pendiente de acordar**: escribir las reglas en palabras de Diego, numeradas, en un
  documento del Proyecto, y que cada regla del código cite su número. Es la condición que él
  puso para que el algoritmo no vaya dando palos de ciego.
- **Sigue abierto** de antes: las marcas Berklee (141) cuando haya acordes suficientes;
  `A3-3-22`, el único fragmento cuyo modelo de soprano sincopa y que necesita que él cambie
  una nota de la melodía; `A3-7-12`, con quintas entre bajo y soprano en el modelo; y los
  fragmentos a cuatro voces, aparcados a petición suya.

## Estado a 25 de septiembre de 2026

- **Versión en la carpeta de Drive:** 20260927-0940. **Pendiente de subir**, además de
  `js/banco.js` y **`banco.json`** (decisión 117: la numeración del programa; «Modulación al
  V» pasa de `A3-8` a `A4-10` y la fórmula T-S-T queda desactivada hasta la lección 8):
  `css/estilo.css` (decisión 115: en el móvil la partitura va siempre a su tamaño natural)
  y `js/teoria.js`, `js/ejercicios.js`, `js/app.js`, `js/configurador.js` (decisión 116: la
  función «—», sin función tonal, para el III), más las seis páginas HTML por la marca de
  versión. El banco no cambia.
- **Publicada en GitHub: la 20260927-0515. Nada pendiente de subir.** Comprobado el
  25/9 sobre el sitio publicado, no sobre la copia de la carpeta: el pie dice
  `20260927-0515`, el banco tiene 132 fragmentos con el IV7 de A3-7 en sus cuatro
  posiciones y la nota 6 de `A3-5-12` en `["53","6"]`, el doble sostenido está en la fuente
  incrustada, y los **1 980 transportes salen todos** (0 imposibles). Es decir: lo que ven
  los alumnos es lo mismo que hay aquí, decisiones 99 a 114 incluidas.
- **El banco de la carpeta parte del tuyo**, el que subiste a GitHub el 25/9 con
  `A3-3-04`, `A3-7-04` y `A3-8-08` corregidos, más dos arreglos míos a petición tuya:
  el **contenido de A3-7 y A3-8 puesto entero** —el IV7 con sus cuatro posiciones, como el
  II7— y la nota 6 de `A3-5-12` (IV 5/3 de modelo, II 6 admitido). **0 acordes modelo fuera
  de su lección** en los 132 fragmentos, y las ocho lecciones vuelven a ser acumulativas.
- **Los enlaces de armonización de bajo repartidos antes de la 113 cambian de
  significado:** donde pedían el grado de la escala del bajo, ahora piden la fundamental.
  Si alguno está en manos de alumnos, conviene volver a generarlo desde el configurador.
- **La marca de versión va un día por delante de la fecha real** (el reloj dice
  25/9 y la marca dice 26/9): viene de una sesión anterior. Se ha mantenido para que
  el número no parezca ir hacia atrás. Decir si se prefiere volver a la fecha real.
- **Banco:** **132 fragmentos**, 8 lecciones (A3-1 … A3-8). Subió de 131 al separar
  `A3-2-02`, que eran dos fragmentos pegados (decisión 73).
- **El banco de la carpeta lleva la revisión de Diego del 25/9** (33 fragmentos
  corregidos a mano) **más el arreglo de `A3-8-03`**, hecho por mí a petición suya:

  > *«Lo más sencillo es añadir una tónica de do mayor como anacrusa y poner el cambio
  > de tono (la VI = la II) en la primera negra del siguiente compás.»*

  Es la solución elegante al problema de la modulación en la primera nota: la anacrusa
  le da al pivote una nota anterior, así que ya no hace falta que el motor sepa modular
  en la nota 0. Queda así (comprobado con el motor, 0 avisos):

  | nota | fuerza | | |
  |---|---|---|---|
  | 1 · do (anacrusa) | débil | — | I de Do M |
  | 2 · do | **fuerte** (1.ª del compás) | 6 | **pivote**: VI de Do = II de Sol |
  | 3 · do | débil | +4 | V+4 de Sol |
  | 4 · si | media | 6 | **pivote**: I6 de Sol = V6 de Do |
  | 5 · sol | débil | 7/+ o — | V de Do |
  | 6 · do | fuerte | — | I de Do |

  El motor ya sabía leer anacrusas (`fuerzasMetricas`: «el primer compás, si viene corto,
  se pega al final del compás»), y había un precedente en el banco, `A3-3-21`.
- **Comprobaciones, todas en verde:** 0 incoherencias entre armadura, tonalidad y
  cifrado · 0 síncopas armónicas · 0 acordes fuera del repertorio de su lección ·
  0 subdominantes que vuelvan a la tónica · 0 finales que no sean tónica o
  dominante · abertura soprano-tenor dentro de la octava en los 3297 acordes ·
  0 solapes de los circulitos de grado · **0 segundas aumentadas** en las voces que
  escribe la aplicación, y tampoco ninguna en las 233 partes escritas del banco ·
  el corpus de la regla de la octava se reproduce sin discrepancias nuevas.
- **Avisos que quedan:** 6 fragmentos con la tonalidad marcada con (?) y **0** con
  algún aviso (eran 2; los dos se han resuelto al corregir el tono de `A3-3-08` y
  `A3-3-16`).

## En marcha

**Las lecciones nuevas.** Con la numeración del programa (decisión 117), lo que falta por
escribir es la **8 · Otros usos del IV, IV6 y VI** —la prolongación T – S – T, que Diego
dictó el 26/9— y la **11 · Modulación al relativo mayor** (`A4-11`), cuyos fragmentos está
escribiendo ahora. El archivo de MuseScore ha de llamarse
`A4-11. Modulación al relativo mayor - Fragmentos Bajo y soprano.mscz`.

De la lección 8 hace falta motor, no solo fragmentos: la bordadura I – IV – I ya la manda
la casilla «Fórmula T S T», pero la **cadencia plagal** y la **cadencia rota** (V – VI,
V – IV6, V7 – VI) están sin comprobar, y el banco tiene **0 cadencias rotas**. El enlace
`I – IV6 – I6` y el `V – IV6` sí los admite hoy.

Lo aclarado sobre la modulación al relativo:

- El motor **ya sabe leer la modulación al relativo mayor** en cuanto se le marca el
  pivote: en su primer fragmento da `VI de Do M` en el pivote, `V` y `V7` en los dos soles
  naturales y `I de Do M` en el do. Lo que no hace es adivinarla, y por eso el sol natural
  se quedaba sin ninguna opción.
- **Las modulaciones se marcan con una etiqueta de texto de pauta** sobre la nota del
  pivote (`Do M` al ir, `la m` al volver). Comprobado sobre su archivo: el importador las
  lee y las da por seguras. Ojo: A3-8 **no** lleva etiquetas —sus modulaciones se marcaron
  a mano en la tabla—, así que es un camino que no había usado.
- **Cada fragmento se separa del siguiente con una barra doble.** Su archivo solo tiene la
  barra final del compás 10, y por eso el importador ve un solo fragmento.
- Diego va a poner etiquetas y, en algunos casos, **el acorde sin inversión** (`I`, `V`…).
  Queda por hacer que el importador lea esos rótulos de grado: la idea acordada es que
  fijen la FUNDAMENTAL de esa nota y dejen la inversión al motor.
- **Pendiente y de fondo:** con el III de pivote, la realización escribe sol♯ (decisión
  116). Falta el **v natural** en menor.


**Recogida automática de resultados** (etapa 8b). Camino elegido el 23/9/2026:
**formulario de Google relleno de antemano**, con el correo del centro como
identidad verificada. Va en tres pasos:

- **Paso 1 — medir e informar. HECHO** (versión 20260924-0130). `js/registro.js`
  mide sola la práctica: tiempo de trabajo (el reloj se para si la pestaña queda
  en segundo plano), aciertos al primer intento y tras corregir, y el detalle
  nota a nota con el acorde modelo como etiqueta de contenido. Al terminar, el
  alumno ve su **nota sobre 10**, lo que más se le ha resistido, y dos botones:
  «Copiar el informe» (para pegarlo en Classroom) y «Descargar el detalle» (CSV).
- **Paso 2 — enviar. HECHO** (versión 20260924-0930). El formulario y su hoja ya
  existen en tu Drive, dentro de la carpeta **«Práctica armónica — resultados»**.
  En el informe hay ahora un botón **«Enviar al profesor»**: abre el formulario
  con los quince campos puestos y el alumno solo pulsa Enviar. Google añade su
  correo del centro, verificado. El configurador tiene un apartado nuevo,
  «Recogida de resultados», por si algún día hay que cambiar de formulario.
- **Paso 3 — calificar. HECHO** (23/9/2026). `MontarCuadernoPractica.gs` arma
  la hoja «Cuaderno» dentro de la propia hoja de respuestas: calificaciones
  (mejor nota de primer intento por alumno y práctica), contenidos de toda la
  clase y semáforo por alumno. Se rehace sola con cada envío.
- **Paso 4 — contenidos declarados.** Secuencias y prolongaciones etiquetadas por
  ti en el banco. **Solo si la rejilla de la fase A demuestra que la usas**; si no,
  te ahorras etiquetar 130 fragmentos.

## El transporte de tonalidad: lo que queda abierto

Hecho el 25/9 (decisión 102). Tres cosas que no cierro yo:

1. ~~**Los dos glifos que faltan en la fuente**~~ **HECHO** el 25/9 (decisión 114). El
   subconjunto pasa de 57 a 59 glifos —con 𝄪 y 𝄫— y, de paso, apareció debajo un fallo de
   la decisión 102: `intervaloEntreTonicas` metía una octava de más cuando la tónica de
   partida y la de destino tenían **la misma letra** (do → do♭, la → la♭), y eso
   descartaba tonos enteros en silencio. Con las dos cosas, los cuatro topes funcionan al
   100 %: de 51 de 1 452 y 226 de 1 980 transportes imposibles, a **0 y 0**. Comprobado
   además que el transporte es correcto, no solo posible: en los 1 980 transportes del
   banco, cada nota conserva su grado en la tonalidad nueva.
2. ~~**El reparto puede repetir tonalidad**~~ **HECHO** el 25/9 (decisión 110): reparte por
   rotación y no por sorteo, así que no repite ninguna mientras queden tónicas libres
   (de 3 repeticiones de 8 a 0). El configurador enseña la vuelta entera al generar el
   enlace.
3. **Unos pocos fragmentos están escritos altos.** `A3-2-09` y `A3-2-10` llevan el «bajo»
   entre do4 y fa4, no en registro de bajo; transportados hacia arriba llegan a si4.
   No es cosa del transporte —que conserva el registro ±6 semitonos— sino de cómo están
   escritos. Son de la misma familia que el punto 1 de aquí abajo.

## Te toca a ti

Cosas que he pedido y siguen abiertas. Las pongo todas juntas porque se han ido
quedando por el camino en distintas sesiones.

1. **A3-2-10, armadura equivocada.** El fragmento `la mi | do la | mi` lleva en tu
   partitura **un sostenido**, pero está en **la menor** (lo prueba el sol♯ de la
   soprano) y acaba en semicadencia sobre la dominante. La aplicación ya lo lee
   bien, pero mientras la armadura diga otra cosa seguirá marcado con (?).
   Hay que ponerle armadura de Do M / la m en los **dos** archivos de A3-2, el de
   bajos y el de sopranos.
2. ~~**Los fragmentos sin subdominante antes de la dominante final**~~ **CERRADO** el
   25/9 por Diego: «es porque en esas lecciones aún no se ha visto la subdominante». Eran
   110 en total; 56 caían en lecciones sin ninguna subdominante en su lista y los otros 54
   estaban en A3-4 … A3-8. Queda como dato, no como tarea.
3. ~~**Los 4 avisos de conducción de voces**~~ **YA NO LOS HAY.** Vuelto a medir el
   25/9 sobre el banco entero: el modelo produce **0 avisos**. Eran A3-2-08, A3-2-09
   (octavas y quintas por movimiento directo) y A3-5-11, A3-5-12 (una séptima que pasa a
   otra voz), y se han ido cayendo por el camino con los arreglos de estas sesiones. No
   hay nada que decidir.
4. ~~**Los cinco acordes fuera de su lección**~~ **CERRADO** el 25/9/2026. Con la decisión
   101 la lista de acordes de cada lección corrige, y eso destapó cinco respuestas del
   banco que no cuadraban con su lección. Los cinco están resueltos y **el banco da ahora
   0 acordes modelo fuera de su lección**. Quién hizo qué:
   - `A3-3-04` bajo n2 · IV 5/3 — **Diego**: quitada la opción. A3-3 no tiene ninguna
     subdominante en su lista, así que la nota se queda con su `+4`.
   - `A3-7-04` bajo n2 · IV 7 — **Diego**: quitada la opción; la nota se queda con el 6/5.
   - `A3-8-08` bajo n12 · V/V 6/5̸ — **Diego**: en vez de añadir el acorde a la lección,
     le ha puesto al fragmento una **modulación a Re M en la nota 12**, de modo que ese
     acorde vuelve a leerse `V|65d` en su tonalidad, que sí está en la lista.
   - `A3-7-09` bajo n2 · IV 6/5 — **Diego: «está bien, el acorde IV 6/5 está incluido en
     esa lección»**. Era la lista la que se quedaba corta, no el fragmento: A3-7 se llama
     «II7 y IV7» y tenía `II|7 II|65 II|43 II|42` pero de IV solo `IV|53` y `IV|6`.
     Añadido `IV|65` a los 13 fragmentos de A3-7.
   - `A3-5-12` bajo n6 · II 6/5 — **Diego: «no puede ser II6/5, ha de ser IV o II6. Mejor
     IV»**. La nota (fa, la 6.ª del bajo) pasa de `["65","6","53"]` a `["53","6"]`: el
     modelo es **IV 5/3** y **II 6** sigue admitido. El 6/5 no estaba en el repertorio de
     cifras de A3-5, así que de paso desaparece de sus etiquetas.

   **Y el contenido de A3-7, puesto entero** (Diego, 25/9: «si miras el contenido en
   cifrados de la lección A3-7, verás que incluye todas las inversiones tanto del II7 como
   del IV7; ¿puedes establecer tú el contenido de esa lección?»). Tenía razón: el
   repertorio de CIFRAS de A3-7 ya llevaba `7 65 43 42`, así que la lista de ACORDES es la
   que no le hacía justicia a una lección llamada «II7 y IV7». El IV7 tiene ahora las
   mismas cuatro posiciones que el II7:

   `I|53 I|6 VI|53 IV|53 IV|6 IV|7 IV|65 IV|43 IV|42 II|53 II|6 II|7 II|65 II|43 II|42 V|53 V|7+ V|6 V|65d V|+6 V|+4 VII|6 I|64`

   - **Y también en A3-8**, porque las listas son **acumulativas** —cada lección contiene
     la anterior— y el `IV|65` que le puse antes solo a A3-7 rompía esa propiedad.
     Comprobado: las ocho lecciones vuelven a acumular.
   - **Qué cambia de verdad, medido.** En el alumno, el cartel «En esta ficha entran» pasa
     de decir `IV7 (6/5)` a `IV7 (7 6/5 4/3 4/2)`, que es lo que la lección enseña. En las
     opciones que se le ofrecen, **nada**: 0 de las 1 123 notas del banco cambian, y las
     melodías de soprano de A3-7 y A3-8 siguen con sus 197 opciones en 58 notas. Es lógico:
     la lista de acordes **filtra** lo que el fragmento ya propone, no inventa opciones
     nuevas. O sea que esto es una declaración de contenido —y quedará aceptada el día que
     un fragmento use un IV 4/3—, no un cambio de comportamiento.
   - **De paso, una corrección a lo que decía aquí antes:** `leccionAcordes` no se usa
     «solo en la armonización de soprano». Desde la decisión 101 es también el filtro de
     corrección en las cuatro fichas, y desde la 92 es de donde sale el inventario de
     acordes que ve el alumno.

   El configurador señala solo estos casos: la ficha sale tachada y en rojo, el globo la
   tacha igual y bajo la tabla aparece un aviso que las nombra.

5. ~~**Las dos melodías de soprano de A3-3 que piden el VI**~~ **RESUELTO** el 25/9, y
   tenías razón tú: no era que pidieran el VI, era el tono mal puesto.
   - `A3-3-08` pasa de **Do M a la menor**: la melodía `la si do` es 1-2-3 de la menor
     (la misma de `A3-3-07`, que ya estaba en la menor), y el bajo `do re do`, que en Do M
     era I - VII6 - I, en la menor es **I6 - V4+2 - I6**, o sea una inversión del V7, que es
     justo de lo que va la lección. Encaja mejor en los dos sentidos.
   - `A3-3-16` pasa de **Si♭ M a sol menor**: `sol la si♭` es la transposición exacta de
     `A3-3-07`. No tiene bajo, así que no había nada más que tocar.
   - Con eso el banco se queda en **0 avisos**.
6. ~~Subir a GitHub~~ **HECHO** el 25/9: la versión **20260925-1240** está publicada,
   con el banco de 132 fragmentos.
7. **La carpeta `Práctica armónica — resultados` NO está vacía.** Me dijiste que la
   borrara solo si lo estaba, y no lo está: dentro siguen **la hoja de respuestas**
   («Práctica armónica — resultados») y **el formulario** («Práctica armónica — entrega
   de resultados»), que son los que usa la recogida. La carpeta que hay en la raíz de tu
   Drive con ese nombre es esta misma, dentro de `2 RESULTADOS (lo que recibo)`. No he
   borrado nada.
8. ~~**Monta el cuaderno**~~ **HECHO** el 25/9/2026, instalado por mí en tu hoja a
   petición tuya. En «Práctica armónica — resultados» hay ahora un proyecto de Apps
   Script llamado **«Cuaderno de práctica armónica»** con el código pegado, `montarCuaderno`
   ejecutado y el disparador `alEnviar` puesto (De una hoja de cálculo · Al enviarse el
   formulario). La pestaña **Cuaderno** ya existe y se rehace sola con cada envío.
   - **Un fallo del script, corregido:** `bloqueAlumnos_` llamaba a `getRange` con cero
     columnas cuando ninguna respuesta traía contenidos declarados, y reventaba entero
     («The number of columns in the range must be at least 1»). Ahora, si no hay
     contenidos, escribe una línea que lo dice y sigue. Corregido también en la copia del
     proyecto, `claude/herramientas/MontarCuadernoPractica.gs`.
   - **Lo que hoy se ve y lo que no.** El bloque de CALIFICACIONES funciona (con la
     entrega de prueba del 23/9 sale tu 9,5 en verde). Los bloques 2 y 3 —contenidos de
     la clase y semáforo por alumno— salen vacíos, y es esperable: la columna
     «Contenidos del curso: fallos por apariciones» llega **en blanco**, porque los
     fragmentos del banco todavía no llevan contenidos declarados (el paso 4 de la
     etapa 8b). Lo que **sí** llega con datos es «Acordes: fallos por apariciones».
     Pendiente de tu decisión: si quieres, el cuaderno puede usar esa columna como
     sustituta mientras no etiquetes contenidos, y el semáforo funcionaría desde ya.

   Para referencia, lo que era: cuando un alumno pulsa «Enviar al profesor»,
   su práctica cae como **una fila más** en la hoja de respuestas del formulario. Esa hoja
   es un registro en bruto —una fila por entrega, quince columnas de datos—: sirve para
   guardar, no para calificar. El **Cuaderno** es una segunda pestaña dentro de esa misma
   hoja que convierte ese registro en lo que de verdad miras: **un alumno por fila y una
   práctica por columna, con su mejor nota de primer intento**, más un resumen de qué
   contenidos falla la clase entera y un semáforo por alumno. Lo hace un pequeño programa
   que se guarda dentro de la hoja (`MontarCuadernoPractica.gs`, en el proyecto, carpeta
   `claude/herramientas/`). Se instala una sola vez:
   1. Abre la hoja «Práctica armónica — resultados».
   2. Menú **Extensiones → Apps Script**. Se abre un editor con un archivo vacío.
   3. Borra lo que haya, pega dentro el contenido de `MontarCuadernoPractica.gs` y guarda.
   4. Arriba, en el desplegable de funciones, elige **`montarCuaderno`** y pulsa Ejecutar.
      Google te pedirá permiso la primera vez: es tu propia hoja, dale a permitir.
   5. Elige ahora **`instalarDisparador`** y ejecútala también.
   A partir de ahí el Cuaderno se rehace solo cada vez que llega una entrega. Si no lo
   montas no se pierde nada: las respuestas siguen guardándose en la hoja; lo que no
   tendrás es la tabla de calificaciones hecha.
9. ~~**Ponles título a las fichas**~~ **HECHO lo que me tocaba** el 25/9 (decisión 109).
   Al mirarlo apareció un fallo que no estaba anotado: el nombre automático salía de los
   fragmentos que le habían tocado a cada alumno, así que **dos alumnos de la misma ficha
   podían acabar con nombres distintos** y sus filas no se agrupaban en el Cuaderno. Ahora
   sale del filtro, es idéntico para todos y lleva un código de cuatro caracteres que
   distingue unas fichas de otras. Y al generar un enlace sin título, el configurador te
   avisa diciéndote con qué nombre va a salir.
   Sigue siendo mejor que le pongas el tuyo («Ficha 1 · El 6/4 cadencial»): el automático
   distingue, pero no dice de qué va.
10. **Fragmentos señalados: resueltos.** `A3-5-11` arreglado (decisión 75) y los otros
   cuatro —`A3-1-29`, `A3-2-11`, `A3-3-04` y `A3-4-04`— confirmados correctos por ti
   el 26/9. Queda anotado para no volver sobre ello: **que el bajo y la soprano tengan
   distinto número de notas es deliberado**, son dos ejercicios distintos sobre el mismo
   fragmento, no dos voces que deban cuadrar.

   Para lo que venga, los fragmentos se abren ahora de un clic: pega el id en la casilla
   «Ir a un fragmento por su id», sobre la tabla del banco, o abre directamente
   `configurar.html#id=<el id>` (decisión 74).
11. ~~**Tres síncopas armónicas que hay que arreglar a mano**~~ **YA NO LAS HAY.** Vuelto
   a medir el 25/9: el banco tiene **0 síncopas armónicas**. Las tres que había se
   arreglaron en su momento y el apunte se quedó sin actualizar. Lo que decía, por si
   vuelve a aparecer alguna:
   - **`A3-3-21`** notas 6→7 — do3 I6 → la2 I: **el mismo acorde**.
     <https://djvgon.github.io/armonizar/configurar.html#id=A3-3-21>
   - **`A3-5-12`** notas 6→7 — fa3 V4/2 → sol3 V: **dos dominantes**. Ojo, este arrastra en
     esa misma nota el aviso de la séptima que no baja (el fa del bajo sube a sol): es el
     mismo problema visto dos veces y se arregla de una vez.
     <https://djvgon.github.io/armonizar/configurar.html#id=A3-5-12>
   - **`A3-8-05`** notas 3→4 — do♯3 V6/5̸ → re3 V: **dos dominantes**.
     <https://djvgon.github.io/armonizar/configurar.html#id=A3-8-05>

   Y una decisión menor que tomé yo y puedes vetar: **`V → V7` sobre el mismo bajo queda
   exento**. Con tu regla tal cual saltaban además los cuatro I–V–V7–I de A3-1
   (`A3-1-08`, `A3-1-09`, `A3-1-30`, `A3-1-32`), que son la fórmula de la primera lección.
12. ~~**Los II 5/3 en modo menor**~~ **CERRADO** el 25/9 por Diego: «probablemente los
   casos de II5/3 a los que te refieres son introducidos previamente por un II6», que es
   justo su criterio («en menor, II6 o II6 → II5/3; el II5/3 suelto, no»). No hay nada que
   cambiar. Por si vuelve a hacer falta la lista, eran: `A3-4-05` soprano n4 · `A3-4-07`
   bajo n5 · `A3-4-10` soprano n4 · `A3-5-02` soprano n3 · `A3-5-03` soprano n5 ·
   `A3-5-08` bajo n5 · `A3-5-10` soprano n4 · `A3-5-11` soprano n6 · `A3-5-15` soprano n5
   y n12 · `A3-6-12` soprano n3 · `A3-7-05` soprano n2 · `A3-7-06` soprano n2.
13. **Faltan fragmentos con cadencia rota y con cadencia frigia.** Clasificadas las
   cadencias finales del banco: 67 auténticas perfectas, 19 imperfectas con la
   soprano en 3̂, 18 auténticas sin melodía, 6 semicadencias, 3 imperfectas con la
   soprano en 5̂, **2 frigias** y **0 rotas** — ni al VI ni al IV6. Los nueve acordes
   de VI del banco están todos en medio de la frase, ninguno detrás de la dominante
   al final. Si la cadencia rota entra en el temario —y el cuadro de fórmulas por la
   soprano la da hecha desde 7̂–1̂, 2̂–1̂ y 4̂–3̂—, **hacen falta fragmentos nuevos**.
   De frigias hay dos: pocas, si quieres que se practiquen.

## Los cinco puntos en marcha

Los que Diego pidió incorporar el 25/9/2026, con su instrucción de proceder **«un punto
cada vez, compruebo que funciona y pasamos al siguiente»**.

1. **Función tonal por contexto (VI y IV6).** **HECHO Y CERRADO** el 25/9
   (decisiones 86 y 88). El IV6 no necesitaba regla: sus 9 apariciones son todas
   `I → IV6 → V`. El VI sí, y con el criterio de Diego —subdominante son «las sonoridades
   sobre movimientos del bajo que preparan la dominante»— es **S** siempre que vaya hacia
   la dominante, directamente o pasando por otra subdominante; solo es **T** cuando
   resuelve una dominante (la cadencia rota). En el banco, 15 de los 16 VI son ahora
   subdominante; el único que sigue siendo tónica es `A3-8-01`. De propina, el **6/4 cadencial solo cabe en parte
   fuerte** (decisión 87), y «fuerte» se mide respecto del ritmo armónico: si el tiempo
   está dividido, la cabeza de cualquier tiempo vale (decisión 89).
2. ~~**Cifrado distinto según el tipo de ficha**~~ (decisión 90, **derogada**). Se hizo el
   25/9 y Diego la revocó ese mismo día: en la armonización de bajo el alumno respondía el
   grado del bajo en arábigo y en los otros tres tipos la fundamental en romano. Ahora, por
   la **decisión 113**, los cuatro tipos piden lo mismo —tonalidad · función · fundamental ·
   inversión— y el grado de la escala del bajo vuelve a ser el circulito sobre la nota.
3. **Los circulitos de grado.** **HECHO Y CERRADO** el 25/9 (decisiones 91 y 113): un solo
   interruptor con dado · oculto —el estado «pedido» se fue con la 113—, más la casilla
   «dar los grados solo en el primer fragmento», que en una ficha los pone en el 1.º y los
   quita en los demás, en los cuatro tipos. Lo de pedirlos solo cuando el bajo se ajuste a la regla de la octava queda
   **descartado por Diego**: darlos en unas notas y no en otras señalaría dónde se aplica
   la regla, que es lo que el alumno tiene que reconocer. Todos o ninguno, por fragmento,
   que es lo que ya hacía el dibujo.
4. **La cabecera «En esta ficha entran» · el inventario sin posiciones · la doble fila de
   funciones en el pivote.** Las dos primeras, **HECHAS** el 25/9 (decisión 92): la fila
   lista los acordes de toda la ficha sin inversiones y no cambia de un fragmento a otro.
   **Falta la tercera**: la fila de funciones ha de partirse en el acorde pivote, con la
   función en la tonalidad anterior y en la nueva, como ya hace la fila de grados.
5. **La regla del modo menor frente al relativo mayor.** **HECHA** el 25/9
   (decisión 97): si aparece la sensible de la relativa menor, el pasaje está en menor, y
   se decide así **antes** de cualquier otra prueba, con bajo o sin él. En el banco no
   cambia nada —ninguno de los 132 fragmentos en mayor lleva esa sensible—: es una
   barandilla para lo que se importe a partir de ahora. Y con su subregla del **relieve**
   (decisión 98) queda resuelto el único hueco que le quedaba: el do♯ que fuera un V/vi de
   paso en Fa mayor. **Los cinco puntos, cerrados.**

## Pendiente, por orden

**1 · Recogida de resultados** (etapa 8b). En marcha, arriba.

**2 · La interfaz en el móvil.** **El horizontal, hecho** el 25/9 (decisión 99): corte
por altura y preámbulo recortado. El preámbulo pasa de 504 a 210 px, las paletas quedan
fijas abajo y la casilla activa está siempre a la vista sobre ellas; antes, al abrir un
ejercicio en el móvil en horizontal **no se veía ni una nota**. Escritorio y tableta, sin
tocar. Los otros dos arreglos baratos —paletas fijas y vista que sigue a la nota activa—
ya estaban.

Las **paletas**, apretadas en dos vueltas: la 111 (rótulo a la izquierda) y la 112
(renglones pegados y sin paleta de tonos donde no hay modulación). De 37 a **25 %** de la
pantalla en vertical y de 69 a **43 %** en apaisado; y en el fragmento que no modula —que
es el caso corriente— a **20 %** y **33 %**. Queda una palanca más, sin hacer porque Diego
prefiere los tres renglones a la vista: **enseñar solo la paleta que toca**, que dejaría la
barra en un 12 %.

Y el **tamaño**, arreglado el 25/9 (decisión 115): el fragmento de pocas notas se
estiraba hasta 560 px de ancho y, como el SVG escala entero, crecía un 77 % —734 px de
alto en una pantalla de 844—. Ahora todos van a escala 1, corto o largo.

Queda el **vertical**, y solo lo arregla lo caro: el **reflujo en varios sistemas**
(1109 px de música en una caja de 374), que es reescribir la disposición de
`partitura.js` —casillas, circulitos, filas de función y tonalidad y globo pasan a
calcularse por sistema—. Las medidas y las opciones, en `ESPECIFICACION.md`, sección
«Pendiente: la interfaz en el móvil».

**3 · Los contenidos del curso, fase B** (decisión 65). Diego prepara las listas de
los tres cuadros de sintaxis —verde (cadencias, prolongaciones, secuencias), azul
(préstamos modales, dominantes y subdominantes secundarias, modulación diatónica y
más adelante enarmónica) y uno nuevo de armonía alterada—. Lo acordado sobre cómo
se identifican:
- **La etiqueta es del modelo, no de la respuesta**: el tipo de cadencia sale de los
  dos últimos acordes del banco (V→I auténtica, V→VI rota, →V semicadencia, IV→I
  plagal), no de lo que ponga el alumno.
- **Secuencias y prolongaciones son rangos**, no notas: hay que marcar «de la nota 3
  a la 8» y etiquetarlo. Eso es un selector de rango en la tabla de revisión, dentro
  de «El fragmento en curso».
- La idea de Diego para las prolongaciones —que el bajo siga la regla de la octava
  fuera de las cadencias— **se puede calcular**, no hace falta declararla: el motor ya
  sabe qué cifra corresponde a cada grado del bajo en la RO.
- **La ortografía armónica queda fuera** (decisión 65): el alumno no escribe las voces.

**4 · El resto del cuadro azul** (decisión 49). Préstamos modales del homónimo
menor con apóstrofo (`II'`); las demás dominantes secundarias (V/IV, V/VI…), que
hoy solo contemplan el V/V; la sexta aumentada en menor. El informe sobre cómo se
representan los préstamos en los conservatorios está en
`PRESTAMOS-MODALES-NOTACION.md`.

**4 · Etapa 4b.** Las normas de enlace de tu pauta de corrección, incorporadas a
la conducción automática de voces (decisión 22).

**5 · Etapa 5b.** Generador de bajos por combinación de fragmentos válidos de la
regla de la octava, con modulación por acorde pivote.

**6 · Etapa 6.** *Schemata* de IJzerman: marchas progresivas, Romanesca,
Quiescenza; respuestas por combinación.

**7 · Etapa 9.** Análisis sobre partitura real, al estilo de NEO: imagen con
puntos marcados por el profesor, o vídeo que se detiene en los puntos de cifrado.
Propuesta del 20/9/2026, pendiente de decidir si entra.

**Mejoras pequeñas anotadas.** Dibujar el bajo pinchando en un pentagrama como
alternativa al texto; constructor de cifras al estilo de teoria.com como
alternativa a la paleta; corrección inmediata nota a nota como opción.

## Cosas que conviene tener presentes

- **Las respuestas viajan con el ejercicio.** El banco es un archivo público y las
  fichas se resuelven en el navegador: un alumno curioso puede leer las
  soluciones. Para practicar no importa; si alguna vez quieres que una ficha
  cuente como examen, hace falta corregir en el servidor (está previsto dentro de
  la etapa 8b).
- **`preferir` no cambia nada todavía.** La opción «sobre el grado 6 descendente,
  la respuesta modelo es +6» funciona, pero en el banco actual no hay ningún
  fragmento donde el 6.º descendente admita a la vez el II4/3 y el +6. Se notará
  cuando entren fragmentos de A3-6 y A3-7 con esa doble lectura.
- **Datos de menores.** Decidido el 23/9/2026: todo se queda dentro del Workspace
  murciaeduca.es. La aplicación no guarda ni envía nada por su cuenta; la
  identidad la pone Google (correo del centro verificado) o Classroom. Queda por
  hacer lo de siempre: no recoger más de lo que vayas a usar y que los alumnos
  sepan qué se registra.
- **Repetir una ficha no es repetir el mismo ejercicio.** Cada ficha del banco
  saca sus fragmentos al azar, así que la segunda vuelta mide de verdad. Un
  ejercicio fijo (`#e=`) sí es el mismo: ahí el segundo intento ya sabe la
  respuesta.

## Dónde está cada cosa

| | |
|---|---|
| Carpeta de trabajo | Drive murciaeduca.es › `3. RECURSOS - DOCENTE` › `Recursos de Claude` › `APLICACIÓN WEB PARA ARMONIZAR MELODÍAS`, repartida en tres (decisión 62) |
| · lo que se publica | `1 WEB (subir a GitHub)` — arrastra **todo** su contenido a GitHub, sin elegir |
| · lo que recibes | `2 RESULTADOS (lo que recibo)` — el formulario y la hoja de respuestas |
| · lo que permanece | `3 PROYECTO (documentación y fuentes)` — documentos, guías y `ejemplos/` con tus `.mscz` |
| Publicada en | <https://djvgon.github.io/armonizar/> (repositorio `armonizar`, cuenta `djvgon`) |
| Partituras de las lecciones | `3 PROYECTO …/ejemplos/Fragmentos por lecciones/` (archivos `.mscz` de MuseScore) |
| Decisiones, numeradas | `3 PROYECTO …/ESPECIFICACION.md` |
| Esta bitácora | `3 PROYECTO …/BITACORA.md` |
| Cómo publicar | `3 PROYECTO …/PUBLICAR-EN-GITHUB.md` |
| Revisiones del banco | `3 PROYECTO …/REVISION-DE-FRAGMENTOS.md`, `REVISION-A3-8.md` |
| Notación de préstamos modales | `3 PROYECTO …/PRESTAMOS-MODALES-NOTACION.md` |
| Scripts de Apps Script | proyecto «Mis clases» de Claude, `claude/herramientas/` · el de la recogida está también en tu cuenta, como proyecto «Practica armonica - crear formulario de resultados» |
| Formulario y hoja de resultados | `2 RESULTADOS (lo que recibo)`, dentro de la carpeta del proyecto |

Todo esto se copia además al proyecto «Mis clases» de Claude, para que cualquier
sesión nueva lo lea antes de empezar.

## Historial de entregas

| Versión | Qué llevaba |
|---|---|
| 20270101-0740 | **Que no salgan siempre los mismos fragmentos** (Diego, 1/1/2027). Al abrir una ficha van delante los fragmentos que ese alumno no ha visto; después, los que solo ha visto en otro tipo de ejercicio («repetido a medias») y, al final, los ya hechos en este; en cada montón, primero el que vio hace más tiempo. Visto es haber pulsado «Comprobar». Sin cuenta, sin historial o si el registro no contesta en dos segundos y medio, se sortea como antes. Lo anterior al 29/12/2026 por la tarde no cuenta: ese día varios nombres pasaron a otra música, así que **un nombre ya usado no se da nunca a otra música**. `Banco.elegir` en `js/banco.js`, `Puente.vistos` en `js/puente.js` y `iniciarFicha` en `js/app.js`. |
| 20261231-1015 | **En el teléfono, la página ya no se sale por la derecha** (Diego, 31/12/2026, en su iPhone). Los botones de escuchar y el instrumento van en los renglones que hagan falta: en uno solo no cabían y ensanchaban la página del ejercicio. Lo mismo en el Cuadro de cifrados y en Estructuras. Los campos llevan letra de 16 px en el teléfono, porque el iPhone amplía la página al tocar uno más pequeño y así se queda; el recuadro del correo y del código es de la pieza común y se arregla allí. |
| 20261231-1000 | **Textos más claros en la entrada de una ficha** (Diego, 31/12/2026). «Para acceder a esta aplicación, sigue estos tres pasos:», con los pasos en frases enteras y en lista: «Escribe tu correo de estudiante.», «Recibes un código en ese correo.» y «Con el código, accedes a la ficha.». Aquí solo cambian los tres pasos (`NOVEDAD`, en `js/puente.js`); lo demás está en `puente-de-mando/pieza/1.0.0/barra.js` (PR 37). |
| 20261230-2300 | **La entrada y la cuenta, recogidas** (Diego, 29 y 30/12/2026). Dentro, el nombre y «Salir» dejan de ocupar una banda: son un círculo con las iniciales en la franja oscura, y al pulsarlo salen el nombre, «App en orden» y «Salir». Si algo va mal, sale el recuadro entero de siempre. En la entrada de una ficha, «Para acceder a la app, sigue estos tres pasos», el aviso de que las fichas se guardan solas, que se quita solo pasado el 17/1/2027 (`NOVEDAD`, en `js/puente.js`), y sin menú. `js/puente.js` y `css/estilo.css`; el aspecto vive en `puente-de-mando/pieza/1.0.0/barra.js` (PR 26, que ha de estar publicada antes). |
| 20261230-1025 | **El final de la ficha, sin dragón** (Diego, 30/12/2026: «demasiado infantil»). En su lugar, un pentagrama que avanza hacia la doble barra: «Da Capo» lejos del mínimo, «accel.» mejorando, acento y coma de respiración cuando casi, y doble barra con calderón y *sfz* al superarla. Se dibuja en un segundo, no suena y no descarga nada, así que sale también sin conexión. «¡Te falta solo…!» pasa a un segundo renglón. Los umbrales, los textos, la nota y lo que se guarda no cambian. `bloqueFinal` en `js/app.js` y `css/estilo.css`; `img/dragon-*.png` se quedan, sin uso, para poder volver atrás. |
| 20261229-1450 | Índice nuevo de A4, en el orden de Diego: del 13 al 25, con las dominantes secundarias en tres temas (15, V/V; 16, V/II y V/IV; 17, V/VI y V/III). La modulación al V pasa del 13 al 19 y la modulación al relativo, del 14 al 20; los enlaces, los QR y los bancos guardados de antes se traducen al leerlos (`INDICE_ANTERIOR`, `indice: 2`). Entran 61 frases revisadas por Diego: 50 con V/V, 6 que modulan al V, 3 al relativo, 1 de serie de quintas y 1 con II6/5. QR nuevos `dsv` para el tema 15 |
| 20261229-1115 | **El banco se envía desde el Configurador** (29/12/2026; Diego: «Es un verdadero tostón»). Un solo botón, «Actualizar ida y vuelta», trae lo que en lo publicado es más nuevo y manda a la base de datos del registro los fragmentos cambiados, con su sesión de profesor; un programa de GitHub (`.github/workflows/publicar-banco.yml`, que usa `puente-de-mando/armonizar/recoger-banco.mjs`) mira cada pocos minutos, resuelve cada fragmento como lo haría un alumno y publica solo lo que sale bien; esas publicaciones no cambian la marca de versión ni añaden fila aquí: quedan en la historia de `banco.json`. Lo que no pasa se apunta en `banco-retenido.json`, con el motivo, y el semáforo lo dice. El semáforo dice qué hay sin enviar, publicándose, retenido, más nuevo en lo publicado o cambiado en los dos sitios; para saberlo se guarda la huella de la última versión igual en ambos (`armonizar.banco.base`, con `Banco.huellaEntera`). «Descargar banco.json» queda como reserva. Solo `configurar.html`, `js/configurador.js` y `js/banco.js`; no cambian las fichas ni el banco. |
| 20261229-0922 | **El enlace a un fragmento abre ese fragmento** (29/12/2026): `index.html#ej=A-10-04`, que es como enlaza la vista de profesor, solo se buscaba entre los ejercicios de fábrica; avisaba de que no existía y salía el primero. Ahora, si no es de fábrica, se busca en `banco.json`. Se abre en armonización de bajo, que es el tipo que vale cuando el enlace no dice otro, y en soprano si el fragmento solo tiene melodía. Los que no están cerrados siguen sin abrirse. Solo `js/app.js` (`ejercicioDesdeURL`). No cambian las fichas, ni el banco, ni ningún texto. |
| 20261228-1522 | **Las reglas de enlace, según Diego** (28/12/2026). (1) No hay síncopa si el acorde ya sonaba desde el comienzo del compás (I6 – I, y I6 en el siguiente); repetirlo sin mover el bajo sobre la parte fuerte sigue contando como error. (2) El V/V puede venir del V: lo que cuenta es que resuelva en el V. (3) Regla de la octava: V6 – V/V+6 – V y V – IV6. (4) Entre dos frases no se limita la sucesión: tras un silencio, o en las notas que el banco señale con el campo nuevo `frases`. Medido en los 143 cerrados: ninguna solución cambia, nada en Bajo, y nueve fragmentos admiten más respuestas en Soprano (`A-6-01`, `A-6-03`, `A-6-10`, `A-6-14`, `A-7-23`, `A-9-09`, `A-9-13`, `A-14-08`, `A-14-09`) |
| 20261228-1420 | **La solución que se enseña en Soprano, con los acordes de su propio bajo, en `A-6-03`, `A-14-08` y `A-14-09`** (Diego, 28/12/2026): la que salía incumplía una regla de enlace —síncopa, octavas seguidas, 6/4 sin resolver, la sensible del bajo que no sube—. Solo cambia cuál de las respuestas admitidas va primero; las que valían siguen valiendo. En `A-14-08` la nota 2 se queda en V6. Y **`A-5-32` pasa de 4/4 a 3/4**, en Bajo y en Soprano: tres negras en el primer compás y una en el segundo, con dos silencios; así el V7 repetido cae entre dos tiempos débiles y ya no hay síncopa. Mismas notas y mismas respuestas. Solo `banco.json`. |
| 20261228-1345 | **El 6/4 que no cierra la frase, la síncopa como advertencia y `A-14-09` en seis compases** (Diego, 28/12/2026). (1) El 6/4 cadencial puede pasar a V+4, que baja a I6: es el uso no cadencial del tema 9 del libro (4.3), y el programa lo rechazaba en su propia solución de `A-12-01`, en Bajo. Cambian cinco enlaces, en `A-11-11`, `A-11-12`, `A-11-13`, `A-12-01` y `A-14-08`; ninguna solución. (2) La síncopa armónica no está prohibida, es poco frecuente: un fragmento puede admitir la suya (`sincopaAdmitida`, en la voz, fuera de la huella), y al acertar se le explica al alumno con el texto de Diego. Hoy, solo `A-7-22`, en Soprano, notas 3 y 4, que no tenía ninguna respuesta que saliera bien. En lo demás la síncopa sigue contando como error. (3) `A-14-09` se queda en su primera frase, los seis primeros compases —va a Si♭ mayor y vuelve a sol menor—: el enlace que se rechazaba en Bajo, V → II6/5, era del final. El fragmento entero, de diez compases, está en la versión anterior de `banco.json` (`98ff5fd`). `enlaceValido`, `enlaceAlumno` y `sincopaBajo` en `js/reglas.js`, `ejercicio` en `js/banco.js` y `pintarResultado` en `js/app.js`. |
| 20261228-1045 | **El acorde pivote, en Soprano, se juzga en la tonalidad nueva** (28/12/2026): las reglas de enlace y la síncopa leían el grado de la casilla de arriba —el de la tonalidad que termina— como si fuera de la nueva, y juzgaban otro acorde: unas veces salía en rojo un enlace correcto y otras no se avisaba de uno incorrecto. Ahora leen el de la casilla de abajo; si la modulación no se anuncia y hay una sola casilla, el mismo acorde leído en la tonalidad nueva. Afecta a las modulaciones en Soprano (A-14-07, A-14-08 y A-14-09). En Bajo, la segunda lectura del pivote ya no descarta acordes por un doblado que nadie ha escrito; con el banco de hoy no cambia ningún resultado. `corregir` en `js/app.js` y `enlaceAlumno` en `js/reglas.js`. No cambia ninguna regla ni ningún fragmento. |
| 20261228-0813 | **La tonalidad en rojo se puede tocar** (Diego, 28/12/2026): el mismo defecto que la función, cuando las tonalidades se piden. Después de «Comprobar», tocar la casilla de tonalidad no hacía nada; ahora reabre el ejercicio y el cursor se queda en ella. Con la solución a la vista sigue cerrada. Un dato nuevo, `filaTonalidad.reabre`, que pone `prepararModulacion` en `js/app.js` y lee `js/partitura.js`. No cambia el dibujo, ni cómo se corrige, ni lo que se guarda. |
| 20261228-0715 | **La función en rojo se puede tocar** (Diego, 28/12/2026): después de «Comprobar», la casilla de función no respondía al tocarla, aunque estuviera mal; había que tocar el cifrado o la fundamental para reabrir el ejercicio. Ahora las tres lo reabren, y el cursor se queda en la función tocada. Con la solución a la vista sigue cerrada. Una condición en `js/app.js` (`prepararFunciones`) y otra en `js/partitura.js` para que la casilla vacía corregida conserve su borde liso. No cambia cómo se corrige ni lo que se guarda. |
| 20261227-2104 | **Lo que se practica se guarda solo** (274; Diego, 21 y 22/12/2026). El alumno entra con su cuenta del centro y cada ficha terminada queda guardada, llegue o no al mínimo: fuera «Enviar al profesor», el formulario relleno, el informe para copiar y `envio.json`. Archivo nuevo, `js/puente.js`, que es lo único que habla con la pieza común (`djvgon/puente-de-mando`). Las fichas repartidas piden haber entrado; la práctica libre, no. Al recargar se conserva el primer intento del ejercicio a medias. En Contrapunto, el título empieza por el código de su lección, `Co-2` (los enlaces repartidos como `Co-1` se guardan como `Co-2`), y «Ver la solución» no sale hasta el primer «Comprobar». Los valores de la fila son los de siempre (`Envio.valores`), con el nombre vacío. Con cada «Comprobar» de Contrapunto va también lo que se le daba al alumno: la voz y, en los retardos sueltos, qué nota y en qué nivel. El enganche es el de `puente-de-mando` (`armonizar/enganche.patch`, 24/12/2026), sobre `20261222-1145` con el `banco.json` del 25/12/2026 (commit `c4a2a4c`: `A-8-08` y `A-8-13`, de Diego), que no se toca. Comprobado en un navegador de pruebas, contra una copia de la base de datos con alumnos inventados. **Sin probar en Safari ni en un móvil de verdad.** Para volver atrás: los archivos de `v2026.12.24-estable`, con `envio.json`, pero con el `banco.json` que haya publicado, y una marca más alta que esta. Mientras haga falta, el formulario no se cierra |
| 20261222-1145 | **Una ficha ya no se atasca después de corregir un ejercicio** (22/12/2026; lo encontró quien prepara el registro, al probar el enganche): cuando el alumno vuelve a tocar una casilla de un ejercicio ya comprobado, la página apunta qué casillas se han tocado (`estado.tocadas`), y ese apunte no se borraba al cargar el ejercicio siguiente. Si el siguiente tenía **más notas**, contestar en las que sobraban daba un error de la página («Cannot set properties of undefined»): la respuesta se guardaba, pero la casilla no se pintaba ni se pasaba a la siguiente. Ahora `cargar()` borra el apunte: **una línea** en `js/app.js`. Ese apunte no lo lee nadie, así que no cambia ninguna nota ni nada de lo que se envía. Reproducido con la versión publicada y comprobado con el arreglo en un navegador sin ventana, entrando por el QR del tema 10 con el sorteo fijado (`probar-atasco.js`): antes, seis errores en el ejercicio de cinco notas que sigue a uno de tres; después, ninguno. |
| 20261221-2045 | **Los QR de los temas 13 y 14 ya dicen su número** (Diego, 21/12/2026): los códigos `a410` y `a411` abrían fichas tituladas «Modulación al V · …» y «Modulación al relativo · …». Los dos guiones de calificaciones sacan el tema del principio del título —«Tema N», «A-N»—, así que esas prácticas se quedaban sin tema: sin casilla en «Entregas» y fuera de la cuenta del trabajo individual. En `f.html`, el rótulo de esos dos códigos pasa a ser «Tema 13» y «Tema 14», como el de los otros ocho; los QR impresos siguen valiendo, porque el título se decide al abrirlos. No cambia las filas ya enviadas. Comprobado en un navegador con los dieciséis códigos de lección y modo (`claude/herramientas/probar-qr-temas.js`): quince dan su tema; el que falta, tema 13 en armonización de soprano, es del banco, que no tiene ningún fragmento revisado para esa ficha. |
| 20261220-2300 | **Una página abierta se entera de que hay versión nueva** (Diego, 20/12/2026): algún alumno seguía en el móvil con una versión de varias entregas atrás. La marca `?v=` solo actúa cuando el navegador vuelve a pedir la página, y un móvil puede pasar semanas sin hacerlo: despierta la pestaña tal como la dejó. `js/version.js`, nuevo, pide al abrir y al volver a la pestaña —como mucho cada cinco minutos— una copia fresca de la propia página, lee en ella la marca y, si es posterior a la suya, pasa a la nueva por una dirección con `?r=` que ninguna caché tiene guardada. **No hay archivo de versión aparte**: la versión publicada es la marca de la página publicada. Solo se pasa cuando no se pierde nada: al abrir, o con un ejercicio sin contestar —la ficha se retoma por donde iba—; nunca a mitad de un ejercicio ni en la pantalla final, donde se perdería el envío (`nadaQuePerder()` en `js/app.js`, que avisa con `Version.revisar()` al pasar de ejercicio). Si la página nueva no llegara, no hay bucle: la `?r=` de la dirección dice que se acaba de saltar y no se reintenta en diez minutos. La cargan `index.html` y `contrapunto.html`; las demás páginas, no. Comprobado en un navegador de pruebas entrando por la dirección del QR: 29 comprobaciones, más las 11 del 18/12. **Sin probar en un móvil de verdad ni en Safari.** Los móviles que ya estaban atascados necesitan recargar una vez a mano |
| 20261218-1240 | **Una ficha ya no se queda con la práctica de otra** (Diego, 18/12/2026): al abrir una ficha, el navegador guardaba enseguida qué fragmentos tocaban, pero la práctica —lo contestado, con su título y su fecha— no se guardaba hasta el primer «Comprobar». Si en ese rato la página se recargaba —un móvil lo hace solo al volver de otra aplicación, o se escanea el QR otra vez—, `reanudarFicha` casaba la ficha nueva con la práctica anterior: salía «Continúas la ficha que dejaste a medias» y el formulario llevaba el título, el modo y la fecha de la práctica vieja —«Tema 8 · Armonización de bajo», del día 9, en una ficha de análisis del tema 7—, con ejercicios de las dos mezclados en la nota. Pasaba también al repetir la misma ficha cuando el sorteo nuevo salía más largo: la segunda vuelta arrastraba la primera. Ahora la ficha guardada apunta a su práctica por la hora exacta en que empezó (`practica`, dentro de `armonizar.ficha`) y solo se retoma si coinciden; lo guardado por la versión anterior, sin esa marca, se retoma si los ejercicios hechos son, en orden, los primeros fragmentos de la ficha. Solo cambia `js/app.js`. Comprobado en un navegador de pruebas entrando por `f.html#a33-cifrar`, la dirección del QR: 13 comprobaciones. **Faltan en este historial** las entregas del 12 y el 13 de diciembre (`20261212-1320`, `20261212-1450` y `20261213-0830`) |
| 20261028-0742 | **El bajo deducido en el acorde pivote** (272): en la melodía de soprano, el acorde del pivote se realizaba con el grado leído en la tonalidad que TERMINA —la mitad de arriba de la casilla partida—, y un grado sin su tonalidad no nombra un acorde: salía otro. En A-14-01, la nota 8 (VI 5/3 en Do M, la–do–mi) se realizaba sobre do y sonaba do–mi–sol–la, con un sol que el acorde no tiene; y la 15 (I 6 en la menor, la–do–mi) sonaba fa–la–do. Es la decisión 188 otra vez, que arregló las parejas admisibles y dejó sin tocar el bajo deducido. Ahora el acorde se construye siempre en su tono y el rótulo del pivote se queda como está; en la pantalla del alumno, en un acorde pivote el bajo sale de la mitad de abajo de la casilla, la que se juzga en la tonalidad que rige. Barrido el banco entero: 135 fragmentos de melodía, 736 notas, ninguna voz ajena al acorde. Comprobación nueva, `herramientas-interfaz/probar-bajo-en-pivote.js` |
| 20261023-0952 | **Cada fragmento, en su posición melódica** (270): la realización ya no arranca siempre en la fundamental. Cada fragmento trae la suya —sacada del número de su identificador, en rueda, un tercio en cada posición— y solo entre las que salen **limpias**, sin paralelas ni avisos de la auditoría, porque en análisis la realización es el modelo que el alumno mira. En el tema 5, donde A-5-01 a A-5-07 daban la misma soprano nota por nota, los seis primeros salen ahora 3.ª · 5.ª · Fund. · 3.ª · 5.ª · Fund. Solo en análisis y audición; las dos armonizaciones y los tres fragmentos con las cuatro voces de Diego, fuera. No se toca `banco.json` —se recalcula al servir— y ninguna respuesta correcta cambia. Comprobación nueva, `herramientas-interfaz/probar-posicion-melodica.js` |
| 20261023-0915 | **La etiqueta del enlace en Classroom, empezando por el modo** (269): pegada la dirección de una ficha en una tarea, Classroom pone como rótulo el `og:title` de la portada, y las cinco empezaban por «Práctica armónica · …»; cortadas, todas decían lo mismo. Ahora son **«Análisis armónico»**, **«Reconocimiento auditivo»**, **«Bajo - Armonización»**, **«Soprano - Armonización»** y **«Contrapunto»**, en el `<title>` y en el `og:title`, con la voz delante en las dos armonizaciones para que se distingan por los primeros caracteres. La descripción de debajo no se toca, ni el reenvío a `index.html`, ni el título que escribe `app.js` una vez dentro. Comprobación nueva, `herramientas-interfaz/probar-titulos-portadas.js`, que lee el HTML sin navegador —que es lo que hace Classroom— y vigila además que las diez páginas lleven la misma marca |
| 20261017-0030 | **Fuera el «paso 3» de lo que se lee** (268): el configurador dejó de tener apartados numerados hace tiempo —ahora son **A · Preparar una ficha**, **B · El banco de fragmentos** y **C · Recogida de resultados**—, pero tres textos del bloque «Repertorio de la lección» seguían llamándolo «el paso 3», y uno de ellos era el rótulo del botón, que el programa sobrescribía por encima del que trae el HTML. Ahora el botón dice **«Dar al tema 5 el repertorio de arriba»** y la ayuda nombra el bloque y dice dónde se elige la lección («Qué fragmentos entran»). El nombre viejo se queda solo en los comentarios del código y en la especificación, como abreviatura. Comprobación nueva, `herramientas-interfaz/probar-rotulo-repertorio.js`. **Aviso sobre la marca**: las anteriores se escribían con el reloj UTC de la máquina donde trabajo, dos horas por detrás del tuyo; esta y las siguientes van con tu hora, la de Madrid |
| 20261016-2031 · banco | **A-5-33, al día con su lección**: Diego le había corregido las respuestas de la melodía —solo I y V, sin séptima—, pero el fragmento seguía guardando el repertorio y los acordes de una lección posterior, que es lo que se le ofrece al alumno: diecisiete botones para cuatro respuestas. `leccionRepertorio` pasa a `53 · 7+` y `leccionAcordes` a `I|53 · V|53 · V|7+`, que es lo que llevan los otros 32 fragmentos del tema 5. Ninguno de los dos campos entra en la huella: el sello del 16/10 no se mueve. Solo cambia `banco.json`; no hay marca nueva porque el archivo se pide siempre sin caché |
| 20261016-2031 | **El apunte del retardo, en dos renglones y debajo de su rótulo** (267): «(se vuelve disonante / con respecto a la nota real)» centrado con «nota retardada» y siempre debajo de ella, vaya la retardada en la voz de arriba o en la de abajo; `etiquetas[].apunte` admite varias líneas y el alto del dibujo crece con ellas |
| 20261016-2002 | **La `Co-1` se llama como su cuaderno y la cadena se da por cualquiera de las dos voces** (266): «Unidad 2 · Retardos (a 2 voces)», con el nombre del cuadernillo entre paréntesis en la franja de arriba, porque esa lección no sale del libro de Armonía sino del cuaderno de Co5; el enunciado de la cadena, en el registro del Workbook; y `cadena.voz`, que dice cuál de las dos voces viene escrita —con su mando en el configurador y su enunciado propio cuando se da la superior— |
| 20261016-1541 | **La variante «5a» del tema 5** (265): una casilla en el configurador —«5a · primeros pasos: solo I y V (sin V7)»— que deja la ficha en los 16 fragmentos del tema 5 cuyo modelo cabe en I y V y le impone al alumno ese repertorio, de modo que el V7 no aparece ni en la paleta ni en el inventario. No es una lección: no toca el banco ni los códigos, y al cuaderno sigue llegando el tema 5 |
| 20261016-0714 | **La ficha de contrapunto se puntúa, se envía y se puede repetir** (264): cada retardo vale uno y la **nota va sobre 10**, sacada de los acertados **al primer intento**; al terminar, la caja de resultado trae la puntuación, el desglose al primer intento y tras corregir, el tiempo y el detalle retardo a retardo, con **«Enviar al profesor»** —el mismo formulario y la misma hoja que la práctica armónica, con la columna «Modo» en «Contrapunto»— y **«Repetir la ficha»**. Comprobar con el ejercicio a medias no gasta el intento. En el cuaderno, una línea nueva en la tabla `MODOS` del `.gs`. **Con esto el piloto está entero.** **Ocho arreglos de la pantalla del alumno, con la ficha delante** (263): se puede **ligar la nota que da el enunciado** —en la dirección B es justamente la que se queda ligada, y el botón estaba apagado: el ejercicio no se podía terminar—; una nota dada **no se sobrescribe nunca**, tampoco al ligar, ni se pinta en rojo; el comentario **nombra la nota real y la retardada**, y dice cuál de las dos no es la que se pedía, sin chivar la buena; los **cuatro papeles del retardo** —preparación, nota retardada, resolución y nota real— salen rotulados sobre sus notas, con una **flecha** que enseña el movimiento de la retardada a su resolución, y salen tanto al ver la solución como **al acertar**, interpretando entonces lo que el alumno ha escrito; el **contador de la ficha** baja a la leyenda de debajo de los botones («Estás en la 3 de 8»); y el botón dice lo que hace: «Siguiente célula» en una ficha, «Volver a la primera» en la última, «Otra célula» en la práctica libre. «Volver a lo mío» pasa a «Volver a mi realización». Y **«célula» desaparece de lo que lee el alumno**, que se confundía con la célula melódica del análisis: ahora es **retardo** —«Retardo suelto», «Siguiente retardo», «Estás en el 3 de 8»—; por dentro se sigue llamando célula. **La ficha de contrapunto, desde el configurador** (262): «Contrapunto» entra en el desplegable de «Preparar una ficha» y el formulario cambia de mitad —se esconde lo que habla de fragmentos y sale su bloque: ejercicio, cuántos, qué nota se da, dificultad, tipos de retardo y tonalidades—. La cuenta de cuántos ejercicios cumplen el filtro va delante, el enlace es el mismo `#f=` de siempre y esta ficha no necesita `banco.json`. Arreglado de paso que «Valores por defecto» dejara el tipo de ejercicio en «cifrar» en vez de en «armonizar». **El índice de octavas, el español** (261): el do central se escribe do3 y el do del segundo espacio de la clave de fa, do2, como los nombra Diego; por dentro la aplicación sigue en índice científico y no se mueve ninguna nota. El desfase está en dos sitios —al escribir un nombre y al leer el editor del bajo del configurador—, y son inversos. De paso se corrige el registro de la célula: el «fa1–do5» que fijó Diego es `F2`–`C6`, no `F1`–`C5`, y con él ninguna célula pide ya más de dos líneas adicionales. **La cadena de retardos y la cadencia compuesta** (260): varias células encadenadas sobre un bajo dado, que el alumno completa escribiendo la voz superior; la sonoridad de tónica, como regla general en las consonancias. **La reja de escritura y la corrección** (259): el alumno escribe la célula —flechas por grados de la escala, ♯/♮, ligar, la barra que pone él— y la corrección le dice regla por regla qué no cumple; en el nivel difícil valen todos los retardos que caben sobre la nota dada en su voz. **El modo «Contrapunto» y la lección `Co-1`** (258): quinto tipo de ejercicio, que no sale del banco porque sus ejercicios se generan; `contrapunto.html` es la pantalla del alumno, con los dos enunciados de Diego, la ficha de células mezcladas por tipos y separadas unas de otras, los dos niveles de dificultad y `js/reja.js`, el pentagrama de la célula —dos voces en uno o dos pentagramas según quepan, ligaduras, barra, armadura e intervalos—. Todavía no se escribe en ella. El «tiempo» del banco auditivo es el del compás también en los compuestos (257). Lo que suena se ciñe a las voces que se muestran: los refuerzos de octava solo con las cuatro voces (256), y arreglada la octava paralela de A-8-17. Las voces escritas del banco también se miran: detector de quintas y octavas paralelas en la armonización que el alumno ve como modelo (255). La célula del retardo con las decisiones de Diego: tres tipos, registro fa1–do5, sin distancia máxima y la sensible del menor (254). El ⓘ que dice qué instrumentos suenan y qué voz lleva cada uno, generado de las propias capas del sonido (253). El ▶ del acorde se enciende cuando el acorde se oye (251) y las tonalidades que se ofrecen al alumno van por el círculo de quintas, no la suya primero (252). El motor de la célula del retardo y su página de revisión, primer paso del piloto de Schemata dentro de `armonizar` (250). La instrumentación nueva: el desplegable pasa a «Instrumentación», con trece agrupadas en teclados, voces, orquesta y conjuntos, con ritmo y sin descarga (249); `sonido.js` entero y 34 bancos de muestras nuevos, preparados por el chat «Schemata app». Nada se descarga hasta que hace falta. Los botones «Ver el cuaderno» y «Ver los resultados» de la cabecera del configurador ya no se esconden cuando este navegador no tiene la dirección guardada: salen atenuados y llevan a la casilla donde se pega (248). Oír la música de verdad desde el ejercicio: el crédito de la obra abre un panel con la partitura del pasaje, la grabación y los tres botones «El fragmento» · «En su contexto» · «El fragmento completo» (246). `js/escucha.js`, nuevo. La conexión viaja dentro del archivo del ejercicio y no entra en la huella del sello; auriculares en la tabla del banco. `convertir.js` lee ya el original en MusicXML |
| 20261007-1054 | El cuaderno, a un toque desde el configurador: casilla «Dirección del cuaderno» en la zona C y dos botones nuevos, en la cabecera y en la zona C, delante de los de la hoja de resultados (245). La dirección no viaja en `envio.json` |
| 20261006-0845 | La fila «Tonalidad», la primera de todas bajo el pentagrama, encima del cifrado (244) |
| 20261005-2330 | El 6.º – 4.º – 5.º del bajo pide también el conjunto completo (243); orden de preferencia de la regla de la octava y coste del 6/4 (240, 241); el documento de la regla de la octava se genera desde el motor (242); banco a 151 fragmentos con la Marcha en Re |
| 20261005-1000 | Decisiones 235 a 239 |
| 20261003-1000 | Se leen todas las voces de un pentagrama, no solo la primera, y los acordes se toman de lo que SUENA en cada momento y no de lo que ataca: el medio compás del tema de John Williams con la soprano sostenida sobre dos acordes entra entero (218) |
| 20261003-0800 | Botón «Código QR» junto a «Abrir como alumno», en la ficha y en el fragmento suelto: el código se calcula en la propia aplicación (`js/qr.js`, nuevo) y se enseña a tamaño de proyección, con descarga en PNG (217) |
| 20261003-0600 | Basta un acorde a cuatro voces para que la armonización sea del compositor y no se toque; donde escribió menos voces, se dibujan menos (216). Cartel en el editor, botón «Revisar el fragmento» y mandos de voz apagados también con un fragmento recién importado; corregido el botón, que al cargar del banco se quedaba con el nombre del fragmento anterior |
| 20261003-0430 | Una armonización sigue siéndolo aunque en algún acorde queden dos voces: vuelve a entrar el tema de John Williams (213). La procedencia y las voces escritas viajan también en la dirección `#e=` del ejercicio, no solo en la ficha (214). El banco tiene su propio botón de valores por defecto (215) |
| 20261003-0230 (b) | Solo datos: `prototipos.json` vuelto a publicar con lo que el motor devuelve hoy, para que la página «Estructuras» diga lo mismo que el cuadro del libro. Siete prototipos habían quedado atrás —los dos del II6/5 del tema 11, la cadencia rota en menor del 12, los tres del 13 y el del 14, que ya llevan la prolongación del II6/5 con el I6 de bordadura—. No toca ni HTML ni JS, y `estructuras.js` lo pide con `cache: no-cache`, así que no hace falta sello nuevo |
| 20261003-0230 | Cargar un fragmento del archivo suelta la entrada del banco: ya no se queda la chapa, la lección ni la obra del anterior (212) |
| 20261003-0145 | Filtro de procedencia —música real o fragmentos de práctica— en la ficha y en el banco, y botón de valores por defecto (210 y 211) |
| 20261003-0055 | El crédito, dentro del recuadro de la partitura, y el enlace en el morado de la casa (208 y 209) |
| 20261003-0020 | El crédito de la obra, dentro del recuadro de la partitura y abajo a la derecha: pertenece a la partitura, no a la aplicación (208) |
| 20261002-2340 | Los acordes escritos se emparejan con el bajo por tiempo, no por orden, y se admiten los incompletos: entra la sonata de Beethoven (206). El pie dice la versión de verdad (207) |
| 20261002-2245 | Con las cuatro voces escritas, el editor las muestra también antes de guardarlas en el banco, el botón dice «Revisar el fragmento» y se apagan los mandos de voz (205) |
| 20261002-2120 | Solo las séptimas sin resolver se señalan como licencias; la sensible queda libre en la cadencia perfecta; doble corchea en el banco para la música real (202b, 203, 204) |
| 20261002-1845 | Las voces escritas por el compositor se auditan otra vez, pero como licencias en verde oliva, no como errores en rojo (202) |
| 20261002-1610 | En el importador, un visor del fragmento seleccionado en el sitio que ocupaba el tipo de ejercicio, que ya no decidía nada (201) |
| 20261002-1320 | Las cuatro voces escritas por el profesor se conservan tal cual, son las que se dibujan como modelo y se distinguen en las listas: primer paso del nivel B (200) |
| 20261002-0930 | Los rótulos de modulación escritos a mano ya no los borra el filtro de tonicizaciones, y la obra puede llevar enlace a la partitura de verdad (199) |
| 20261001-2215 | De qué obra viene cada fragmento: se escribe `@Autor: Obra` en la partitura, viaja al banco sin romper sellos y el alumno lo ve bajo el pentagrama (198) |
| 20261001-2030 | El recorrido del cursor con modulación: el tono de partida se pide el primero —y ya se puede marcar— y en el pivote las dos lecturas van seguidas, con el cifrado al final (197) |
| 20261001-1830 | En el móvil: la partitura un 10 % menor, y «Sonar al elegir» y «Cuadro de cifrados» fuera del teclado flotante, que queda solo para las teclas (196) |
| 20261001-1605 | El porcentaje de armadura ajena, en casilla de cifra con flechas en vez de un desplegable de 101 opciones (195, afinada) |
| 20261001-1520 | El porcentaje de fragmentos con armadura ajena lo elige el profesor, de 0 a 100 %, con cupo exacto y determinista (195) |
| 20261001-1400 | Con las tonalidades por pedir, el tono de partida también lo marca el alumno: la casilla 0 sale vacía, el rótulo del renglón no se escribe hasta que marca, y la corrección y el comentario lo tratan aparte (194) |
| 20261001-1240 | Las alteraciones llevan memoria de compás: el si♭ detrás de un si♮ del mismo compás se quedaba sin bemol y se leía becuadro (193). La cadencia disimulada —S D T con el bajo por grados— sale como prolongación de la tónica y no de la subdominante (192) |
| 20261001-1105 | La ficha se llena hasta el MÁXIMO de compases: se cortaba al llegar al mínimo y por eso salían 1 ó 2 ejercicios. Fuera el tope «Como mucho, ejercicios» (191) |
| 20261001-0950 | La armadura ajena pasa a ser un cupo de la ficha —entre ⌈n/4⌉ y ⌊3n/4⌋ de sus ejercicios— en vez de una moneda por fragmento, comprobado con ocho semillas y once tamaños (190) |
| 20261001-0840 | La resolución de la sensible puede ser indirecta: si otra voz hace sonar la tónica en la altura esperada, no hay falta. Quita un aviso del banco y no cambia ningún otro (189) |
| 20261001-0730 | El pivote de la primera nota, también en la pantalla del alumno: un fragmento así ni siquiera llegaba —la validación lo descartaba entero— y el acorde común salía con la misma función en los dos renglones porque al releerlo en el otro tono se construía otro acorde (188) |
| 20261001-0620 | «Armadura distinta de la tonalidad» pasa al grupo «En qué tonalidades», junto a «Curso» (185, afinada) |
| 20261001-0555 | El acorde común se lee en los dos tonos también en la melodía, y los dos renglones dicen a qué tono pertenece cada uno; el rótulo del pivote de la primera nota da los dos tonos (186). Volver al tono del fragmento siempre es posible, aunque quede a más de una alteración (187) |
| 20261001-0440 | La armadura puede no ser la del fragmento, como en medio de una obra que ha modulado: opción de la ficha con tope de ±1, ±2 o ±3 alteraciones según el curso, a uno de cada cuatro fragmentos como mucho y de forma determinista (185) |
| 20261001-0330 | La tonalidad de partida se puede cambiar con una modulación puesta: antes las borraba todas y reanalizaba el fragmento. Y en la primera nota hecha pivote se ve el tono de partida junto al de llegada (184) |
| 20261001-0235 | Al alumno solo se le sirven fragmentos CERRADOS, y se fuerza en el sorteo, así que vale para los enlaces ya repartidos (182). El primer acorde puede ser pivote de una modulación, con la tonalidad del fragmento como «antes» (183) |
| 20261001-0140 | La lección, junto al título del revisor: código y nombre en morado delante de la chapa del candado, con la lista de acordes de la lección en el globo (181) |
| 20261001-0050 | Las reglas de duplicación avisan en vez de esconder: el I6 con la melodía en su tercera vuelve a poder marcarse, con el aviso en el globo. El motor sigue proponiendo con las reglas duras, así que ningún modelo del banco cambia (180) |
| 20260930-2350 | El 6.º grado elevado, marcado nota a nota en la columna «Tonalidad»: el IV pasa a mayor y el II a menor, y el bajo deducido de la melodía escribe el si♮ que pide la octava ascendente. La huella solo lo incluye cuando lo hay, así que los 26 fragmentos firmados siguen intactos (179) |
| 20260930-2230 | Cambiar la función de una nota marca los acordes de esa función que caben en ella y no toca ninguna otra: en la melodía llamaba a un reanálisis completo y borraba todo lo asignado a mano. Lo ya marcado de esa función se conserva, y delante (178) |
| 20260930-2115 | Cada ejercicio enseña su voz y el motor deduce las demás: la vista de las dos voces a la vez (167) queda derogada, porque el bajo y la soprano de un fragmento son dos ejercicios distintos y no tienen por qué casar. 92 de los 103 avisos de conducción de la vista previa eran de eso (177) |
| 20260930-2015 | En la melodía, los acordes que contienen la nota salen siempre, marcados o no: al traer un fragmento del banco solo se veía lo marcado, así que se podía quitar pero no añadir, y una nota sin nada marcado no tenía ni una casilla que pulsar (176) |
| 20260930-1930 | «Revisando: el bajo · la melodía», un mando propio junto al editor de fragmentos: hasta aquí la voz la decidía el desplegable de la ficha, y solo al pulsar «Cargar» (175) |
| 20260930-1730 | Cada voz tiene su propia lista de admisibles —ya la tenía— y ahora se ve: columna «El bajo admite» / «La melodía admite» en la tabla de revisión (174) |
| 20260930-1530 | El cambio de posición del mismo acorde, reconocido de verdad: se comparaba con las duplicaciones y por eso la excepción de los movimientos directos no se aplicaba nunca. `A3-4-11` y `A3-4-12` se quedan sin avisos (173) |
| 20260930-1330 | El unísono entre el bajo y el tenor, admitido: la disposición que faltaba. `A3-2-01` queda sin ningún aviso y el banco entero baja de 38 avisos a 33, sin que ninguno empeore (172) |
| 20260930-1130 | La sensible sube a la tónica salvo que el acorde se quede sin quinta: el auditor pasa a avisar también en tenor y contralto, y el motor no se toca porque subirle el peso cambia una falta por dos peores (171). `A3-1-28`: la primera nota de la melodía, corregida a do |
| 20260930-0930 | Lo que da el ejercicio, en color; lo que sale de lo que escribe el alumno, en negro —el circulito del grado, del color de su voz—; análisis y audición, en negro entero (169). El candado, solo cuando está cerrado (170) |
| 20260930-0700 | El configurador enseña **las dos voces** del fragmento —el bajo y la soprano del profesor, en morado, como voces extremas— y la realización pasa a ser una comprobación: los acordes que no admiten las dos voces salen en rojo (167). El candado, junto a la partitura (168) |
| 20260930-0330 | «Cifrado interválico» en vez de «cifrado armónico»; «sonido fundamental» se queda a secas (165, afinada) |
| 20260930-0100 | **El sello**: un fragmento cerrado es criterio del profesor, nada del programa lo reescribe y su huella se comprueba al cargar el banco; cola de repaso en la tabla (166). Vocabulario: «sonido fundamental» y «cifrado armónico» en todo lo que se lee (165) |
| 20260929-2200 | Nada reanaliza un fragmento del banco sin pedirlo: los dos caminos silenciosos que borraban las cifras asignadas a mano quedan cerrados (163). Botón «Ver los resultados» en la cabecera del configurador (164) |
| 20260929-2130 | El acorde pivote rompía el nombre de la cadencia: su grado llega como cadena compuesta («I = V») y degradaba a imperfecta una auténtica perfecta, como en `A4-10-05` (162) |
| 20260929-2100 | La semicadencia frigia entra entera en las técnicas: `IV6 – V` y la versión larga `I – V6 – IV6 – V`, y el modo lo manda la tonalidad de la cadencia, no la del final del fragmento (161) |
| 20260929-2030 | Los cuadros de las técnicas, en su propio naranja oscuro (`#B84A00`), separado del de la corrección y con la saturación arriba para que no vire a marrón (159, afinada) |
| 20260929-2000 | La síncopa armónica se comprueba también en la corrección de la armonización de soprano, dándole el acorde entero para que deduzca el bajo (160) |
| 20260929-1930 | Lo que separa la prolongación de la cadencia es el bajo: `T D T` con bordadura o bordadura incompleta es prolongación; si el bajo salta, es cadencia. Y los cuadros de las técnicas pasan a naranja (159) |
| 20260929-1900 | Varias subdominantes seguidas ya no son «prolongación de la subdominante»: cuentan como una sola y la cadencia se las lleva todas, desde la primera (157, afinada) |
| 20260929-1830 | La regla de la síncopa estaba ciega en armonización de soprano —tomaba la melodía por bajo y un error mudo se tragaba el resto—; arreglada, y la pasada de «el modelo no sincopa nunca» corre ya también allí: 4 de los 5 fragmentos afectados se reparan solos (158) |
| 20260929-1800 | Las cadencias, de cada frase y no solo del fragmento; el cuadro abarca toda la dominante —6/4 cadencial incluido— y la subdominante que la prepara, baja hasta el cifrado naranja y alterna los topes (157). La excepción de la síncopa deja de valer en la cabeza del compás (158) |
| 20260929-1730 | El bajo deducido se elige para la línea entera, no nota a nota: ni una por debajo del mi2 (eran 5), ni una séptima (eran 4), ni una sexta sin compensar (eran 6); el hueco de octava bajo la melodía pasa de filtro duro a preferencia (156) |
| 20260929-1700 | Las técnicas armónicas, en un cuadro sobre los acordes que las forman: arpegio, prolongación de cada función, prolongación con marco (T–D–T, T–S–T) y cadencia con su nombre completo, con la explicación en un globo (155); `js/tecnicas.js` |
| 20260929-1630 | El porqué de cada acorde vuelve, en un globo sobre el cifrado naranja: con el ratón encima o tocándolo con el dedo, y recortado para no repetir la cifra (154) |
| 20260929-1620 | Al ver la solución, la lista numerada de errores se sustituye por una frase que manda mirar el pentagrama y hace de leyenda de los colores, adaptada a lo que se acertó (153) |
| 20260929-1610 | En el renglón de la solución, la letra de la función sube a 18 y el grado baja a 16: la función manda y el grado viene detrás (152, afinada) |
| 20260929-1600 | La solución se dice en una sola tinta y en un solo sitio: bajo cada nota fallada, una línea naranja con función · grado · cifra, sacada de los mismos pares que realizan el pentagrama; la función del modelo sale de dentro de la casilla (152). Arreglado el `Cifrado desconocido: I\|53` que dejaba sin efecto Comprobar en `A4-11` en melodía de soprano |
| 20260929-1500 | Las teclas bajan a 40, igual que las acciones y por debajo de la banda; la escala queda 48 banda · 40 teclas y acciones · 32 barra, herramientas y fichas (151) |
| 20260929-1400 | Al ver la solución se respeta el acorde del alumno donde acertó, aunque el modelo prefiera otro admitido: con todo bien ya no sale nada en naranja (147, corregida). Banda a 48 y barra a 32, las alturas elegidas (151) |
| 20260929-1330 | Banda a 52 y barra a 36; los atajos de las teclas, sin negrita (151, afinada) |
| 20260929-1300 | La banda baja de 64 a 56 y la barra de 48 a 40; los atajos de las teclas, en negrita (151, afinada) |
| 20260929-1220 | Escala única en múltiplos de 8 con las dos franjas dentro —64 banda · 48 barra y teclas cuadradas · 40 acciones · 32 herramientas y fichas cuadradas—, con el atajo en la esquina de la tecla (151) |
| 20260929-1050 | En la melodía de soprano, aviso cuando el acorde escrito no contiene la nota de la melodía (150) |
| 20260929-1010 | El naranja de la solución se decide comparando el acorde dibujado con el que escribió el alumno, no con si acertó (147, corregida) |
| 20260929-0940 | Vuelve el renglón de acordes del ejercicio y el botón de las estructuras sale del renglón de los grados (149) |
| 20260929-0900 | En naranja, en la solución, los acordes que el alumno falló (147); el recorrido de casillas siempre en el orden función · fundamental · cifrado, con el pivote detrás, y arreglada la segunda función en el teclado (148) |
| 20260929-0715 | El trío ya no se desploma con el bajo grave: tres octavas de tenor y tope de 31 semitonos (144); «Ver la solución» dibuja la realización del modelo (145); rótulos de comentario, «Sonar al elegir» y «Posición melódica» (146). Banco: 17 de 378 combinaciones con aviso |
| 20260929-0605 | La banda dice «Lección» (141); fuera el renglón del esquema en el informe y la casilla del comentario con las palabras de su botón (143) |
| 20260929-0530 | Las paralelas, vetadas y no solo penalizadas; el movimiento directo encarecido a 75/55; el bajo deducido deja una octava bajo la melodía (142). Banco: 0 combinaciones con paralelas y 20 de 378 con algún aviso |
| 20260929-0450 | «Sonar al elegir», dentro del primer renglón de paletas y pegado al borde derecho de la partitura (140, corregida) |
| 20260929-0420 | La banda empieza por «Tema» y el «Ejercicio k de n» baja junto a «Comprobar»; el título del fragmento deja de repetir el nombre del tema (141) |
| 20260929-0345 | La dominante en naranja, con tinta oscura (139); «sonar al elegir» al frente de las paletas (140) |
| 20260929-0300 | Oscuro solo lo que es una acción: las herramientas vuelven al botón claro; la escucha a la izquierda y la vista a la derecha, a ras de la partitura; «sonar al elegir» y «Cuadro de cifrados» al pie de las paletas; los grados del ejercicio con el color de su función (137); rótulos del configurador en morado y por encima del valor (138) |
| 20260929-0215 | La subdominante en amarillo y la dominante en roja, con el VI a dos tintas (135); techo de la soprano en el la5 —el la4 del índice español— como filtro, no como coste (136); el informe deja de contar funciones, grados y cifrados por separado (134) |
| 20260929-0130 | Sobre el morado, la letra en blanco —se elimina el `--marca-texto` morado que teñía de oscuro la banda y «Comprobar»—; la misma cabecera y los mismos mandos en las cuatro ventanas; todos los botones rellenos con la letra en blanco (133). Ajustes del alumno (134): fuera el renglón «Tonalidad», «Escuchar tono», el aviso del envío al enunciado, «sonar al elegir» con las paletas y el informe contando acordes |
| 20260928-0030 | `f.html`, el redirector de los códigos QR: lo impreso lleva una dirección corta y fija (128) |
| 20260928-0940 | Funciones en color plano según Kandinsky —azul la tónica, rojo la subdominante, amarillo la dominante— y la corrección por contorno y símbolo, no por relleno (132); rótulos de la barra unificados y la posición melódica dicha por la nota de la soprano |
| 20260928-0210 | Cabecera de aplicación: barra en negro ciruela y banda en morado eléctrico #B026FF; el morado para identidad y llamada a la acción, el ciruela para los estados de trabajo (131) |
| 20260928-0130 | Repaso visual, punto 1: dos tipografías, dos radios y fuera el triple marco. Punto 2: las tres tintas de las funciones —T azul pizarra, S ciruela, D oro— como anotación y no como relleno, y el cromatismo por trazo y no por color nuevo (130) |
| 20260927-2350 | Tres reglas más de conducción —la séptima preparada, la novena sobre la sensible, el salto compensado— y el cierre conclusivo ampliado a cualquier inversión de la tónica (129) |
| 20260927-2330 | La ficha se mide en compases, no en número de ejercicios (127); `A3-4-04` con la soprano corregida |
| 20260927-2230 | En un reintento se puede modificar cualquier casilla, también las acertadas (126) |
| 20260927-2100 | El VI que va a otra subdominante ya no sale como tónica en el esquema: la cadena la firma `Teoria.funcionDe` (125) |
| 20260927-1920 | El I6 como tónica final admisible en la armonización de soprano (123); los acordes de la lección, siempre a mano y plegados, con las cuatro inversiones del IV7 (124) |
| 20260927-1740 | El esquema de la armonización del alumno (cadena de funciones) y el nombre de su cadencia (122) |
| 20260927-1600 | La explicación hablada de los errores, con el sintetizador del navegador (121); `js/voz.js` |
| 20260927-1420 | La soprano de la realización acaba en la tónica siempre que se puede (120) |
| 20260927-1240 | Por qué falla, y no solo qué falla: la sintaxis del enlace y la explicación de la cifra, también en la armonización de bajo (119) |
| 20260927-1120 | Solo `banco.json`: la lección A4-11 «Modulación al relativo mayor», el banco a 140 fragmentos (118). El código no cambia |
| 20260927-0940 | La numeración del programa (1 a 19, el curso en el prefijo): Modulación al V pasa a A4-10 y la fórmula T-S-T se desactiva hasta la lección 8 (117) |
| 20260927-0815 | La función «—» (sin función tonal) y el III, que deja de ser tónica (116) |
| 20260927-0640 | En el móvil, la partitura siempre a su tamaño natural: el fragmento corto dejaba de estirarse un 77 % (115) |
| 20260927-0515 | El doble sostenido y el doble bemol en la fuente, y el fallo de los pasos de letra que escondían (114) |
| 20260927-0340 | El grado que se responde es el de la fundamental en los cuatro tipos; el grado del bajo vuelve a ser el circulito (113, deroga la 90 y la 94) |
| 20260927-0215 | El teclado del móvil a renglón seguido y la paleta de tonos solo en los fragmentos que modulan (112) |
| 20260927-0140 | La leyenda de cada paleta a la izquierda también en el móvil (111) |
| 20260926-1800 … 20260927-0115 | La sesión del 25/9, sin desglosar por versiones: el corte del móvil por altura (99), el globo de repaso del configurador (100), la lista de acordes de la lección también corrige (101), el transporte de tonalidad (102), la dominante secundaria no es una modulación (103), los renglones por bloques de tonalidad (104, **revertida** por la 106), el rótulo de cada paleta a la izquierda (105), las bandas en otro orden (106), los números de las paletas y el orden de las cifras (107), el pivote se rellena entero antes de pasar (108), el nombre de la ficha en la hoja de calificaciones (109), el reparto de tonalidades por rotación (110) |
| 20260926-1520 | El relieve: la tónica es la nota en la que insiste el pasaje, no una nota de la escala (98) |
| 20260926-1405 | La sensible de la relativa menor decide el modo en la importación (97) |
| 20260926-1250 | «Sonar al elegir», marcada por defecto (96) |
| 20260926-1215 | La fila de funciones, partida en el acorde pivote: una función por tonalidad, las dos corregidas (95) |
| 20260926-1055 | En armonización de bajo, la fila del grado es siempre el grado del bajo: dado, pedido u oculto (94) |
| 20260926-0935 | Las filas bajo el pentagrama, en el orden función · cifrado · grado · tonalidad (93) |
| 20260926-0820 | «En esta ficha entran»: el inventario de acordes de toda la ficha, sin inversiones (92) |
| 20260926-0645 | Los grados del bajo, en tres estados —dado · pedido · oculto— y dados solo en el primer fragmento de la ficha (91) |
| 20260926-0510 | En armonización de bajo el alumno responde el grado del BAJO; en análisis, audición y soprano, el de la fundamental (90) |
| 20260926-0240 | «Parte fuerte» es relativo al ritmo armónico: con el tiempo dividido, el 6/4 cabe en la cabeza de cualquier tiempo (89) |
| 20260926-0115 | El VI que prepara la dominante ya es subdominante (88); el 6/4 cadencial solo en parte fuerte (87); la función del acorde siguiente se mira con su cifra (86) |
| 20260925-2110 | Semáforo del banco, siempre visible, con botón para igualar y «Volver a comprobar» (85); `A3-3-08` a la menor y `A3-3-16` a sol menor |
| 20260925-1820 | Dos dominantes solo sincopan si son del mismo tono (84) |
| 20260925-1640 | Un renglón por tonalidad, no uno por cada cambio (83); `A3-5-14` con su 6/4 cadencial |
| 20260925-1420 | La anacrusa ya no desplaza la métrica (81); al revisar un fragmento se aplica el repertorio de su lección y cambiar la función vuelve a marcar los acordes (82) |
| 20260925-1240 | La síncopa armónica, en cuatro reglas (80) |
| 20260925-1105 | El cartel de desfase deduce quién va por delante y protege el banco (79) |
| 20260925-0950 | El final de `A3-5-11` rehecho con el 6/4 cadencial (75); aviso de cambios sin subir, en las dos direcciones (78) |
| 20260925-0835 | El configurador avisa cuando el banco publicado no es el suyo (77) |
| 20260925-0710 | Sobre el 4.º grado que sube al 5.º, II6 antes que IV (76) |
| 20260925-0545 | `A3-2-02` separado en dos fragmentos (73); enlace directo a un fragmento por su id (74); las dos cadencias de `A3-5-11` (75) |
| 20260925-0420 | Ninguna voz canta una segunda aumentada (71) |
| 20260925-0340 | El identificador del fragmento, a la vista en la tabla y en el recorrido (69) |
| 20260925-0215 | La séptima ha de venir preparada; la mayor, siempre (68) |
| 20260924-2020 | El atajo de teclado, escrito bajo el rótulo de las flechas (67) |
| 20260924-1910 | Flechas para recorrer los fragmentos del filtro, con aviso de cambios sin guardar (67) |
| 20260924-1750 | Las dos mitades de la ficha, sombreadas; «Cargar» aterriza en la partitura (66) |
| 20260924-1600 | El configurador en dos zonas: la ficha arriba, el banco plegado abajo (66) |
| 20260924-1315 | Envío condicionado a terminar la ficha y reanudación (64); contenidos del curso por nota y hoja «Cuaderno» (65) |
| 20260924-1145 | Nombre automático de la ficha y contenidos con denominador (63) |
| 20260924-0930 | Envío al formulario de Google relleno (61); `js/envio.js`, `envio.json`, apartado «Recogida de resultados» del configurador |
| 20260924-0130 | Medida de la práctica e informe del alumno con nota sobre 10 (60); `js/registro.js` |
| 20260923-2230 | El pie del alumno, solo instrucciones de uso (59) |
| 20260923-1955 | Una portada por tipo de ejercicio, para la etiqueta de Classroom (58) |
| 20260923-1610 | El enunciado, más corto; la tonalidad baja al recuadro (57) |
| 20260923-1240 | Los circulitos de grado, por encima del bajo agudo (52, corregida) |
| 20260923-0940 | Las tonalidades, opción aparte de las funciones (56) |
| 20260923-0110 | En Análisis y Audición, la respuesta ha de ser el acorde que se muestra (54); cuatro opciones propias de la ficha (55) |
| 20260922-2115 | La realización se ve mientras se cifra (51); circulitos de grado al modo de Gjerdingen (52); la tonalidad que de verdad cuadra (53); banco rehecho a 130 fragmentos con la barra doble de A3-2 corregida |
| 20260922-1815 | Soprano y tenor, dentro de la octava (50) |
| 20260922-1520 | El V/V se escribe V/V y su función es DD (48, 49); informe sobre los préstamos modales |
