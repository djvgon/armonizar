# App de armonización con cifrado barroco — especificación y estado

Documento de referencia del proyecto. Se lee al empezar cada sesión de trabajo
sobre la aplicación y se actualiza al cerrarla.

Última actualización: 21 de septiembre de 2026 (Etapas 0–4, 5a y 7 entregadas: prototipo, configurador, importación, realización a cuatro voces con conducción de voces y sonido, cuatro tipos de ejercicio —Análisis, Armonización, Audición y Armonización de soprano— con lo que ve el alumno fijado por tipo, fila de funciones tonales, atajos de teclado, compases ternarios y negras, modulación en ejercicios propios).

## 1. Objetivo

Cuestionarios en línea, al estilo de musictheory.net (ejercicios) y teoria.com
(introducción del cifrado), para que el alumnado practique la armonización de
bajos sencillos en redondas y blancas con acordes diatónicos, primero según la
Regla de la octava (RO) de Furno y más adelante con los *schemata* de
IJzerman (marchas progresivas, Romanesca, Quiescenza…). Después, melodías de
soprano; después, modulación.

El profesor configura un ejercicio, obtiene una dirección única y la
distribuye (Google Classroom). El alumno abre la dirección, elige el cifrado
de cada nota del bajo pulsando botones y recibe la corrección al terminar.

## 2. Dónde está

- Carpeta: Drive murciaeduca.es › `Mi unidad / 3. RECURSOS - DOCENTE / Recursos de Claude / APLICACIÓN WEB PARA ARMONIZAR MELODÍAS`.
  **Nunca en `Usuarios/Diego/Claude`**: Diego no quiere nada ahí (se creó allí por
  error el 20-09-2026 y se borró). Es la única carpeta a la que quiere dar acceso.
- Se abre con doble clic en `index.html` (alumno) o `configurar.html`
  (profesor). Sin servidor, sin conexión, sin instalación (JavaScript plano,
  sin dependencias; la fuente musical va incrustada).
- **Tres subcarpetas** (decisión 62, 23/9/2026). La carpeta del proyecto se
  reparte según qué se hace con cada cosa, y **cada entrega va a la subcarpeta
  que le toca**:

  | Subcarpeta | Qué lleva | Entrega |
  |---|---|---|
  | `1 WEB (subir a GitHub)` | Los siete `.html`, `banco.json`, `envio.json` y las carpetas `css/`, `js/`, `fuentes/`, `sonidos/` | **Aquí va la aplicación.** Es exactamente lo que Diego arrastra a GitHub: todo su contenido, sin elegir |
  | `2 RESULTADOS (lo que recibo)` | El formulario de Google y su hoja de respuestas; mañana, las exportaciones | No se entrega nada aquí: lo llena el uso |
  | `3 PROYECTO (documentación y fuentes)` | `ESPECIFICACION.md`, `BITACORA.md`, `LEEME.md`, `PUBLICAR-EN-GITHUB.md`, las revisiones y `ejemplos/` con los `.mscz` y MusicXML de Diego | Aquí van los dos documentos que se actualizan al cerrar sesión |

  **Nunca a la raíz del proyecto ni a otra subcarpeta.** El 21-09-2026 se entregó
  por error a una subcarpeta `armonizar/`, que quedó como una copia a medias —sin
  `css/`, sin `fuentes/` ni `sonidos/`— mientras la aplicación buena se quedaba
  sin actualizar: se corrigió y se borró la subcarpeta.
- `ejemplos/` ya **no se publica**: son partituras fuente de Diego, no las
  necesita la web. `LEEME.md` tampoco.
- **Publicada (20/9/2026)** en GitHub Pages, repositorio público
  `armonizar` de la cuenta `djvgon` de Diego:
  - Alumno: <https://djvgon.github.io/armonizar/>
  - Profesor: <https://djvgon.github.io/armonizar/configurar.html>
  Guía en `PUBLICAR-EN-GITHUB.md` (cuenta, repositorio, subida arrastrando la
  carpeta, activar Pages, actualizaciones). Las direcciones para los alumnos
  se generan desde el configurador publicado, no desde el local. La
  dirección sin ejercicio (`…/armonizar/`) es la práctica libre, con el
  desplegable del corpus; cualquier enlace a un ejercicio (`#ej=` o `#e=`)
  muestra solo ese ejercicio (decidido 20/9/2026). Comprobado
  desde fuera el mismo día: fuente, tres tipos de ejercicio, enlace generado
  con `https://`, ejercicio de Audición resuelto por teclado y corregido, sin
  errores de consola. Tras cada entrega a Drive, Diego vuelve a subir a
  GitHub el contenido de `1 WEB (subir a GitHub)`.

## 3. Decisiones acordadas (Diego, 20/9/2026)

1. **Notación del cifrado.** `VII6` se cifra `6`; el V7 en segunda inversión
   se cifra `+6`; el V7 en tercera inversión, `+4`; el V7 en primera
   inversión sobre el grado 7, `6/5` con el 5 tachado (quinta falsa de Furno).
   `6` y `6/3` son lo mismo. Una alteración suelta bajo la nota afecta a la
   tercera; si afecta a otro numeral, se adosa a él (`♯6`). El numeral
   tachado (barra diagonal) indica **solo** intervalo disminuido (`6/5̸`);
   el `+` indica el intervalo aumentado o la sensible (`+4`, `+6`, `7/+`), y
   los acordes aumentados no se marcan en el cifrado. Por tanto `+4` se
   escribe sin tachar (corregido el 20-09-2026).
2. **Repertorio configurable.** El profesor elige, al configurar el ejercicio,
   el repertorio de cifras; ese repertorio es la paleta que ve el alumno y se
   le muestra antes de empezar. La tolerancia se declara eligiendo vocabulario.
3. **Respuestas por nota.** Cada nota lleva un conjunto de cifras admisibles;
   la primera es la modelo. Cuando entren los *schemata* habrá que valorar
   respuestas por combinación (véase §8).
4. **RO solo por grados conjuntos.** Cuando el bajo salta, el cifrado viene de
   la función (subdominante → dominante) o del arpegio del acorde anterior.
   Durante la frase se evita el enlace V–I por salto (quinta descendente /
   cuarta ascendente), que se reserva para la cadencia final; en su lugar se
   usan las inversiones del V o del V7.
5. **Cadencia.** V (o V7) sobre el grado 5 seguido del grado 1 cierra la
   cadencia auténtica perfecta. Un ejercicio puede acabar en semicadencia.
6. **Modulación.** Hecha en los ejercicios configurados (20/9/2026,
   Etapa 5a); el generador automático (5b) queda pendiente. Decisiones de
   Diego:
   - El ejercicio lleva tramos (`modulaciones: [{nota, tonalidad}]`): desde
     la nota indicada —el acorde pivote, común a las dos tonalidades— rige la
     tonalidad nueva. El motor de reglas se ejecuta en cada tonalidad y en el
     pivote propone solo acordes comunes (si la RO no da ninguno, cualquiera
     del catálogo que lo sea; si tampoco, avisa para cambiar de pivote).
   - **Tras el cambio, la tonalidad nueva es la referencia**: el V de Sol
     sobre re se cifra «—», igual que en la menor el V sobre mi. No se
     marcan en la cifra las alteraciones respecto a la armadura inicial.
   - **El pivote se cifra en las dos tonalidades** (II = V). Como en el
     análisis tradicional, cada tonalidad escribe sus grados en un renglón
     propio, con su nombre al principio («Do M:», «Sol M:»); en el pivote,
     los dos grados van apilados —el de la tonalidad anterior en su renglón
     y el de la nueva en el siguiente— y unidos por dos líneas verticales
     continuas (| VI | sobre | II |). Diego pidió esta disposición el
     20/9/2026 en lugar de la casilla partida en horizontal.
   - **Tonalidades permitidas**: las cinco vecinas (misma armadura o una
     alteración de diferencia): desde mayor, V, IV, relativo menor, II y
     III; desde menor, relativo mayor, v, VII, iv y VI.
   - **Aviso al alumno**, a elegir en el configurador: `completo` (se
     muestra la tonalidad de llegada y desde qué nota; la fila «Tonalidad»
     viene rellena) o `existe` (solo se dice que hay una modulación; el
     alumno marca en la fila «Tonalidad» desde qué nota rige la nueva y
     cuál, con una paleta de las cinco vecinas). **Vale marcar el pivote o
     cualquier nota hasta la primera con alguna nota ajena a la tonalidad
     anterior**; en la nota marcada se piden los dos grados.
   - Corrección: si las marcas son correctas, los grados se leen según la
     lectura del alumno; si no, según la del ejercicio, aceptando en el
     pivote cualquiera de las dos lecturas; la modulación cuenta como un
     elemento más del resultado. Con reintentos, las marcas acertadas se
     fijan y las equivocadas se quitan.
   - La realización, el sonido y las tendencias de las voces (sensible,
     séptima) usan la tonalidad de cada tramo; la armadura dibujada es la
     inicial y las notas ajenas llevan su alteración; «Cadencia» suena en
     la tonalidad inicial.
   - Configurador: columna «Tonalidad» en la revisión (desplegable con las
     vecinas en cada nota) y opción de aviso; un cambio de armadura en un
     MusicXML se importa como modulación desde la primera nota de ese
     compás (el profesor ajusta el pivote y el modo).
   - Generador (5b, pendiente): fragmentos válidos de la RO enlazados por
     un pivote y confirmados con una nota ajena en las dos o tres notas
     siguientes.
7. **Realización de las voces.** Solo visualización: a cada cifra se le
   muestra el acorde realizado a cuatro voces en un pentagrama de sol sobre
   el bajo. Se sigue calificando únicamente la cifra y el grado. Hecha
   (20-09-2026, `js/realizacion.js`), con estas reglas:
   - Voces superiores = intervalos de la cifra; si solo hay dos (5/3, 6,
     6/4) se dobla el bajo (Furno: «l'8ª si può dare a tutte le corde»),
     salvo que el bajo sea la sensible: **la sensible no se dobla nunca**
     (ni la de la tonalidad ni la tercera de una dominante secundaria, en
     ninguna inversión, con séptima o novena); entonces se dobla la
     fundamental. La soprano se sitúa entre sol4 y la5 y **las tres voces
     superiores nunca abarcan más de una novena**, para que la mano derecha
     pueda tocarlas (en el corpus, de hecho, nunca pasan de la octava).
   - **La «posizione» de Furno es la disposición del primer acorde** (1.ª:
     octava en la soprano, 3–5–8; 2.ª: décima, 5–8–3; 3.ª: quinta, 8–3–5).
     Los acordes siguientes se conducen automáticamente: para cada acorde
     se generan todas las disposiciones correctas (qué nota en cada voz, en
     qué octava; en los acordes de séptima y en el I final también sin
     quinta, con la fundamental doblada) y se elige, por programación
     dinámica sobre toda la frase, la serie de menor coste. Cuestan: el
     movimiento de las voces; las quintas y octavas paralelas (mucho);
     **la séptima que no baja de grado** (mucho: nunca sube a la quinta;
     en V7 → I baja siempre a la tercera de I); la sensible en la soprano
     que no sube a la tónica; los acordes incompletos; los unísonos; la
     soprano fuera de registro; y, **en el acorde final, la soprano que no
     acaba en la tónica** (si no puede, en la tercera; la quinta es lo
     último). Cuando el bajo arpegia el mismo acorde (+6 → +4), las voces
     se reparten libremente. Así lo hace Furno en sus ejemplos, y así la
     RO no produce paralelas.
   - Comprobado en `pruebas.html` y en la auditoría del corpus: con
     conducción automática, 0 paralelas en los 35 ejercicios desde
     cualquier posición inicial, ninguna sensible doblada, ninguna séptima
     mal resuelta y 104 de los 105 finales (35 × 3 posiciones) con la
     tónica en la soprano (el restante, en 3.ª posición, acaba en la
     quinta porque la tónica solo se alcanzaba con quintas paralelas);
     con la misma disposición mantenida rígidamente en todos
     los acordes, 166 / 168 / 226 paralelas en total (en los saltos del
     bajo, sobre todo en la cadencia V–I). El interruptor «misma
     disposición en todos los acordes» y el contador de paralelas se
     quitaron de la página del alumno el 20/9/2026 a petición de Diego
     (confundían); siguen en `pruebas.html` y en el motor (`modo:
     'rigida'`) por si se quieren mostrar en clase.
   - Grabado: las dos notas de una segunda van pegadas a la plica, la
     inferior a la izquierda y la superior a la derecha (con plica arriba se
     desplaza la superior; con plica abajo, la inferior; en un racimo de tres
     se alterna).
   - **Un acorde solo se dibuja (y suena) cuando la nota tiene cifra y
     grado**; con la cifra sola no aparece nada. Si no se pide el grado,
     basta la cifra. El acorde se calcula a partir de la cifra (el grado no
     interviene en las notas): si el alumno pone un grado incoherente con
     la cifra, verá el acorde de la cifra.
   - Tras corregir, los acordes de las cifras erróneas se dibujan en rojo.
   - **Instrumentos reales** (20/9/2026): piano, clave y órgano con
     muestras del banco FluidR3_GM (renderizadas a mp3 por midi-js-soundfonts,
     licencia CC BY 3.0; `sonidos/LICENCIA-muestras.txt`), una muestra cada
     tercera menor entre do1 y do6 incrustada en base64 en
     `sonidos/piano.js`, `clave.js` y `organo.js` (≈ 0,6–0,7 MB cada uno);
     las notas intermedias se transportan desde la muestra más cercana. El
     archivo del instrumento se carga solo cuando hace falta (se precarga
     en el primer clic o tecla) y funciona también desde `file://`. Un
     desplegable «Instrumento» en la barra de sonido (Piano por defecto,
     Clave, Órgano, Sintético) recuerda la elección en el navegador. Un
     compresor suave evita la saturación de los acordes de cinco notas; el
     órgano repite su tramo estable si la nota es más larga que la muestra.
   - Sonido (`js/sonido.js`, Web Audio). Tres botones, con
     **el bajo doblado a la octava grave** en toda reproducción (para que
     destaque y ayude a reconocer las inversiones); nombres y comportamiento
     fijados por Diego el 20/9/2026:
     - «▶ Escuchar tono»: cadencia I–IV–V7–I en la tonalidad inicial, para
       situar el oído.
     - «▶ Escuchar propuesta»: lo que propone el ejercicio. En Análisis, la
       armonización que se ve; en Audición, la armonización que hay que
       reconocer (no se ve); en Armonización, **solo el bajo**.
     - «▶ Mi cifrado»: la realización de lo que el alumno ha cifrado hasta
       el momento (las notas sin grado y cifrado suenan solo con el bajo).
     - Un botón ▶ **encima de cada acorde** (sobre la clave de sol) hace
       sonar ese acorde de la propuesta (en Armonización, esa nota del
       bajo): reproduce el acorde, no el cifrado introducido; el botón de
       lo que suena se resalta. «■ Parar» (o Esc) detiene; «sonar al
       elegir» suena el acorde propio al completar grado y cifrado.
     - Lo que se dibuja mientras el ejercicio está abierto (decisión 14,
       20/9/2026): en Análisis, bajo y armonización modelo en el pentagrama
       de sol; en Armonización, solo el bajo; en Audición, **nada** (ni
       bajo ni realización: solo las casillas y los botones ▶), o solo el
       bajo si el profesor lo pide (`mostrarBajo`). Al cerrarse
       el ejercicio (todo correcto o «Ver la solución») se ven bajo y
       realización en los tres tipos —en Armonización y Audición, la
       realización de lo que el alumno ha cifrado, con los acordes erróneos
       en rojo—, y una casilla permite ocultar la realización.
8. **Dos respuestas por nota.** El alumno indica, además de la cifra, el
   grado de la escala sobre el que se construye la fundamental del acorde
   (I … VII, siempre en mayúsculas). El grado correcto se **deriva** de cada
   cifra admisible (`Teoria.romano`): `+6` sobre re en Do mayor → V; `6`
   sobre re → VII; `+6` sobre la (grado 6 descendente) → II, es decir, el
   grado literal de la fundamental, sin notación de dominante secundaria
   (V/V), que queda como decisión pendiente. Una nota cuenta como correcta
   solo si aciertan cifra y grado; la corrección muestra qué mitad falla y
   el desglose. Si la cifra dada no es admisible, el grado se da por bueno
   cuando coincide con el de alguna cifra admisible. Cada ejercicio puede
   desactivarlo con `pedirRomano: false`.
9. **Grado 6 descendente por cursos.** En tercero se armoniza con II4/3
   (cifra `4/3`, diatónica: la–do–re–fa); en cuarto, con la dominante
   secundaria del V (`+6`: la–do–re–fa♯). Ambas son admisibles siempre; cuál
   es la modelo lo decide la opción `preferir` del ejercicio (`preferir:
   ['+6']` para cuarto). Sobre el grado 2, `4/3` **no** se admite: la sexta
   es la sensible y se escribe `+6`.
10. **Números romanos siempre en mayúsculas.** No se distingue ii de II al
    estilo anglosajón: en el contexto diatónico la calidad del acorde ya está
    determinada por el grado, y la distinción duplicaría la paleta sin
    aportar al objetivo del ejercicio. Cuando entren los acordes cromáticos
    (cuarto), la distinción pertinente (II frente a V/V) se expresará con la
    notación de dominante secundaria, no con la caja. La calidad puede
    mostrarse en la corrección como información si se desea.
11. **`7` frente a `7/+`.** `7` es la séptima diatónica en estado fundamental
    (II7 antes de la cadencia); `7/+` (7 sobre +) es el V7 en estado
    fundamental, con la sensible como tercera. Sobre el grado 5 vale `7/+`,
    no `7` (mismo principio que 6/5̸ y +6: cuando el intervalo es el de
    dominante, se escribe el cifrado marcado).
12. **Corregir solo los errores.** Tras «Corregir», las casillas acertadas
    quedan fijas en verde y solo las erróneas siguen editables; la solución y
    las explicaciones no se enseñan hasta que el alumno pulsa «Ver la
    solución» o acierta todo. Se cuenta el número de intentos y se conserva
    el resultado del primero («al primer intento: 4 de 6»). Opción por
    ejercicio `reintentos` (por defecto activada); desactivada, un solo
    intento con la solución inmediata.
14. **Tres tipos de ejercicio** (`modo`), elegidos de forma destacada en el
    configurador; en los tres se responde igual (cifra y grado por nota) y
    la corrección es la misma:
    - **Análisis** (`'cifrar'`): se muestran desde el principio el bajo y la
      realización modelo a cuatro voces (conducción automática desde la 1.ª
      posición) y el alumno cifra cada acorde.
    - **Armonización de bajo** (`'armonizar'`, por defecto): **solo el bajo**; el
      alumno lo cifra y puede oír lo que escribe («Mi cifrado»). La
      realización de su cifrado se ve al terminar.
    - **Audición** (`'audicion'`): **no se ve nada**, ni el bajo ni la
      realización; el alumno escucha la armonización modelo («Escuchar
      propuesta», o acorde a acorde con el ▶ de encima de cada casilla, con
      botones destacados) y cifra lo que suena; puede oír su cifrado con
      «Mi cifrado». Bajo y realización aparecen al terminar. Opción por
      ejercicio (`mostrarBajo: true`, elegida en el configurador): que se
      vea el bajo mientras escucha (la realización sigue oculta).
    - **Armonización de soprano** (`'soprano'`, Etapa 7, 20/9/2026): las notas
      del ejercicio son la melodía, en el pentagrama de sol; el alumno da
      en cada nota la fundamental y la cifra **igual que en los otros
      tipos** (decisión de Diego: así responde de la misma forma en los
      cuatro tipos) y el bajo que resulta aparece escrito en el pentagrama
      de fa (la cifra dice qué nota del acorde va en el bajo:
      `Teoria.bajoDe`). **El acorde completo se ve en cuanto se responde**
      (21/9/2026), con la melodía fija en la voz superior, y es exactamente
      lo que el alumno ha escrito: una combinación incoherente (I con 6/5̸) o
      un acorde que no contiene la nota se dibujan tal cual, sin arreglos
      (`bajoDe` en modo no estricto; `Realizacion.disposicionForzada` cuando
      ninguna disposición correcta lleva la melodía arriba). Véase la
      decisión 21.
    Nombres de los cuatro tipos (Diego, 20/9/2026): Análisis, Armonización
    de bajo, Audición y Armonización de soprano; las claves internas
    (`cifrar`, `armonizar`, `audicion`, `soprano`) no cambian, para que los
    enlaces ya repartidos sigan valiendo.
    Lo que se ve en cada tipo lo fijó Diego el 20/9/2026 (antes Audición
    mostraba el bajo y Armonización tenía la opción `realizacion` para
    elegir cuándo ver la realización; esa opción ha desaparecido).
13. **Ayuda con los grados** (`ayudaGrados`, por ejercicio): `ninguna`
    (paleta I–VII sin lista), `lista` (por defecto: paleta completa y la
    fila «Grados en este ejercicio», deducida de las respuestas admisibles o
    fijada con `grados: [...]`) o `paleta` (la paleta de grados solo ofrece
    los del ejercicio: andamio para un primer contacto; combinada con los
    reintentos, permite acertar probando, así que conviene reservarla a la
    práctica inicial). Decidido tras valorar que limitar la paleta facilita
    demasiado si es la única forma de trabajar.
15. **Atajos de teclado.** Cada tecla de las paletas lleva un número
    pequeño: en los grados, el del grado (I = 1 … VII = 7); en las cifras,
    su posición en la paleta (1 … 9, 0 para la décima). Pulsar ese número en
    el teclado elige la opción en la casilla activa de la línea activa (la
    de cifras o la de grados, que se cambia con ↑ ↓; ← → mueven de nota).
    Sustituye a los nombres pequeños que había bajo cada cifra.
16. **Tamaño en pantalla** (20/9/2026): la partitura (bajo, realización y
    casillas de cifra y grado) va un 40 % más pequeña que en la primera
    versión: un espacio de pentagrama mide 10 px (`ESCALA_PX` en
    `partitura.js`) y, si no cabe, la partitura se reduce proporcionalmente.
    Las teclas de las paletas de cifra y grado se redujeron un 40 % y
    después se ampliaron un 10 % (≈ 66 % del tamaño original).
16 bis. **Silencios y frases** (21/9/2026). Un acontecimiento del bajo o de la
    melodía es `[nombre, duración]`; con `null` en el nombre es un **silencio**
    (en el texto del configurador, un guion bajo: `_`, `_n`, `_c`, `_r`). Los
    silencios se importan de MuseScore, se dibujan en los pentagramas visibles y
    ocupan su tiempo al reproducir, pero no llevan casilla ni respuesta. Además
    **cortan la frase**: la nota anterior se analiza como final (semicadencia o
    cadencia) y la siguiente como comienzo; no se conduce ni se juzga el enlace a
    través de un silencio, y en la armonización de soprano cada frase tiene su
    propio comienzo (tónica) y su propia cadencia S – D – T. Las respuestas siguen
    yendo por nota: `Teoria.eventos`, `notasDeCompases` y `cortes` traducen entre
    unas y otras.
16 ter. **Menor melódica** (Diego, 21/9/2026): «los grados 6 y 7 de la escala menor
    no tienen afinación fija: ascendiendo se toman del modo mayor (elevados medio
    tono) y descendiendo, de la escala natural». La función del acorde no cambia,
    solo su cualidad: en la menor, con el 6 elevado, el II es si–re–fa♯ y el IV,
    re–fa♯–la. En los bajos dados sale solo, porque cada nota lleva su alteración
    escrita; en la armonización de soprano, el acorde se construye con la
    inflexión que contenga la nota de la melodía (`Teoria.tonParaAcorde` y
    `tonParaBajo`, con la marca `{melodica: true}` en la tonalidad). Pendiente: una
    7.ª descendente natural en la melodía (sol♮ en la menor) no tiene acorde en el
    repertorio diatónico actual —pediría el III o el v menor—; falta decidirlo.
17. **Compases y figuras.** Cualquier compás (4/4, 3/4, 2/4, 2/2, 3/2) y
    figuras de redonda, blanca, negra y corchea, con puntillo. En el texto
    del bajo: sin sufijo = blanca, `r` redonda, `n` negra, `c` corchea, y un
    punto para el puntillo (`do3.` = blanca con puntillo). En MusicXML se
    leen `<type>` y `<dot>`. El configurador avisa (sin impedirlo) de los
    compases cuyas duraciones no cuadran con el compás, para permitir
    anacrusas y compases finales incompletos. Las duraciones se guardan en
    negras (3 = blanca con puntillo, 0.5 = corchea).

18. **Orden de respuesta** (20/9/2026): primero el grado de la fundamental
    y después el cifrado. La paleta «Grado de la fundamental» va encima de la
    de «Cifrados» (antes «Cifra»), la casilla activa inicial es la del grado
    y, al responder, se pasa del grado al cifrado de la misma nota (en un
    pivote: grado anterior, grado nuevo, cifrado). Las flechas ↑ ↓ siguen el
    orden visual de las casillas (cifrado arriba, grado debajo).
19. **Tamaños y móvil** (20/9/2026). Las cifras de las casillas y las de
    la paleta tienen el mismo tamaño (numerales de unos 11 px). En
    pantallas de menos de 720 px de ancho (móvil): las paletas de grado y
    cifrado se fijan en la parte baja de la pantalla como un teclado (sin
    los números de atajo), la partitura no se encoge sino que se desplaza
    en horizontal y la casilla activa se mantiene a la vista al avanzar; el
    enunciado va recortado a dos líneas (se despliega al pulsarlo) y la
    cabecera, las listas de grados y cifrados y la barra de sonido son más
    compactas.
20. **Funciones tonales** (20/9/2026). En cualquier tipo de ejercicio puede
    haber una fila «Función» (T · S · D) debajo de la de las fundamentales
    —orden de arriba abajo: cifrado, fundamental, función, todo bajo el
    pentagrama de la propuesta—, según el cuadro verde de Diego: **T = I y
    VI; S = II, IV y VI; D = V, VII y V7** (el VI es S si va a la
    dominante y T en los demás casos). Opción por ejercicio (`funciones`):
    `dadas` (el alumno la ve rellena y fija; en la melodía de soprano solo
    se admiten acordes de esa función) o `pedir` (la rellena él, antes que
    la fundamental y la cifra; se acepta la función del acorde modelo, la
    de cualquier acorde admisible o la del acorde dado si es correcto). La
    función de cada nota la fija el profesor en la revisión
    (`funcionesNotas`); si no, se deduce del acorde modelo.
21. **Armonización de una melodía de soprano** (Etapa 7, 20/9/2026). La RO
    no se aplica igual desde la soprano (para cada nota hay varios bajos
    posibles), así que el ejercicio impone el orden de decisiones de clase:
    la función de cada acorde (fila «Función», dada o pedida), y después
    el acorde por la RO leída al revés («quiero un si en el bajo bajo el
    fa: si con 6/5̸ es el V»). El motor (`Reglas.proponerSoprano`) calcula
    en cada nota **todos** los acordes del repertorio que contienen la
    nota (candidatos; para mi–fa–mi, todos los I–V7–I con sus
    inversiones, como pidió Diego), descarta los que doblan en el bajo la
    sensible o la séptima, y de entre ellos deja como admisibles los que
    caben en alguna **sucesión válida**: sin volver de la dominante a la
    subdominante, con la sensible del bajo subiendo a la tónica y la
    séptima del bajo bajando, sin octavas ni quintas seguidas entre bajo y
    melodía, 6/4 solo cadencial y final en I o V en estado fundamental. La
    sucesión modelo se elige por programación dinámica con preferencias:
    bajo por grados, las cifras de la RO en cada grado del bajo, S → D
    mejor que T → D, y el V en estado fundamental en la cadencia. Además,
    **reglas fijas de comienzo y cadencia** (Diego, 20/9/2026: «todo el
    tiempo ha de sonar D–T o S–D–T, y en la cadencia final S–D–T»):
    la primera nota lleva la tónica (I; si la nota no está en I, la
    dominante, como anacrusa; nunca el VI); la penúltima, una dominante
    (si la nota lo permite; si no, cadencia plagal: subdominante); la
    antepenúltima, **solo subdominantes** (II, II6, II7, II6/5, II4/3, IV,
    IV6, VI) siempre que la nota admita alguna; y, si el 6/4 está en el
    repertorio, la nota anterior a la dominante es de la tónica y la
    dominante va en estado fundamental, el **6/4 cadencial** es el modelo
    (con las subdominantes también admitidas) y la subdominante pasa a la
    nota anterior (S – 6/4 – V – I). El 6/4 solo existe en ese sitio y se
    trata como función D (adorno de la dominante). En una semicadencia, la
    penúltima lleva subdominante si puede. Otras exclusiones: VI solo en
    estado fundamental, VII solo como VII6, y ninguna primera inversión de
    I, IV o V con la tercera doblada en las voces extremas. **La
    subdominante (II, IV o VI) no vuelve a la tónica**: va a la dominante
    (regla de Diego, 20/9/2026). Única excepción: la bordadura **I – IV – I**
    (fórmula T S T, un esquema en sí), que se admite salvo que el ejercicio
    la prohíba (`formulaTST: false`), y la cadencia plagal final.
    **Repertorio por funciones** (Diego, 20/9/2026): en la armonización de
    soprano el configurador no ofrece cifras sueltas sino acordes agrupados
    por función —T: I, I6, VI; S: IV, IV6, II, II6, II7, II6/5, II4/3, V/V
    (+6 sobre el 6.º); D: V, V7, V6, V6/5̸, V4/3, V4/2, VII6, 6/4
    cadencial—, más la casilla de la fórmula T S T; por defecto, el
    repertorio de tercero (sin VI, sin V/V, sin 6/4). Solo los acordes
    marcados entran en el análisis (`ej.acordes`), y la paleta de cifrados
    del alumno se forma con sus cifras. El profesor
    revisa y fija el modelo como en los demás tipos; las respuestas se
    guardan como parejas `'V|65d'`. Al corregir, además de las parejas se
    comprueba el **enlace** entre dos respuestas admisibles seguidas
    (sensible o séptima sin resolver, octavas con la melodía, D → S) y se
    explica el fallo. El III queda fuera (no está en el cuadro verde); las
    séptimas diatónicas (7, 6/5, 4/3) solo se admiten sobre el II. El
    bajo deducido se escribe en la octava más cercana al anterior, dejando
    sitio a las voces intermedias, y la realización lleva la melodía fija
    en la soprano (sin posición inicial). **La voz dada —bajo o melodía— no
    se modifica bajo ningún concepto** (Diego, 21/9/2026): si un acorde no
    admite ninguna disposición correcta con la melodía arriba, se fuerza
    (melodía intacta, dos notas del acorde escrito debajo). Decisión
    pendiente: las tablas
    de la «RO para la soprano» de Diego, si las aporta, pasarían a ser las
    preferencias del modelo.
22. **Normas de enlace en la conducción automática** (pendiente, pedido el
    20/9/2026). Las normas de la pauta de corrección de Diego (XS1–XS4,
    XN1–XN6, Y1, Y4, Y5) se incorporarán a los costes de la realización
    automática para que esos errores no aparezcan, sin mostrar códigos en
    los cuestionarios. Y2 e Y3 (tesituras y distancias corales) no se
    aplican a la disposición de teclado de Furno. **Parcialmente hecho el
    21/9/2026**: los movimientos directos a la octava o a la quinta (XN2 con el
    bajo, XN3 entre las voces agudas, con sus excepciones de grado conjunto) pesan
    ya en la conducción automática, y las paralelas pesan más que cualquier otro
    defecto. Auditadas las 105 realizaciones del corpus (35 ejercicios × 3
    posiciones): 0 paralelas y 3 quintas directas entre voces interiores en 2 de
    ellas.
23. **Aviso de conducción de voces** (21/9/2026, `Realizacion.auditar`).
    Cuando la realización que se ve tiene un error de enlace, **las notas
    implicadas se dibujan en rojo** (las cuatro, en unas octavas o quintas
    seguidas) y, al pulsar cualquiera de ellas, se abre un **globo** con la
    explicación en lenguaje llano —sin los códigos de la pauta— y con los
    nombres de las voces y de las notas; el globo se dibuja en una banda
    reservada al pie de la partitura, unido a la nota por una línea fina,
    para no tapar nunca la música. Se comprueban: octavas y quintas
    seguidas entre dos mismas voces, por movimiento paralelo o contrario e
    incluidas las compuestas (XN1, XNc); octavas y quintas por movimiento
    directo con el bajo (XN2) y entre las tres voces superiores (XN3), con
    sus excepciones de grado conjunto y sin contar los cambios de
    disposición del mismo acorde (XN4); la séptima que no baja y la
    sensible de las voces extremas que no sube (XS4c); y las voces
    cruzadas (Y4a). Sirve sobre todo en la armonización de soprano: un
    acorde puede ser correcto en sí (II6) y no poder usarse ahí porque
    produce octavas con el bajo. El número de avisos se resume al corregir
    («Conducción de voces: 2 avisos»), pero no resta aciertos: la
    calificación sigue siendo la de las parejas grado + cifra.
24. **Alteraciones accidentales en la cifra** (21/9/2026, `Teoria.filasCifra`).
    Toda voz superior alterada **respecto de la armadura** lleva su alteración
    escrita junto al número de su intervalo; si la alterada es la **tercera**,
    la alteración va sola, sin número. El caso de todos los días es el **V del
    modo menor**, cuya tercera es la sensible: donde antes se veía la raya del
    5/3 ahora se ve **♯** en la menor (sol♯), **♮** en do menor (si♮, porque la
    armadura lleva si♭) y el signo que corresponda en cualquier otra tonalidad
    —el mismo que lleva la nota en el pentagrama—. Con la menor melódica, el
    6.º grado elevado se marca igual. Los cifrados que ya señalan la sensible
    con el `+` de Furno (`7/+`, `+6`, `+4`) no se tocan, y tampoco se añaden
    filas a los que tienen equivalente marcado (`6/5`, `4/3`, `7`): ahí la
    alteración la lleva ese otro cifrado, que es el que ofrece el repertorio.
    **La paleta no cambia y no hay respuestas nuevas**: el alumno sigue
    pulsando «—» y la aplicación escribe el signo al dibujar la cifra. Se ve en
    la casilla del alumno, en la respuesta modelo y en los chips de la revisión
    del profesor; los botones de la paleta y la lista «Cifrados en este
    ejercicio» siguen mostrando la cifra escueta, porque no corresponden a una
    nota concreta.

25. **Modo de un fragmento importado** (21/9/2026, `MusicXML.cerrar`). Una
    armadura sirve para dos tonalidades, y muchos fragmentos acaban en
    semicadencia, así que la última nota no basta. Ahora se suman indicios:
    acabar en la tónica (2), empezar en ella (1) y —el más claro— **que la
    sensible del relativo menor aparezca como alteración accidental** (sol♯
    con la armadura de Do, si♮ con la de Mi♭) (2). Para dar el menor por
    seguro se exige una prueba de verdad —la sensible escrita o el final en
    la tónica—, porque empezar en la tónica menor es también empezar en el VI
    del relativo mayor. Si los indicios empatan se toma el mayor y el
    fragmento se marca con «(?)» en la lista. Sobre los 196 fragmentos del
    banco de Diego, los dudosos bajaron de 22 a 7 y se corrigieron cuatro que
    se leían en el relativo mayor (semicadencias en la menor, mi menor, sol
    menor y re menor).

26. **Banco de fragmentos y fichas** (Etapa 10, 21/9/2026, `js/banco.js`).
    - **El banco se llena solo.** Al importar un archivo de MuseScore, el
      configurador analiza todos sus fragmentos con las opciones del momento y
      guarda cada uno con sus **etiquetas**, que salen del propio análisis:
      lección (del nombre del archivo), tonalidad y modo, alteraciones de la
      armadura, compás, número de notas y de compases, qué voces trae escritas,
      qué cifras y qué grados usa la respuesta modelo, si modula y un **nivel
      del 1 al 5**. Lo único que se escribe a mano es la lección, y viene
      propuesta. Cada entrada guarda las respuestas admisibles de las dos
      voces, de modo que sirve para los cuatro tipos de ejercicio.
    - **Nivel**: se calcula con el número de notas, cuántas cifras distintas usa
      el modelo, las alteraciones de la armadura, si es menor y si modula; al
      tipo de ejercicio se le suma su ajuste (Análisis −1, Armonización de bajo
      0, Audición +1, Armonización de soprano +1: armonizar una melodía cuesta
      más que armonizar un bajo). Se puede corregir a mano y se guarda.
    - **Sin duplicados.** Dos fragmentos son el mismo ejercicio cuando, en la
      misma tonalidad, coincide toda voz que los dos tengan escrita. Así los
      archivos «… - Bajo», «… - Soprano» y «… - Bajo y soprano» de una lección
      se funden en una sola entrada con las dos voces, pero dos melodías
      distintas sobre el mismo bajo siguen siendo dos ejercicios.
    - **Dónde vive**: el banco se guarda en el navegador del profesor y se
      descarga como `banco.json`, que se sube al repositorio junto a la
      aplicación. La página del alumno lo lee con `fetch`.
    - **Ficha**: un enlace `index.html#f=<filtro>` con el filtro y el tipo de
      ejercicio, no con los ejercicios. Al abrirlo, la página baraja los
      fragmentos que cumplen el filtro, toma N y los encadena con un contador
      («ejercicio 3 de 8») y un resumen final con el resultado de cada uno y un
      botón «Otra ficha como esta». Cada vez que se abre salen otros: sirve para
      practicar, no para calificar. El enlace es corto (unos 200 caracteres) y
      **no caduca al ampliar el banco**.

27. **Los avisos de conducción de voces se corrigen** (21/9/2026, pedido por
    Diego: «son errores similares a los de sintaxis»). Antes se señalaban en
    rojo y se explicaban, pero no había forma de arreglarlos: si los cifrados
    estaban bien, el ejercicio se cerraba con el choque dentro. Ahora:
    - **No restan aciertos** —el resultado sigue siendo función, grado y
      cifrado—, pero **hay que limpiarlos**: mientras queden, el ejercicio no
      se da por terminado y en vez de «Todas las respuestas son correctas»
      aparece «Corregir los errores».
    - Al pulsarlo, **las notas implicadas quedan editables** junto a las
      equivocadas, para probar otra de las cifras admisibles. El marcador los
      cuenta aparte: «Conducción de voces: 2 avisos (1 por arreglar)».
    - **Solo cuenta lo que ha causado el alumno**: se audita su armonización y
      la de la respuesta modelo, y se le pide arreglar únicamente los avisos
      que no estén también en el modelo. Si ese bajo no admite nada mejor, no
      se le exige lo imposible (en el corpus, 2 de las 105 realizaciones
      modelo tienen una quinta directa).
    - **En Armonización de bajo y en Armonización de soprano**, que es donde la
      armonización sale de lo que escribe el alumno. En Análisis la realización
      que se ve es la del modelo —no depende de su respuesta— y en Audición no
      puede enseñarse sin descubrirle el ejercicio; ahí los avisos se siguen
      viendo y explicando, pero no impiden terminar.
    - En Armonización de bajo la realización no se ve hasta el final; en cuanto
      sale un aviso **se queda a la vista** para que pueda ver lo que arregla,
      y las notas rojas se actualizan solas mientras cambia las cifras.

28. **Nada de síncopas armónicas** (21/9/2026, regla de Diego). Un acorde no
    puede entrar en parte débil y prolongarse sobre la fuerte: **al pasar a una
    parte más fuerte la armonía ha de cambiar**.
    - **Fuerza métrica** (`Teoria.fuerzasMetricas`): 3 el primer tiempo del
      compás; 2 la mitad del compás, solo en los compases binarios (el 3.º de
      4/4, el 2.º de 2/4); 1 los demás tiempos; 0 a contratiempo. En los
      compases ternarios no hay mitad, de modo que el 2.º y el 3.er tiempo
      pesan igual: un acorde que entre en el 2.º de 3/4 y siga en el 3.º **no**
      es síncopa (lo pidió Diego expresamente).
    - **No cuenta el arpegio**: el mismo acorde con el bajo en otra nota
      (V4/3 → V6/5 cruzando la barra) es la marcha normal de la regla de la
      octava y está en el corpus. La síncopa es repetir el acorde **sobre la
      misma nota del bajo y con la misma cifra**; añadir la séptima al mismo
      acorde (V → V7 sobre el mismo bajo) sí es un cambio de armonía y se
      admite.
    - **En el bajo dado**, cuando la nota se repite sobre el tiempo fuerte la
      regla R3 ya no mantiene el acorde: si la nota siguiente baja de grado,
      esa nota se vuelve **séptima preparada** y se cifra **4/2** (o +4 si el
      intervalo ya es el de dominante); si no, se proponen los acordes del
      repertorio con otra fundamental. Además `Reglas.proponer` repasa el
      modelo entero y, donde queda una síncopa, adelanta otra cifra admisible
      de esa nota o de la anterior.
    - **En la melodía de soprano** la exigencia entra en `enlaceValido`, de
      modo que el modelo que elige la programación dinámica nunca sincopa.
    - **Para el alumno es un error de enlace**, como las octavas seguidas o
      «la subdominante no vuelve a la tónica»: la casilla sale en rojo, se
      explica («síncopa armónica: el acorde entra en parte débil y se prolonga
      sobre la fuerte») y queda editable al pulsar «Corregir los errores». En
      Armonización de bajo y en Armonización de soprano.
    - Sobre el banco de Diego, las síncopas del modelo bajaron de 11 a 1 (la
      que queda está en el fragmento de A3-1 al que aún le falta la barra doble
      del compás 17), y **el corpus sigue reproduciéndose entero**: 273 de 273.
29. **Cifrado 4/2** (21/9/2026). Séptima diatónica en tercera inversión (2ª, 4ª
    y 6ª): la séptima en el bajo, preparada, que baja de grado. Completa la
    serie 7 – 6/5 – 4/3 – 4/2 y es el cifrado del **II4/2** sobre la tónica que
    resuelve la nota repetida. Entra en el repertorio por defecto y, en la
    armonización de soprano, en el catálogo de acordes como subdominante. Con
    el intervalo de dominante vale el marcado `+4` (`MARCADOS`).

30. **Cada fragmento lleva el repertorio de su lección** (21/9/2026, pedido por
    Diego: «cuando se mezclan los fragmentos de A3-3 y A3-7 es imposible acertar
    con la armonización esperada»). Al añadir un fragmento al banco se guarda con
    él el repertorio marcado en el paso 3 —las cifras y, en la armonización de
    soprano, los acordes—, que es **el de su lección**. Una ficha ya no impone el
    repertorio del filtro: cada fragmento se juega con el de la lección a la que
    pertenece. En la página del alumno aparece, encima del ejercicio, una fila
    **«Lección»** con su nombre («A3-5 · El 6/4 cadencial») y otra con **los
    acordes de esa lección** (grado y cifra, no solo las cifras). El panel del
    banco enseña el repertorio de la lección elegida y tiene un botón para
    rehacerlo con el que esté marcado en **«Repertorio de la lección»**, sin volver a
    importar el archivo.
    Un fragmento con avisos (alguna nota sin cifra posible) se marca con ⚠ en la
    tabla y **no entra en las fichas**.

31. **La sensible se eleva solo en los acordes de dominante** (21/9/2026).
    Hasta ahora las voces superiores se construían SIEMPRE sobre la escala
    armónica, de modo que cualquier acorde que contuviera el 7.º grado lo
    llevaba elevado. Eso hacía que el **III saliera aumentado** por defecto
    (do–mi–sol♯ en la menor) y que, al cifrarlo, la aplicación escribiera un
    `♯5` que el alumno no había puesto: pulsaba «—» y veía «♯5».
    Ahora la escala armónica se usa en los acordes cuya fundamental es el **5.º
    o el 7.º grado** (V y VII, y los cifrados de séptima de dominante, que se
    construyen aparte); en los demás la 7.ª se queda natural. Así el III es
    mayor —como dice Diego que suele ser—, el I con séptima es menor, y el
    cifrado del alumno se dibuja tal como lo escribió.
    **Pendiente** (va con «el III como acorde propio», A4-2): que la 5.ª del III
    pueda elevarse cuando el sol asciende al sol♯ de la dominante, como el 6.º y
    el 7.º grados de la menor melódica, que no tienen afinación fija. Hoy el III
    es siempre mayor.

32. **Un cambio de armadura cierra el fragmento** (21/9/2026). En un archivo de
    lecciones cada ejercicio va en su tonalidad, así que un cambio de armadura
    es un ejercicio nuevo aunque se haya olvidado la barra doble: el importador
    cierra ahí el fragmento y avisa («conviene poner también la barra doble»).
    La excepción es que el fragmento ya lleve una **etiqueta de tonalidad**: eso
    significa que la modulación está escrita a conciencia, y entonces el cambio
    de armadura se sigue leyendo como modulación (decisión 6). Con esto, los dos
    ejercicios de A3-1 que estaban pegados por las barras que faltan en los
    compases 17 y 22 entran ya como cuatro fragmentos independientes, y el banco
    pasa a **130 fragmentos sin ninguna síncopa armónica en el modelo**.

33. **La armadura, la tonalidad y el cifrado han de decir lo mismo** (21/9/2026).
    El fragmento A3-8-03 (`do do si sol | do`, armadura de Do M) se leía en Sol M
    y se cifraba con acordes de Do M. Tres arreglos en el importador:
    - **El rótulo va donde está escrito.** MuseScore coloca los textos con
      `<location><fractions>`, que mueve el cursor dentro del compás; el lector
      no lo miraba y todos los rótulos caían al final del compás (o al principio
      del siguiente). Ahora `js/musescore.js` calcula el tiempo exacto de cada
      rótulo y lo pasa en el `<offset>` del `<direction>` de MusicXML. Con esto
      los acordes pivote caen donde Diego los escribió: el **do** del fragmento 1,
      el **la** del 6 y el **mi** anterior al fa♯ del 7 —las tres correcciones que
      pidió—, sin tocar nada en la partitura.
    - **Un rótulo al principio ya no manda sobre la armadura.** El «Sol M» que
      abría A3-8-03 era el final del ejercicio anterior. Ahora un rótulo inicial
      fija la tonalidad solo si nombra una de las dos tonalidades de la armadura,
      o si la música NO cabe en ninguna de ellas (entonces la armadura es la
      equivocada). Si no, manda la armadura y se avisa.
    - **Coherencia general.** Si un fragmento no modula y alguna nota no cabe en
      su tonalidad (natural, armónica o melódica), se busca la tonalidad vecina
      —hasta dos alteraciones— encabezada por la nota final o la inicial en la
      que sí quepa, y se marca con (?). Así el ejercicio de A3-2 escrito con la
      armadura del anterior se lee en **la menor** y no en mi menor.

34. **La cifra ha de cuadrar con el bajo escrito** (21/9/2026). El motor descarta
    toda cifra cuyo bajo teórico (`Teoria.bajoDe`) no sea la nota escrita: un
    `V6` sobre un sol♮ en la menor pide sol♯, así que no se propone. Lo que antes
    salía como un «V6 sin sensible» ahora queda sin cifra y el fragmento se marca
    para revisar: es la señal de que falta un rótulo de modulación.

35. **Las dominantes secundarias son opcionales** (21/9/2026). El `+6` sobre el
    6.º grado da el `II+6` (V/V, decisión 9). Es recurso de A4, así que en el
    bajo dado solo se propone si la lección lo trae expresamente en su lista de
    acordes (`II|+6` está en el catálogo con la casilla sin marcar). Antes se
    colaba en tres fragmentos de A3-6, donde el alumno no podía acertarlo porque
    no figuraba en el repertorio que se le muestra.

36. **Modulación cromática** (21/9/2026). Si la nota rotulada lleva una
    alteración ajena a la tonalidad de partida (el do♯ al pasar de Sol M a Re M),
    no hay ningún acorde común: no existe pivote. En vez de dejar la nota sin
    cifra, la tonalidad nueva empieza ahí con sus propios acordes y se explica:
    «Modulación cromática: la alteración de esta nota es ajena a Sol M, así que
    no hay acorde pivote; aquí empieza ya Re M».

37. **El 3.er grado como nota final es el I6** (21/9/2026). La regla del final
    daba estado fundamental a cualquier nota, y un fragmento que acaba en el 3.er
    grado salía cifrado **III** —que deja sin resolver la sensible y la séptima
    del acorde anterior—. Ahora propone `I6` (el `53` sigue siendo admisible).
    Con esto desaparecen los diez «III finales» del banco.
    Además, si el último acorde no es ni I ni V (ni cadencia ni semicadencia), el
    fragmento se marca con un aviso: es señal de que falta el rótulo de vuelta a
    la tonalidad de partida.

38. **Cada fragmento del banco, un identificador propio** (21/9/2026). El número
    se contaba por archivo, de modo que una lección repartida en varios archivos
    (bajos, sopranos, melodías) repetía identificadores: 131 fragmentos con solo
    114 identificadores distintos. Ahora se toma el primero libre de esa lección.

39. **Delante de la tónica solo va la dominante** (21/9/2026). La subdominante no
    vuelve a la tónica mientras no se haya dado la fórmula T S T, que todavía no
    tiene fragmentos. Donde el motor ponía `IV – I6` ahora pone la dominante que
    cabe sobre ese mismo bajo: casi siempre el **V4/2**, con la séptima preparada
    por el acorde anterior, que baja de grado a la tercera de la tónica. Así, el
    fragmento `do mi | fa fa | mi` pasa de `I | I6 | IV | IV | I6` a
    **`I | I6 | IV | V+4 | I6`** (T T S D T).

40. **En la cadencia final, la subdominante antes de la dominante** (21/9/2026),
    siempre que se pueda. Si el final era una fila de acordes de dominante —el V
    arpegiado durante dos compases—, los primeros se cambian por subdominante y se
    deja la dominante pegada a la tónica: el esquema es **S – D – T**. El fragmento
    `do re mi | fa re | sol | do` pasa de `I | V+6 | I6 | V+4 | V+6 | V | I` a
    **`I | V+6 | I6 | IV | II | V | I`**.
    Quedan 13 fragmentos sin subdominante en la cadencia: en todos ellos las notas
    que preceden a la tónica son el 5.º o el 7.º grado, donde no hay ningún acorde
    de subdominante posible (y en A3-1 el repertorio son solo I, V y V7). El motor
    los marca (`sinSubdominante`) en vez de forzar nada.

41. **El modelo se limita a los acordes de la lección** (21/9/2026). Hasta ahora la
    lista de acordes del paso 3 solo gobernaba la armonización de melodías; en el
    bajo dado mandaba únicamente la lista de cifras, de modo que salían acordes que
    el alumno no tenía a mano. Ahora, si el ejercicio trae la lista de acordes de su
    lección, el modelo y las admisibles se limitan a ella: es lo que deja fuera el
    **III** (en estas lecciones la tónica es solo I, en estado fundamental o en
    primera inversión) y el VII en estado fundamental. Como consecuencia, **las
    reglas se prueban hasta que una deje alguna cifra del repertorio**: que una regla
    se cumpla ya no basta si lo que propone no está disponible —el arpegio del VII
    sobre la sensible, cuando la lección solo tiene I, V y VII6, deja paso al V6—.

42. **Un fragmento, un identificador; y la misma música, una sola entrada**
    (21/9/2026). Dos entradas con la misma música en tonalidades distintas son el
    mismo ejercicio cuando al juntarlas aparece la voz que a una le faltaba: es lo
    normal entre el archivo de bajos y el de melodías, y solo la melodía —con su
    sensible escrita— dice de verdad en qué tonalidad está. Manda entonces la
    lectura de las dos voces. Con esto, el ejercicio de A3-2 que entraba dos veces
    —una en mi menor, sin melodía, y otra en la menor— queda en una sola entrada en
    **la menor**.

43. **Correcciones de Diego en las partituras** (22/9/2026). En *A3-8. Modulación al V*
    ha puesto el rótulo «Do M» sobre el sol del fragmento 6, que modulaba al V y volvía:
    ahora sale `I | II | V 6/5̸ | V | I`, y con eso no queda ningún fragmento que acabe
    en un acorde que no sea tónica ni dominante. En *A3-2 – Fragmentos Sopranos* ha
    partido con una barra doble el ejercicio cuyo final cadenciaba en el relativo mayor:
    salen dos fragmentos independientes, uno en la menor y otro en Do mayor, los dos
    limpios. El banco queda en **131 fragmentos**. Falta la misma barra doble en el
    archivo de bajos de A3-2, donde ese ejercicio sigue entero y sin cifrar del todo.

44. **Sintaxis de la cadencia, segunda vuelta** (22/9/2026). Cuatro arreglos que van
    juntos, todos nacidos de la misma observación de Diego —el análisis de un ejercicio
    de A3-8— y de la ortografía armónica (la nota tendencial no se dobla y ha de
    resolver):
    - **El 6/4 es el CADENCIAL.** Solo se propone sobre el 5.º grado y solo cuando la
      nota siguiente repite esa misma nota, para que resuelva en el V sobre ese bajo.
      Desaparece así el 6/4 como arpegio de la tónica (do → sol), que ni resolvía ni era
      dominante aunque la fila de funciones lo diera por tal. Y, en cambio, **se ofrece
      ahora sobre el 5.º grado repetido**, que es justamente la fórmula de A3-5: donde la
      melodía trae la tónica o la tercera, el modelo es I6/4 – V – I.
    - **La voz compañera entra en el motor.** Cuando el archivo trae las dos voces, la
      melodía escrita elegía entre las admisibles DESPUÉS de haber corrido el motor
      (`Banco.preferir`), de modo que las reglas de las notas siguientes —el arpegio, la
      nota repetida— habían partido de un acorde que luego cambiaba. Ahora la nota que
      suena a la vez entra como `ej.companera` y elige dentro del propio motor; el bajo ya
      no pasa por `preferir`, y así hay una sola fuente de verdad.
    - **El motor se pasa dos veces.** La sintaxis de la cadencia corrige acordes, y esas
      correcciones cambian lo que las reglas deben ver en las notas siguientes. Se vuelve
      a leer todo con las cifras corregidas ya impuestas.
    - Con esto, los avisos de conducción de voces en la realización modelo de todo el
      banco bajan de 11 a 4 (dos octavas o quintas por movimiento directo en fragmentos
      de tres y cinco notas, y dos séptimas de A3-5 que el arpegio del mismo acorde deja
      en otra voz).

45. **Visor y editor de los fragmentos del banco** (22/9/2026). «Cargar», en la tabla del
    paso 6, ya no solo traía la música: ahora trae **el análisis que hay guardado** —la
    tonalidad, las modulaciones y las cifras admisibles de cada nota, con la modelo
    delante—, de modo que el paso 4 sirve de visor de lo que el alumno va a recibir. Y lo
    que se corrija allí **se guarda de vuelta en el fragmento** con «Guardar los cambios en
    el banco»:
    - se escriben la tonalidad (que queda marcada como segura, la ha fijado el profesor),
      las modulaciones y las respuestas de esa voz;
    - si han cambiado la tonalidad o las modulaciones, **la otra voz se vuelve a analizar
      sola** en la tonalidad nueva, que sus respuestas estaban hechas en la de antes;
    - las **etiquetas** (cifras, grados, si modula, nivel) y los avisos se recalculan con
      `Banco.etiquetar`, que se ha separado de `Banco.entrada` justamente para esto;
    - no se guarda si alguna nota se ha quedado sin ninguna cifra marcada.
    El fragmento que se está revisando se recuerda en el borrador (por identificador y
    voz), así que recargar la página no pierde el enlace. Y el banco sigue viviendo en el
    navegador: al terminar hay que **descargar `banco.json` y subirlo a GitHub**.

46. **La dominante de la dominante (V/V)** (22/9/2026). Entra en A3-8, que es donde están
    los fragmentos con el giro `do do♯ re` —los grados IV, ♯IV, V—.
    - **Cómo se escribe.** Se escribe **V/V** (corregido el 22/9/2026: véase la decisión
      48; por dentro el acorde sigue siendo el II con cifra marcada). La cifra es la misma familia marcada del V7,
      porque la sonoridad es la misma —séptima de dominante— y solo cambia sobre qué grado
      se construye: `7/+` en estado fundamental, **`6/5̸` sobre el ♯IV** (que es donde cae
      casi siempre), `+6` sobre el 6.º grado y `+4` sobre la tónica. El `+` y la 5.ª
      tachada ya dicen «esto es una dominante»; la alteración la lleva el propio bajo
      escrito, así que la cifra no necesita ningún signo más.
    - **Cómo se construye.** `Teoria.bajoDe` levanta ahora el acorde de séptima de
      dominante ENTERO sobre su fundamental (3.ª mayor, 5.ª justa y 7.ª menor) y deduce el
      bajo del miembro que la cifra pone debajo, en vez de sacarlo de la escala. Así el
      6/5̸ del V/V cae sobre el 4.º grado **elevado** y no sobre el diatónico. Las cuatro
      cifras de dominante se admiten ya sobre el II (antes solo el `+6`).
    - **Cuándo lo propone el motor.** Regla nueva **R0**, la primera que se prueba después
      de la nota final: *4.º grado elevado → V/V en primera inversión (6/5̸)*, con su
      explicación en lenguaje llano. Las demás inversiones quedan para la melodía dada y
      para cuando el profesor las marque a mano.
    - **Función tonal: DD.** Corregido el 22/9/2026 (decisión 48): el V/V **no** es
      subdominante, porque es un acorde de dominante. Su función es **DD**, y el giro sale
      **S – DD – D – T** (`IV · V/V 6/5̸ · V · I`).
    - **Repertorio.** `II|65d`, `II|7+`, `II|+6` y `II|+4` están en el catálogo del paso 3,
      sin marcar por defecto, y forman parte del repertorio de A3-8.

47. **Ida y vuelta = tonicización, no modulación** (22/9/2026). Un rótulo que abre una
    tonalidad y otro que devuelve a la de partida una o dos notas después no son una
    modulación: el importador no anota ahí ningún cambio de tonalidad y el pasaje se sigue
    leyendo en la tonalidad de partida, con ese acorde como dominante secundaria. Los
    rótulos de la partitura no sobran —siguen marcando dónde está el acorde alterado—, así
    que no hay que tocar los archivos de MuseScore. Con esto, tres fragmentos de A3-8 que
    modulaban y volvían en un solo acorde pasan a leerse enteros en su tonalidad:
    `I · IV · II6/5̸ · V · I` en vez de `I · IV · V6/5̸ (de Re M) · V (de Sol M) · I`.
    El 4.º grado elevado cuenta además como nota propia de la tonalidad en la comprobación
    de coherencia entre armadura, tonalidad y música.

48. **Funciones diatónicas y funciones cromáticas: el V/V se escribe V/V y su función es
    DD** (22/9/2026, corrección de Diego). Es la decisión que ordena los dos cuadros —el
    verde (sintaxis diatónica) y el azul (sintaxis cromática)—, y reemplaza lo que decía la
    decisión 46.
    - **El razonamiento.** T, S y D son las funciones tonales **diatónicas**: en ellas no
      hay alteraciones, salvo la del intercambio modal por el que en el modo menor se
      emplea la dominante mayor del homónimo (para reforzar el efecto conclusivo). Un
      acorde alterado no puede llevar una de esas tres letras sin inducir a confusión: `II
      6/5̸` **no** es una subdominante, porque es un acorde de dominante. De ahí que las
      funciones **secundarias** lleven signo propio.
    - **Cómo se escribe el grado.** **`V/V`**: la barra dice «dominante secundaria de», lo
      mismo que `/IV` en `IV/IV` diría «subdominante secundaria de». Es la forma más fácil
      de teclear. La alternativa de Diether de la Motte —dos **DD** superpuestas— queda
      anotada por si algún día se dibuja el cifrado funcional.
    - **Cómo se llama la función.** **`DD`**, «dominante de la dominante», la doble
      dominante. Aparece en la fila «Función», en la paleta del alumno (tecla 8) y en el
      desplegable del configurador, y **solo** cuando el ejercicio la usa: los ejercicios
      sin dominantes secundarias siguen viendo T, S y D a secas.
    - **Sintaxis.** El V/V resuelve en la dominante —es su tónica momentánea—: `DD → D` es
      la única salida admitida. **Corregido el 28/12/2026 (Diego):** «lo importante de DD no es
      lo que lleva antes, sino en dónde resuelve»; de D a DD sí se puede ir (`V – V/V – V`). El VI que precede a un V/V hace
      de subdominante, igual que cuando precede a un V. Así el giro completo es
      **T – S – DD – D – T**.
    - **Por dentro no cambia nada.** El acorde sigue siendo la séptima de dominante
      levantada sobre el 2.º grado (`II|65d`, `II|7+`, `II|+6`, `II|+4`). `Teoria.gradoEscrito`
      traduce al escribir y `Teoria.gradoInterno` al leer; `Teoria.romanoEscrito` hace lo
      propio con el grado deducido del bajo. Lo que se guarda en el banco, en el corpus y
      en las direcciones no cambia: solo cambia lo que se ve y lo que se corrige.

49. **El plan del cuadro azul** (22/9/2026). Lo que queda de sintaxis cromática, para
    cuando toque:
    - **Dominantes secundarias**: hechas (decisión 48), de momento solo el V/V.
    - **Préstamos modales del homónimo menor en el mayor**: grado diatónico más
      **apóstrofo** (`II'`). Es una convención propia de la asignatura; véase el informe
      `PRESTAMOS-MODALES-NOTACION.md` con lo que se usa en los conservatorios.
    - **Modulación diatónica**: como hasta ahora, superponiendo las dos lecturas del
      acorde pivote —tono antiguo y tono nuevo— unidas por una doble línea vertical. Ya
      está implementado (casilla partida en la fila de grados).

50. **Soprano y tenor, dentro de la octava** (22/9/2026, Diego). En la realización a cuatro
    voces, la distancia entre la soprano y el tenor no puede pasar de la **8ª**, para que las
    tres voces superiores se toquen de una vez con la mano derecha en el piano. Es la regla
    clásica de disposición (las tres voces agudas dentro de la octava; solo el salto del bajo
    al tenor queda libre), y aquí tiene además esa razón práctica.
    - `Realizacion.ABERTURA_MAX` pasa de 14 semitonos (novena) a **12**. Antes era un tope
      blando heredado; ahora es la regla.
    - **Red de seguridad.** Si con la octava no queda ninguna disposición posible —puede
      pasar con una melodía dada muy aguda sobre un bajo muy grave—, se admite hasta la
      novena, pero la disposición queda marcada `abierta` y paga 30 de coste, así que solo
      sale cuando no hay otra. Nunca se queda un acorde sin realizar.
    - La disposición **forzada** (melodía obligada que ningún acorde correcto admite arriba)
      sube también el tenor hasta entrar en la octava, siempre que quede por encima del bajo.
    - **Efecto medido.** En el corpus, 4 acordes de 819 pasaban de la octava; en el banco, 1
      de 3297; en una batería de 1100 combinaciones extremas de cifra, bajo y soprano, 98.
      Ahora: **0** en los tres casos, con la abertura máxima en 12 semitonos exactos. Las
      paralelas, las séptimas, las sensibles dobladas y los avisos de realización no cambian
      (32 antes y 32 después en el banco entero, los mismos). La realización **rígida** (las
      tres posiciones de Furno) ya cumplía la regla: 0 casos antes y después.

51. **La realización se ve mientras se cifra, también en la armonización de bajo**
    (22/9/2026, Diego). Hasta ahora, en la Armonización de bajo el alumno veía la
    realización de su cifrado **al terminar**. Ahora se escribe en el pentagrama a la vez
    que señala el grado y la cifra, nota a nota, como ya ocurría en la Armonización de
    soprano. Lo que se dibuja es **su** cifrado, no el modelo, así que no descubre nada:
    es ver escrito lo que uno acaba de decidir. Los avisos de conducción de voces
    (octavas, quintas, sensibles y séptimas sin resolver) salen desde el primer momento, en
    rojo y con su explicación al pulsarlos. La **Audición** sigue esperando al final: allí
    dibujar el acorde enseñaría el bajo que hay que reconocer de oído
    (`Ejercicios.realizacion` → `'alCerrar'` solo en `audicion`).

52. **Grados de la escala sobre el bajo, al modo de Gjerdingen** (22/9/2026, Diego). Encima
    de cada nota del bajo, dentro de un **circulito negro sin relleno**, la cifra arábiga
    del grado que esa nota ocupa en la escala del tono. Sirve para que la relación entre el
    bajo dado y la **regla de la octava** se vea de un golpe, sobre todo al principio del
    curso.
    - **Alteraciones.** Si el grado va alterado, la alteración se escribe dentro con la
      cifra (**♯4**) y el óvalo se ensancha. Es justo lo que hace falta en las dominantes
      secundarias —el ♯4 del V/V— y en la monte cromática.
    - **Modulación.** El grado se mide en la tonalidad que rige en esa nota, así que cada
      tramo cuenta desde su propia tónica; en el pivote se usa ya la nueva, que es la
      lectura que se le pide al alumno.
    - **Dónde y cuándo.** Van puestos por defecto. El profesor puede quitarlos en el paso 3
      del configurador (*Grados de la escala sobre el bajo*, que escribe `gradosBajo: false`
      en el ejercicio) y el alumno puede ocultarlos con el interruptor **Grados del bajo**.
      En la Audición no aparecen, porque allí el bajo no se ve.
    - En la armonización de soprano el circulito va sobre el **bajo deducido**, que es el
      que se dibuja en el pentagrama de fa.
    - **Dónde se colocan** (corregido el 23/9/2026, Diego). Los circulitos van en una FILA,
      a una altura que sale de la música: por encima de la nota más aguda del bajo y, si su
      plica va hacia arriba, de la punta de la plica. A una altura fija se le montaban
      encima a los bajos agudos —un re4 sale tres posiciones por encima del pentagrama—.
      El hueco entre los dos pentagramas crece solo lo que haga falta, de modo que en un
      bajo normal la partitura queda igual de compacta que antes. Comprobado sobre los 1662
      circulitos del banco (las dos voces, con la realización a la vista): **0 solapes**,
      con un hueco mínimo de 0,85 espacios.

53. **La tonalidad que de verdad cuadra** (22/9/2026, a raíz de una corrección de Diego).
    Una armadura sirve para dos tonalidades, y el importador elegía entre ellas por cómo
    empieza y cómo acaba el fragmento, porque acabar en la tónica es el indicio más fuerte.
    Eso falla en las **semicadencias**: un fragmento en la menor que acaba en mi se leía
    como mi menor. La prueba definitiva la da el repertorio de la lección: **si con la
    tonalidad deducida hay notas del bajo que no admiten ningún acorde, esa tonalidad es la
    equivocada**.
    - `Banco.entrada` prueba primero la tonalidad que trae el fragmento; si el bajo sale
      incompleto, recorre las candidatas de `Teoria.tonalidadesCandidatas` —la relativa, la
      última nota como tónica y **la última nota como 5.º grado (la semicadencia)**, siempre
      que admitan todas las notas— y se queda con la primera en la que **todas** las notas
      del bajo tienen cifra.
    - Solo se aplica cuando hay bajo y el fragmento no modula: en el bajo dado cada nota ha
      de llevar acorde, de modo que quedarse sin cifra es prueba de verdad; en una melodía
      de soprano no lo es.
    - **Cuándo se avisa.** Si la tonalidad corregida lleva las mismas alteraciones, solo se
      había equivocado el modo y no hay nada que arreglar en la partitura: se corrige en
      silencio. Si lleva otras, la armadura está mal escrita y la entrada queda marcada con
      (?) y con un aviso que nombra las dos tonalidades.
    - `Teoria.cabeEnTonalidad` (antes `cabeEn`, privada de `musicxml.js`) pasa a `teoria.js`,
      que es de donde la usan los dos.

54. **En Análisis y Audición, la respuesta ha de ser el acorde que se muestra**
    (22/9/2026, Diego). Los dos tipos de ejercicio en que el alumno **no elige** la
    armonización —la tiene delante, escrita a cuatro voces o sonando— pedían hasta ahora
    «una cifra admisible sobre ese bajo», y eso es demasiado: en un `si – fa♯ – si` de si
    menor se daba por bueno `I · V7 · I` aunque la realización enseñe la tríada de
    dominante, sin séptima, porque sobre ese fa♯ el V7 también cabe.
    - **La regla.** En `cifrar` y `audicion`, `Ejercicios.admisibles` deja solo las cifras
      que producen **las mismas notas** que la modelo, que es la que se dibuja y la que
      suena. Quedan dos cuando dos cifras distintas dan el mismo acorde; si no, queda una.
    - En las dos **armonizaciones** no cambia nada: ahí el alumno decide, y toda
      armonización correcta del bajo (o de la melodía) sigue valiendo. Es la diferencia
      entre reconocer y componer.
    - **Efecto medido.** En el banco, 223 alternativas retiradas sobre 555 notas de bajo.
      Ninguna nota se queda sin respuesta posible: la modelo siempre sobrevive.
    - El cifrado ya escribía la alteración que hace falta: sobre el 5.º grado del modo
      menor, el `5/3` se dibuja como un **♯** solo (`Teoria.filasCifra`), que es lo que
      Diego llama «V♯».

55. **La ficha tiene sus propias opciones** (22/9/2026, Diego). Una ficha se prepara para un
    grupo y un momento del curso, así que tres opciones se eligen **en el paso 6**, junto al
    filtro, y no se heredan del paso 3: la **ayuda con los grados**, la **respuesta modelo
    sobre el 6.º grado descendente** (II4/3 o +6) y la **fila de funciones tonales**. Viajan
    dentro del `#f=` de la ficha, de modo que los enlaces repartidos las conservan.
    Las demás opciones del paso 3 —pedir el grado, permitir corregir los errores, los grados
    del bajo y, en la Audición, qué se ve— se siguen aplicando tal como estén arriba, y la
    ayuda del panel lo dice. De paso, `Banco.ejercicio` pasa a leer `filtro.preferir` y
    `filtro.gradosBajo`, que antes se guardaban en el filtro y no llegaban al ejercicio.

56. **Las tonalidades, opción aparte de las funciones** (23/9/2026, Diego). La fila
    «Tonalidad» estaba atada a la modulación: aparecía solo si el fragmento modulaba, y su
    única opción (`aviso`) decía cuánto se le contaba al alumno. Ahora es una opción como la
    de las funciones tonales, de modo que se pueden combinar las dos como se quiera: ver las
    funciones y no las tonalidades, verlas todas, pedir unas y dar las otras.
    - **`ej.tonalidades`**, con los mismos valores que `ej.funciones` más uno:
      - **`dadas`** — la fila se muestra rellena: la tonalidad inicial y, en cada pivote, la
        nueva. Es lo que hacía `aviso: 'completo'`.
      - **`pedir`** — la rellena el alumno: marca desde qué nota rige la tonalidad nueva y
        cuál es. Es lo que hacía `aviso: 'existe'`, pero ahora **también en los fragmentos
        que no modulan**: decidir que el fragmento NO cambia de tono pasa a ser parte del
        ejercicio, y marcar algo donde no lo hay se corrige («este fragmento no cambia de
        tono»).
      - **`no`** — no hay fila. Si el fragmento modula, se cifra igualmente en sus
        tonalidades verdaderas, pero no se le dicen: es la **modulación sin anunciar** que
        estaba anotada como mejora pendiente. El pivote lleva entonces una sola casilla de
        grado y se admite leerlo en cualquiera de las dos tonalidades, porque el alumno no
        sabe que hay un cambio; la modulación se descubre al ver la solución.
      - **ausente** — como siempre: dada si el fragmento modula, nada si no modula. Los
        enlaces antiguos, que llevan `aviso`, siguen valiendo tal cual.
    - **Los circulitos de grado** (decisión 52) cuentan desde la tonalidad que el alumno
      tiene por buena —la dada, la que él ha marcado o, sin fila, la inicial—, no desde las
      verdaderas. Si contaran desde estas, la numeración se reiniciaría en el pivote y
      descubriría la modulación que se le está preguntando. Al ver la solución pasan a las
      verdaderas. `app.js` pasa esa lectura a la partitura en `estado.tonalidadesNota`; el
      configurador no la manda, porque al profesor se le enseña todo.
    - Está en el **paso 3** (module o no el fragmento; el campo ya no se esconde) y también
      en las **opciones de la ficha**, junto a las otras tres de la decisión 55.

57. **El enunciado, más corto** (23/9/2026, Diego). El enunciado de la página del alumno
    había ido creciendo hasta volverse ilegible: explicaba los tres botones de sonido, la
    tonalidad, la fila de funciones, la de tonalidades y lo que hace la realización, todo
    en un párrafo apretado. Ahora dice **solo lo que el alumno no puede adivinar mirando**,
    en dos líneas:
    - **La tarea**, en una frase: qué tipo de ejercicio es y qué hay que señalar en cada
      nota —la función tonal si se pide, el grado de la fundamental y el cifrado (la
      inversión)—. Si las tonalidades están por pedir, esa marca también es tarea suya y va
      en esta línea.
    - **Lo que hace la aplicación**, en letra algo más suave: que la realización a cuatro
      voces se escribe a medida que cifra y que las notas en rojo son errores de conducción
      de voces que se explican al pulsarlas. Aquí van también las ayudas que la aplicación
      le DA y que no son tarea: la fila «Función» rellena y la modulación anunciada.
    - **Lo que se quita**: los botones de sonido (están a la vista y se entienden
      pulsándolos) y la repetición de la tonalidad.
    - **La tonalidad pasa al recuadro de abajo**, junto a la lección. No podía perderse: es
      lo único que distingue Fa M de re m con la misma armadura, y hasta ahora solo estaba
      escrita en el enunciado. Se muestra siempre, incluso con la modulación sin anunciar
      (es la de partida, que no descubre nada).

58. **Una portada por tipo de ejercicio, para la etiqueta del enlace** (23/9/2026, Diego).
    Al pegar un enlace en una tarea de Classroom, la etiqueta salía siempre igual
    —«Armonizar el bajo · Regla de la octava»— aunque el ejercicio fuera de Análisis.
    - **Por qué.** Classroom pide la página al servidor y pone como etiqueta el `<title>`
      que encuentra. El ejercicio va en la parte del enlace posterior a la almohadilla
      (`#e=…`, `#f=…`), y **esa parte no viaja al servidor**: el servidor solo ve
      `…/index.html`, y devuelve siempre el mismo título. Tampoco sirve una cadena de
      consulta (`?tipo=…`): GitHub Pages devuelve el mismo archivo. La única salida es una
      **dirección distinta por tipo**.
    - **Cómo.** Cuatro portadas diminutas —`analisis.html`, `armonizacion-bajo.html`,
      `audicion.html`, `armonizacion-soprano.html`— que no duplican la aplicación: solo
      llevan el `<title>` (y las etiquetas `og:` para los demás sitios donde se pegue un
      enlace) y una línea que pasa a `index.html` conservando el ejercicio. Como
      `location.replace` no deja rastro en el historial, el botón «atrás» del alumno sigue
      funcionando igual.
    - **Las etiquetas**: *Práctica armónica · Análisis armónico*, *· Armonización de melodía
      de bajo*, *· Reconocimiento auditivo*, *· Armonización de melodía de soprano*. Viven
      en `Banco.MODOS`, junto al nombre y la página de cada tipo, y el configurador elige la
      portada al generar la dirección, tanto de un ejercicio suelto como de una ficha.
    - El título de la pestaña del alumno también lo dice, porque `app.js` pone
      `document.title` al cargar el ejercicio. `index.html` pasa a llamarse **Práctica
      armónica** a secas, y el configurador, *Práctica armónica · Configurador*.
    - Los enlaces repartidos antes de este cambio siguen valiendo: apuntan a `index.html`,
      que funciona igual; lo único que no cambia es su etiqueta.

59. **El pie del alumno, solo instrucciones de uso** (23/9/2026, Diego). El pie llevaba la
    versión, «Regla de la octava (Furno)», una nota sobre abrirlo desde el disco, el enlace
    al configurador del profesor y el crédito de las muestras de sonido; nada de eso le
    sirve a un alumno, y el **enlace al configurador** no debería estar a su alcance.
    Ahora queda la línea de teclas y poco más:
    - **Teclas**, retocada: «↑ ↓ entre las casillas de una misma nota», que ya no son solo
      el cifrado y el grado (también la función y la tonalidad).
    - **Créditos y versión** en una línea diminuta y tenue debajo: el crédito de FluidR3_GM
      se queda porque su licencia **CC BY obliga a atribuir**, y enlaza al archivo de
      licencia; la marca de versión va pegada a él, que sirve para comprobar de un vistazo
      qué versión está publicada.
    - El configurador conserva su pie tal cual: allí sí hace falta.

60. **Recogida de resultados: qué se mide y qué cuenta para la nota** (23/9/2026, Diego).
    La aplicación mide sola la práctica del alumno y, al terminar, le enseña su informe
    y le permite llevárselo. Lo decidido:
    - **La nota es el porcentaje de aciertos AL PRIMER INTENTO**, convertido a diez
      (67 % → 6,7). Es la medida limpia: dice lo que el alumno sabía *antes* de ver dónde
      fallaba. El porcentaje **tras corregir** se guarda aparte, no como nota, sino como
      prueba de que revisó y arregló sus errores.
    - **El detalle se registra solo del primer intento**, por la misma razón.
    - **Una práctica = una entrega.** No hay promedios automáticos: si un alumno repite,
      llega una entrega nueva, con su propia nota, junto a la anterior. Promediar, quedarse
      con la mejor o con la última es una decisión del profesor, que se toma con una fórmula
      en la hoja de calificaciones, no dentro de la aplicación. La recomendación es
      **quedarse con la mejor de las notas de primer intento**, porque cada ficha del banco
      saca fragmentos distintos al azar: repetir es practicar de verdad, no memorizar. Para
      un ejercicio fijo (`#e=`) sí conviene quedarse con el primero, porque el segundo
      intento ya sabe la respuesta.
    - **Los contenidos no se clasifican a mano.** La etiqueta de cada nota es el acorde
      modelo tal como se escribe —`V/V 6/5̸`, `I 6/4`—, más el grado de la escala del bajo
      (`♯4`) y el papel de esa nota (`pivote`, `inicio`, `final`). Los contenidos de las
      lecciones **son** los acordes, así que una tabla dinámica responde sola a «¿en qué
      falla?»: cuántas veces salió el V/V y cuántas se falló. Contar fallos sin contar
      apariciones no diría nada.
    - **El reloj mide tiempo de trabajo**: se para cuando la pestaña queda en segundo
      plano, para no contar el rato que el móvil estuvo en el bolsillo.
    - **Nada sale del navegador por su cuenta.** El módulo solo mide y arma el informe;
      enviarlo es un acto del alumno, al terminar. Mientras tanto queda una copia en el
      propio navegador (`localStorage`), para que cerrar la pestaña no pierda la práctica.
    - **La identidad no la maneja la aplicación.** En Classroom la pone Classroom; en el
      formulario la pone Google, con el correo del centro verificado. El campo de nombre
      del informe es solo un rótulo legible.

61. **El envío: un formulario relleno, abierto por el alumno** (23/9/2026). La aplicación
    es un sitio estático y no puede —ni debe— mandar nada a escondidas. Lo que hace es
    **preparar la dirección de un formulario de Google con todos los campos puestos** y
    abrirla en otra pestaña: el alumno ve sus datos, comprueba su nombre y pulsa Enviar.
    - **Quince preguntas de texto corto**, una por dato. De texto corto a propósito: las de
      opción múltiple no se dejan rellenar de antemano de forma fiable.
    - **La plantilla.** El script pide a Apps Script la dirección «rellenada de antemano»
      de una respuesta falsa con marcas `ZZCLAVEZZ`; eso revela el `entry.NNN` de cada
      pregunta. La plantilla vive en **`envio.json`**, junto a `banco.json`, y `envio.js`
      sustituye cada marca por su valor. **Si el archivo no está, no pasa nada**: el botón
      de enviar no aparece y quedan los de copiar y descargar.
    - **Un botón principal, no dos.** Con formulario configurado, «Enviar al profesor» es
      el principal y «Copiar el informe» pasa a secundario; sin él, al revés.
    - **El script es idempotente.** `CrearFormularioPractica.gs` se puede ejecutar las
      veces que haga falta: reutiliza el formulario de la carpeta, añade solo las
      preguntas que falten y conserva la hoja de respuestas. Una ejecución a medias no
      deja nada roto ni duplicado.

62. **La carpeta del proyecto, repartida en tres** (23/9/2026, Diego). Todo estaba
    junto en la raíz: lo que se publica, los papeles de trabajo, las partituras fuente
    y —desde hoy— lo que llega de los estudiantes. El criterio del reparto **no es el
    tipo de archivo, sino qué se hace con él**:
    - `1 WEB (subir a GitHub)` — lo que se publica. Que la carpeta contenga
      *exactamente* lo publicable convierte la subida en «abre, Cmd+A y arrastra»: ya no
      hay que acordarse de qué no subir, que era justo donde se colaban los errores.
    - `2 RESULTADOS (lo que recibo)` — el formulario y la hoja de respuestas, dentro del
      proyecto y no sueltos en la raíz de Drive. Lo que llega de los estudiantes, aparte.
    - `3 PROYECTO (documentación y fuentes)` — la especificación, la bitácora, las guías,
      las revisiones y `ejemplos/` con los `.mscz`. Lo que permanece y no se publica.

    Esto encaja con el criterio general de Diego para `Recursos de Claude`: ahí va lo
    hecho con Claude, separado de sus propios materiales, de lo que ofrece a los
    estudiantes y de las carpetas con las realizaciones de estos.

63. **Lo que llega a la hoja: denominadores y un nombre de ficha** (23/9/2026, al mirar
    la primera fila de verdad). Dos defectos que solo se ven con datos reales:
    - **La práctica se llamaba «Ficha».** Si no se le pone título en el configurador,
      todas las filas de la hoja se llaman igual y no se distingue una práctica de otra.
      Ahora, sin título, el nombre se construye con lo que la distingue: lección, tipo de
      ejercicio y cuántos —«A3-2 · Armonización de bajo · 3 ejercicios»—. El título a mano
      sigue mandando.
    - **Los contenidos iban sin denominador.** Se enviaban solo los ocho acordes más
      fallados. Un fallo sin su número de apariciones no se puede sumar entre alumnos:
      «el V/V se falló 12 veces» no dice nada si no se sabe si salió 15 veces o 200. Ahora
      va **todo** lo que salió, en `acorde=fallos/veces` separado por ` | `, que ocupa unos
      cientos de caracteres y se parte con una fórmula. Lo que ve el alumno no cambia: sus
      cuatro acordes peores.
    - **Lo que sigue sin llegar** es el detalle nota a nota (grado del bajo, papel de la
      nota): existe en el CSV que se descarga el alumno, pero no en el formulario. Haría
      falta otro campo; se decide cuando haya datos suficientes para saber si hace falta.

64. **Enviar exige terminar, y por eso se puede reanudar** (23/9/2026, Diego). El botón
    «Enviar al profesor» solo aparece con la práctica completa: así **todas las filas que
    le llegan al profesor miden lo mismo** y se pueden comparar sin filtrar. Dos
    consecuencias que van con ello, y sin las cuales la condición sería injusta:
    - **Se avisa desde el principio.** La línea de progreso dice «Ejercicio 3 de 8 ·
      podrás enviar el resultado al terminar los 8». Descubrirlo al final, cuando ya no
      queda tiempo de clase, sería una encerrona.
    - **Se reanuda.** Si se cierra la pestaña, al volver a abrir el mismo enlace se sigue
      donde se dejó: se guardan **qué fragmentos le tocaron** —no basta el filtro, porque
      los saca al azar— y por cuál iba. Se retoma al principio del ejercicio que quedó a
      medias y su detalle se descarta, para no contarlo dos veces. El reloj se consolida
      al guardar: mientras corre, el tiempo vivido está en una marca de hora de esa
      sesión, que en otra no vale nada.
    - **Se quitan los otros botones.** Con formulario disponible y práctica completa, solo
      se ve «Enviar al profesor»: toda la información llega por ahí. Copiar el informe y
      descargar el detalle quedan como red para cuando no hay formulario o la práctica
      está a medias; en uso normal no se ven.
    - Lo que ya era así y conviene no olvidar: el informe de una ficha **solo aparece al
      terminarla**, nunca a mitad, porque se arma en el resumen final.

65. **Contenidos del curso por nota** (23/9/2026, etapa 8b·4, fase A). Cada nota se
    etiqueta además con un **contenido del curso**, deducido solo de lo que se sabe con
    certeza del acorde modelo y del papel de la nota: `Modulación` (la nota es pivote),
    `Dominante secundaria` (el grado lleva `/`), `Cadencial 6/4`, `Cadencia` (última nota),
    `Séptima disminuida`, `Séptima de dominante`, `Inversión de tríada` y `Tríada en estado
    fundamental`. Viaja al formulario en un campo propio, `contenido=fallos/veces`.
    - **Las secuencias y las prolongaciones no están, a propósito.** Son patrones sobre
      varios acordes, no propiedades de uno: ninguna heurística las acierta. Cuando entren,
      habrá que **declararlas en el banco**, fragmento a fragmento, desde el configurador.
    - **La lista es corta a propósito.** Una rejilla de cuarenta contenidos ni se lee de un
      vistazo ni le llegan observaciones suficientes a ninguna casilla.
    - **La ortografía armónica no se mide aquí.** El alumno no escribe las cuatro voces
      —las escribe la aplicación—, así que los seis defectos que `Realizacion.auditar`
      detecta con los códigos de la pauta (XN1/XNc, XN2, XN3, XS4c, Y4a) son de la
      realización automática, no trabajo suyo. Solo en armonización de soprano son
      atribuibles a su elección de acorde. Medir la pauta de verdad exige un tipo de
      ejercicio que no existe: escribir las voces.
    - **El semáforo por alumno solo se colorea desde 5 observaciones** (`MontarCuadernoPractica.gs`,
      `MIN_N`). Por debajo, la casilla queda gris con el número a la vista: un rojo sobre
      tres observaciones no distingue una laguna de una tarde mala, y un semáforo que miente
      es peor que no tenerlo. La fila de clase, que suma a todos, sí tiene datos desde la
      primera semana, y es la que responde a «¿en qué gasto la clase del martes?».

66. **El configurador, en dos zonas** (23/9/2026, Diego). Diego propuso quitar los pasos
    1, 2 y 3 por obsoletos. **No lo estaban**, y comprobarlo antes de tocar nada evitó
    romper el banco:
    - El **paso 1** es la zona donde se sueltan los `.mscz`: `anadirAlBanco()` lee
      `estado.fragmentos`, que solo existe si se ha importado ahí. Y es donde aterriza un
      fragmento al pulsar «Cargar».
    - El **paso 2** decide bajo o soprano, y eso cambia el análisis entero al importar.
    - El **paso 3** guarda el repertorio **con cada fragmento** (`leccionRepertorio`), que
      es la paleta que ve el alumno. Quitarlo dejaría sin paleta a todo lo nuevo.

    **Sobre el nombre «paso 3».** Desde esta reforma los apartados son A, B y C, y lo que
    era el paso 3 es el bloque **«Repertorio de la lección»**, dentro de B. El nombre viejo
    sobrevive en este documento y en los comentarios del código como abreviatura cómoda;
    **en la pantalla no debe aparecer**. El 17/10/2026 se quitaron los tres últimos textos
    que aún lo decían (decisión 268).

    Lo que sí estaba mal era **el orden y un reparto a medias**: el configurador hace dos
    trabajos —mantener el banco (ocasional) y preparar una ficha (semanal)— y los
    presentaba como una escalera numerada que describía el ocasional. Y cuatro opciones del
    alumno (`pedir el grado`, `reintentos`, `grados del bajo`, `bajo en audición`) vivían
    en el paso 3 y se aplicaban a la ficha sin que se viera. Ahora:
    - **A · Preparar una ficha**, arriba: el filtro, **todas** las opciones del alumno, la
      cuenta y el enlace. `opciones()` lee de aquí, así que el juego de opciones es uno
      solo; los cuatro desplegables duplicados del paso 3 se han borrado.
    - **B · El banco**: la tabla, y plegados **«Añadir fragmentos de un archivo»**
      (importación, tipo de voz, repertorio, lección) y **«El fragmento en curso»**
      (el bajo, el análisis, la revisión, guardar en el banco y el enlace suelto). El
      segundo se abre solo al pulsar «Cargar» o al importar.
    - **C · Recogida de resultados**, igual que estaba.
    - El **filtro de la ficha entra en el borrador**: ya no se pierde al recargar.
    - **Las dos mitades de la zona A van sombreadas** —«Qué fragmentos entran» y «Cómo se
      le presenta al alumno»—, con un fondo tenue y un borde apenas visible: separan a la
      vista sin ocupar más sitio.
    - **«Cargar» aterriza en la partitura**, no en el título del plegable: se abre el
      plegable, se pinta la revisión y la vista se centra en `#vista-previa`. Lo que se va
      a hacer al pulsar «Cargar» es mirar el fragmento.
    - Los identificadores no han cambiado: la reorganización es de la plantilla, no de la
      lógica. Comprobado con una prueba que verifica los 70 identificadores, el orden de
      las zonas, que el banco se lee, que la ficha se genera, que «Cargar» abre el plegable
      y pinta la revisión, y que el borrador sobrevive a una recarga.

67. **Recorrido por los fragmentos del filtro** (23/9/2026, Diego). Repasar el banco
    fragmento a fragmento volviendo a la tabla entre uno y otro es inviable con 116
    fragmentos. En «El fragmento en curso», encima de la partitura, hay ahora una barra
    con **◀ Anterior · Fragmento 3 de 8 · A3-8 · Do M · Siguiente ▶**.
    - **Recorre lo mismo que la tabla y en el mismo orden**: los que cumplen el filtro,
      incluidos los que tienen avisos (que se marcan con ⚠ y su motivo). Si no, «siguiente»
      no llevaría a donde el ojo espera. Se guardan los propios objetos del banco, no
      copias, para saber por cuál se va.
    - **Avisa si hay cambios sin guardar.** Se compara lo que hay en pantalla con lo
      guardado —respuestas, tonalidad y modulaciones— y, si difiere, se pregunta antes de
      pasar. Sin eso, un «siguiente» distraído se llevaría por delante una corrección a
      medias sin decir nada.
    - **Alt + ← / Alt + →** hacen lo mismo. Con Alt para no estorbar al escribir, y nunca
      cuando el foco está en un campo de texto o en un desplegable. **El atajo va escrito
      bajo el rótulo del botón**, en pequeño, para que se aprenda solo; y con la tecla de
      cada sistema: **⌥** en el Mac, **Alt** en lo demás. Es la misma tecla para el
      navegador, pero no en el teclado, y poner «Alt» en un Mac sería decirle al usuario
      que busque una tecla que no tiene ese nombre.
    - La barra solo aparece cuando se está revisando un fragmento que está en la lista; si
      se cambia el filtro y deja de cumplirlo, desaparece.

68. **La séptima ha de venir preparada** (23/9/2026, Diego, a la vista de una realización
    incorrecta). Una nota tendencial se prepara, no se duplica y se resuelve. La resolución
    ya pesaba en la conducción automática y se avisaba de ella (decisión 23); **faltaba la
    preparación**, y por eso el motor escribía un IV6/5 en Do M metiendo el mi de golpe.
    - **Preparada** = la misma nota, en la misma voz, ya sonando en el acorde anterior. Se
      mira en las cuatro voces: si la trae el bajo, también vale.
    - **La séptima menor puede entrar sin preparar** en el lenguaje tonal del barroco
      tardío en adelante —el V7 lo hace constantemente—, no en el renacimiento ni en el
      primer barroco. Como el repertorio de la aplicación es el de Furno, se admite; pero,
      como recordó Diego, **lo natural es que también vaya preparada**, así que se le pone
      un coste apreciable (20) para que el motor la prepare siempre que pueda. Medido: con
      coste 6 se preparan 32 de las 81 del banco y con coste 60, 33. La diferencia es
      mínima porque **las otras 48 no se pueden preparar**: la nota sencillamente no está
      en el acorde anterior (el caso de I → V7, donde el fa no está en el I).
    - **La séptima mayor no admite esa excepción**: es la del IV en el modo mayor
      (fa–la–do–**mi**, cifrada 7, 6/5 o 4/3) y siempre va preparada. Coste 110, justo por
      debajo de las paralelas (120), y **aviso al alumno** de tipo `preparacion` con la
      explicación en lenguaje llano, como los demás avisos de conducción: se dibujan las
      notas en rojo y no restan aciertos (decisión 23).
    - **Duplicada no puede estar**: un acorde de séptima ocupa las cuatro voces con sus
      cuatro notas, y cuando se prescinde de la quinta (séptima en estado fundamental,
      novena) lo que se dobla es la fundamental. No hace falta regla nueva.
    - **Medido sobre el banco de verdad (131 fragmentos).** La primera medición se hizo
      sobre una copia vieja de `banco.json` (130 fragmentos, la mitad de tamaño) y concluyó
      que no había ninguna séptima mayor: era falso, y lo corrigió Diego. En el banco bueno
      hay **una séptima mayor como respuesta modelo** —`A3-7-09`, nota 2: `6/5` sobre la en
      Do M, que es IV6/5— y otra más entre las cifras admisibles (`7` sobre el 4.º grado en
      mayor, IV7 en estado fundamental). En la voz de soprano no hay ninguna. Con la regla,
      A3-7-09 se realiza **con el mi preparado desde el I anterior**, que era justamente el
      fallo que Diego encontró.
    - **Nada se ha estropeado**: el corpus sigue en 11 discrepancias de 273 notas y 0
      paralelas en las tres posiciones automáticas; el banco, en 0 incoherencias; la
      abertura soprano-tenor, dentro de la octava en los 3297 acordes; 0 solapes de los
      circulitos de grado en 1684.
    - **Lección aprendida sobre el método**: antes de medir nada contra el banco, **traer
      `banco.json` de la carpeta de Diego**. Él lo actualiza por su cuenta y la copia de
      trabajo se queda atrás sin avisar.

69. **El identificador del fragmento, a la vista** (25/9/2026, Diego). Cada fragmento del
    banco tiene ya un identificador único —`A3-7-09`— y son 131 distintos, sin repetidos ni
    huecos; lo que faltaba es que **se viera**: al revisar uno aparecía en el cartel, pero la
    tabla del banco no lo mostraba y no había manera de localizar el que se mencionaba en una
    conversación. Ahora es la **primera columna** de la tabla, en monoespaciado y sin partir
    (se busca con Cmd+F), y sale también en la barra de recorrido: «Fragmento 1 de 13 ·
    `A3-7-01` · Do M».

70. **Dos listas por lección, y no dicen lo mismo** (25/9/2026, hallazgo al revisar A3-7).
    Cada lección guarda **dos** listas distintas, y conviene no confundirlas:
    - `leccionRepertorio` — las **cifras**. Es la paleta de Análisis, Armonización de bajo y
      Audición. La de A3-7 es `53 6 64 65 43 42 7 7+ +6 65d +4`: incluye la séptima en
      estado fundamental y en sus inversiones, como debe.
    - `leccionAcordes` — los **acordes** (`romano|cifra`). Solo se usa en la **armonización
      de soprano**, donde el alumno elige acorde, no cifra.

    En A3-7 la segunda tiene `II|7 II|65 II|43 II|42` pero de IV solo `IV|53 IV|6`: **faltan
    `IV|7` y `IV|65`**, y los 13 fragmentos de A3-7 tienen melodía de soprano escrita. En
    A3-3 falta `IV|53` (esa lección no tiene ningún IV en la lista y 20 de sus 24 fragmentos
    tienen soprano). No afecta a los ejercicios de bajo —ahí la paleta son las cifras y está
    completa—, solo a la armonización de soprano de esas dos lecciones.

71. **Ninguna voz canta una segunda aumentada** (25/9/2026, Diego, a la vista de `A3-4-07`).
    En si menor, la realización llevaba la soprano de **sol4 a la♯4**: el 6.º grado sin
    alterar seguido de la sensible, que es exactamente la segunda aumentada que la escala
    menor melódica existe para evitar. Es el tropiezo clásico del modo menor y no lo cubría
    ninguna de las reglas anteriores, que miraban intervalos **entre** voces (paralelas,
    directas) o la resolución de las notas tendenciales, pero no el intervalo **melódico** que
    canta una sola voz.
    - **Qué se prohíbe**: dos notas seguidas en la misma voz a distancia de segunda *por
      nombre* (una sola letra de diferencia) y **tres semitonos**, subiendo o bajando —sol →
      la♯ y la♯ → sol por igual—. La comparación con 3 es exacta, para que la novena aumentada
      (13 semitonos), que es un salto y no un paso, no cuente.
    - **Solo en las tres voces superiores.** El bajo lo da el fragmento y no lo escribe ni el
      motor ni el alumno. Comprobado además que **no hay ni una sola segunda aumentada en las
      233 partes escritas del banco** (bajos y melodías de soprano), así que la regla nunca va
      a señalar una línea de Furno: gobierna solo lo que escribe la aplicación o el alumno.
    - **Coste 100** en la conducción automática: por encima de las directas (30) y de la
      séptima menor sin preparar (20), por debajo de las paralelas (120) y de la séptima mayor
      sin preparar (110). Se aplica **también dentro del mismo acorde**: un cambio de
      disposición no salva el intervalo, porque la voz lo canta igual.
    - **Aviso al alumno** de tipo `segunda-aumentada`, con las dos notas en rojo y la
      explicación al pulsar, como los demás avisos de conducción: no resta aciertos
      (decisión 23). El texto nombra la salida doble que dio Diego: *o el 6.º grado sube
      alterado —la escala menor melódica— o esa voz va a otra nota del acorde*.
    - **Medido sobre el banco (131 fragmentos).** Antes de la regla había **una** segunda
      aumentada en todo el banco, la de `A3-4-07`, en los tres modos que usan el bajo
      (Análisis, Armonización de bajo y Audición). Con la regla, **cero**, y **solo cambia la
      realización de ese fragmento**: los otros 115 salen nota por nota igual que antes.
      `A3-4-07` pasa ahora el sol a la contralto, donde baja a fa♯ —el 6.º grado resolviendo
      hacia abajo, que es lo natural—, y sube la soprano a do♯5.
    - **El 6.º grado alterado queda descartado** (Diego, 25/9/2026, al ver la realización
      corregida: «creo que sí, que bajar el sol al fa♯ es mejor»). La otra salida era escribir
      **sol♯** —la menor melódica—, pero eso no es una regla de enlace sino un cambio en las
      **notas del acorde**: el II de si menor pasaría de do♯–mi–sol a do♯–mi–sol♯, habría que
      cifrarlo (`5♯`), decidir en qué contextos procede y si el alumno debe escribir esa
      alteración. **No se hace.** La regla que faltaba era la prohibición del intervalo, y con
      ella el motor elige solo la salida buena: el 6.º grado se queda donde suena mejor y
      resuelve hacia abajo. Si algún día entra el 6.º alterado, será por otra razón —la regla
      de la octava ascendente en menor—, no por esta.
    - **Nada se ha estropeado**: corpus en 11 discrepancias de 273 notas y 0 paralelas en las
      tres posiciones automáticas; banco en 0 incoherencias; abertura soprano-tenor dentro de
      la octava en los 3297 acordes; 0 solapes de los circulitos en 1684; los avisos de
      realización del banco siguen en `{directa: 4, septima: 2}`.

72. **La regla de la octava son las siete reglas, no solo la séptima** (26/9/2026, Diego).
    Decisión de vocabulario, no de motor. «Regla de la octava» es **qué acorde va sobre cada
    nota de la escala, sabiendo que no es unívoco y que lo desempata el contexto**: eso
    abarca R1 a R7, no solo la tabla por grados conjuntos. La versión de IJzerman se queda en
    los grados conjuntos; **lo que añade Furno son las armonizaciones típicas cuando el bajo
    salta** (do–la–fa–sol), y eso ya estaba implementado —es R5— pero con otro nombre.
    - **Medido**: de las 565 notas de bajo del banco, **537 (95 %) llevan la cifra de R7**, y
      la proporción es la misma salte el bajo (96 %) o toque un grado conjunto (94 %). De las
      28 que se salen de R7, **26 las explica otra regla** (R5 dieciocho, R3 tres, el pivote
      tres, R1 una, R4 una) y las 2 restantes son los dos huecos conocidos de `leccionAcordes`
      en A3-7. No hay nada suelto.
    - **Cuándo un arpegio está dentro de la RO**: cuando la RO da **el mismo acorde en los dos
      grados**. En mayor: 1↔3 (I, I6), 4↔6 (IV, IV6), 5↔7 (V, V6, V7) y 7↔2 (V6, V4/3).
      **No** 2↔4 (II/II6, que la RO no produce), ni 3↔5, ni 6↔1. La cadencia final 5→1 está
      **dentro** (grado 5: 122 de 122 del banco; grado 1: 226 de 229).
    - **El documento `REGLA-DE-LA-OCTAVA-ENTERA.md`** recoge la tabla completa, generada
      recorriendo los 1272 contextos del motor y agrupándolos en 52 respuestas distintas, más
      las fórmulas idiomáticas por la soprano y la tabla de cadencias. No está copiado de
      ningún libro: se regenera del motor, así que los apuntes y el programa no se separan.

73. **`A3-2-02` eran dos fragmentos pegados** (26/9/2026, Diego). Lo destapó la tabla
    anterior: era el único fragmento del banco con una nota de bajo **sin cifra posible**, y
    la nota era un **sol♮** —el 7.º grado sin elevar de la menor, que no está en la tabla de
    la RO—. No era una tonicalización: eran **dos fragmentos en dos tonalidades distintas
    pegados por error** en la partitura de origen (`04.mscz`).
    - El corte cae limpio en el límite de compás. **`A3-2-02`** se queda con los compases 1–4
      en **la menor** (`la sol♯ la do mi la`, 6 notas, acaba en la tónica) y sus seis cifras
      son idénticas a las seis primeras de antes. El nuevo **`A3-2-13`** toma los compases 5–7
      en **Do mayor** (`mi do si sol do`, 5 notas) y se reanalizó en su tonalidad, con el
      repertorio y los acordes de A3-2.
    - El banco pasa de **131 a 132 fragmentos** y los avisos de **3 a 2**. Ningún otro
      fragmento cambia. Comprobaciones: 0 incoherencias · 3330 acordes dentro de la octava ·
      0 solapes de circulitos · los 3 huecos de repertorio conocidos.

74. **Ir a un fragmento por su identificador** (26/9/2026, Diego: «¿no puedes darme un enlace
    para que pulsando me aparezcan y los pueda modificar?»). Los identificadores ya eran
    únicos y visibles (decisión 69), pero seguían siendo solo un nombre: para llegar al
    fragmento había que buscarlo con Cmd+F. Ahora el id es **una dirección**.
    - **`configurar.html#id=A3-4-04`** abre la página con ese fragmento **ya cargado** en «El
      fragmento en curso». Se puede pegar en un mensaje, en un correo o en una lista de cosas
      por arreglar. Funciona también al cambiar el hash con la página abierta, así que una
      lista de enlaces se recorre uno detrás de otro sin recargar; el hash se limpia después
      para que recargar no vuelva a saltar.
    - **Casilla «Ir a un fragmento por su id»** sobre la tabla del banco, con Enter o botón.
      No distingue mayúsculas de minúsculas.
    - El fragmento se abre **aunque no cumpla el filtro** de la ficha —es lo que uno quiere
      cuando le mandan un enlace—, y entonces se avisa, porque las flechas de recorrido sí
      van por el filtro.

75. **`A3-5-11`, las dos cadencias arregladas** (26/9/2026, Diego, revisando con los enlaces
    por id). El fragmento tiene dos mitades separadas por un silencio, y las dos acababan mal.
    - **Primera mitad**: acababa sobre **si3 con 5/3 = II** (la tríada disminuida del 2.º
      grado en estado fundamental), que no es final de nada. Ahora acaba en **mi3 blanca con
      5/3 = V**, que la aplicación dibuja con el ♯ de la sensible (decisión 24): una
      **semicadencia** en regla.
    - **La penúltima de esa mitad, a II6** (Diego, mismo día): el reanálisis había dejado el
      si3 con `5/3` = **II en estado fundamental**, y esa no es la forma usual del II en el
      modo menor. La regla de Diego: *en menor lo corriente es **II6**, o **II6 → II5/3** como
      arpegio; el II5/3 suelto, no*. Como el II6 lleva el **4.º grado en el bajo**, el cambio
      es de nota, no de cifra: el si3 pasa a **re3**, que llega por **salto descendente**
      desde el la3 y enlaza por **2.ª ascendente** con el mi3. La mitad cierra ahora con
      **II6 → V**.
    - El motor proponía ahí **IV** (`5/3` sobre el 4.º grado que sube al 5.º), no II6: la RO
      da `6/5` y `5/3` en ese contexto, y el `6/5` se cae porque A3-5 todavía no tiene
      `II|65`. El modelo se fija a mano a `6` con `5/3` detrás como admisible —las dos son
      subdominantes correctas ahí y las dos están en `leccionAcordes` de A3-5—. **Queda
      abierto** si esa preferencia es general: hay **5 notas más** en el banco en la misma
      situación (menor, 4.º grado que sube al 5.º, modelo IV, con `II|6` en la lección):
      `A3-4-10` n4, `A3-5-02` n3, `A3-5-10` n4, `A3-5-14` n4 y `A3-6-13` n3. Si lo es, es un
      cambio de R7, no seis retoques.
    - **Otros tres II 5/3 en modo menor** quedan pendientes del mismo criterio: `A3-4-07` n5,
      `A3-5-08` n5 y `A3-5-14` n12. Los doce II 5/3 del banco están todos sobre el **2.º
      grado** y salen de R5 («2.º que salta al 5.º»); los cuatro en menor son los que la regla
      de Diego señala. Arreglarlos es cambiar la nota del bajo, como aquí, así que lo decide él.
    - La realización del nuevo **II6 → V** no escribe la segunda aumentada fa → sol♯: la
      decisión 71 la impide sola, y es su primer caso real en el banco.
    - **Segunda mitad**: acababa **sol♯ → la**, es decir V6/5̸ → I, que no es auténtica
      perfecta (la dominante iba invertida). Ahora es **mi3 con 7/+ → la3**: **V7 → I**,
      auténtica perfecta. El `7/+` se guarda como modelo con el `5/3` detrás como admisible;
      en Análisis el filtro de la decisión 54 deja solo el que suena.
    - **El final, rehecho para que quepa el 6/4 cadencial** (Diego, mismo día): la lección es
      A3-5, «el 6/4 cadencial», pero **el bajo no repetía la dominante**, y sin nota repetida
      sobre el 5.º grado el 6/4 no cabe — el enunciado pedía algo imposible en ese fragmento.
      Los tres últimos compases (si redonda · la blanca + mi blanca · la blanca) pasan a
      **dos**: `la · re · mi · mi` en **negras** y `la` redonda. Así la dominante se repite y
      la cadencia queda **I · II6 · I6/4 · V7 · I**.
    - Ojo a la etiqueta: el 6/4 cadencial se cifra sobre el 5.º grado pero su **grado es I**
      (I6/4, la tónica en segunda inversión) y su **función es D** —adorno de la dominante—,
      que es como lo trata la aplicación desde el principio. En la partitura sale `6/4 I`.
    - **Y una síncopa armónica que quedaba escondida** (Diego, mismo día). Con ese final, el
      do4 (I6) caía en la segunda mitad del compás y el tiempo fuerte siguiente volvía a ser
      **I** (la3): la armonía no cambiaba donde debía. La blanca do se parte en **dos negras,
      do4 y si3**, con **I6** y **V4/3** (`+6`): ahora la dominante pega con la tónica del
      tiempo fuerte.
    - **El motor no lo detectaba, y por qué.** `Reglas.sincopaBajo` exime el caso cuando el
      bajo **cambia de nota** —«es la marcha de la RO»—, y aquí el bajo iba do4 → la3. Es
      decir, su definición de síncopa es más estrecha que la de Diego: él la ve en cuanto la
      armonía no cambia sobre el tiempo fuerte, mueva el bajo o no. **Medido sobre el banco**:
      con la misma nota en el bajo hay **0** (la bitácora decía la verdad); con el bajo
      moviéndose había **2**, y las dos son `I6 → I`: la de `A3-5-11`, ya arreglada, y
      **`A3-3-21` notas 6→7** (do3 I6 → la2 I), que sigue ahí. Queda por decidir si la regla
      se ensancha —quitarle la exención del bajo que se mueve— o si ese caso se acepta.
    - El bajo queda: do4 si3 · la3 sol♯3 · la3 **re3** · **mi3** ‖ si3 **do4 si3** · **la3 re3
      mi3 mi3** · **la3**: 7 compases y 15 notas, con el nivel en 4 y el `64` ya entre sus cifras.
      **El bajo tiene ahora 7 compases y la soprano sigue con 8**; son dos ejercicios
      independientes y el de soprano ya tenía su `I|64`, así que no hace falta tocarlo. Los avisos de
      conducción del banco siguen en 6 —los mismos cuatro directos de A3-2-08 y A3-2-09 y las
      dos séptimas de A3-5-11 y A3-5-12—: el de A3-5-11 está en la nota 9, que no se ha
      tocado. Banco: 132 fragmentos, 0 incoherencias, 2 avisos, 3330 acordes dentro de la
      octava, 0 solapes de circulitos.
    - Diego dio por **correctos** los otros cuatro fragmentos señalados: `A3-1-29`,
      `A3-2-11`, `A3-3-04` y `A3-4-04`. Que el bajo y la soprano tengan distinto número de
      notas es deliberado: son **dos ejercicios distintos** sobre el mismo fragmento, no dos
      voces que deban cuadrar.

76. **Sobre el 4.º grado que sube al 5.º: II6 antes que IV** (26/9/2026, Diego). La regla
    completa, en sus palabras: *«tanto en el mayor como en el menor, el II6 es mejor que el
    IV, porque IV → V es fácil que genere quintas paralelas. Se usa IV en vez de II6 cuando
    la melodía incluye la tónica; si no, suele ser más frecuente el II6»*.
    - **Un solo cambio en el motor**: en R7, el 4.º grado que asciende al 5.º pasa de
      `['65','53']` a **`['65','6','53']`**. Primero el 6/5 (II6/5, la respuesta clásica de la
      RO, que además contiene la tónica); si la lección todavía no lo tiene, **II6**; y el IV
      el último.
    - **La excepción no ha hecho falta programarla.** El desempate por **voz compañera** ya
      existente —que pone delante la cifra cuyo acorde contiene la nota que suena a la vez en
      la otra voz— la produce solo: el II6 (re-fa-la en Do M) **no contiene la tónica** y el IV
      (fa-la-do) **sí**, de modo que cuando la melodía trae la tónica el IV sale elegido sin
      que nadie lo mande. Comprobado sobre el banco: de las 18 notas del 4.º grado que suben
      al 5.º, **se quedan en IV exactamente tres**, y en las dos que tienen melodía alineada
      esa melodía es **la tónica** (`A3-6-01` n3, sol en Sol M; `A3-6-13` n3, re en re menor);
      la tercera (`A3-8-01` n4) es el acorde pivote y no tiene melodía ahí. Las otras 15 pasan
      a II6, con la melodía en los grados 2, 4 o 6, nunca en la tónica.
    - **R5 ya decía lo mismo**: para el 4.º grado entre el 6.º y el 5.º proponía `6` (II6)
      antes que `—`. La incoherencia estaba en R7; ahora las dos reglas dicen lo mismo.
    - **Efecto en el banco**: **6 notas** cambian de modelo, de IV a II6 —`A3-4-09` n4,
      `A3-4-10` n4, `A3-5-01` n3, `A3-5-02` n3, `A3-5-10` n4 y `A3-5-14` n4—, dos de ellas en
      **modo mayor**, que es lo que confirma el alcance de la regla. Se reordenan las
      admisibles guardadas (el IV se queda detrás, sigue siendo correcto), no se reescribe el
      banco entero.
    - **El corpus**, al día: las 10 notas del 4.º grado ascendente de `ejercicios.js` pasan de
      `['65','53']` a `['65','6','53']`. **Ningún modelo cambia** —sigue siendo el 6/5—: solo
      se añade el II6 como respuesta admisible, que es lo que el motor ahora acepta. Con eso
      el corpus vuelve a sus **11 discrepancias de 273 notas** (habían subido a 21, y las 10
      nuevas eran todas esta misma, con el modelo intacto).
    - Sin daños: 0 paralelas en las tres posiciones automáticas · banco con 0 incoherencias,
      2 avisos y 3330 acordes dentro de la octava · 0 solapes de circulitos · los 6 avisos de
      conducción de siempre.

77. **El configurador no se enteraba de que el banco publicado había cambiado**
    (26/9/2026, Diego: «he subido la carpeta a GitHub pero no aparece actualizado A3-5-11»).
    **No era un fallo de la publicación**: comprobado sobre el servidor, `banco.json` tenía
    los 132 fragmentos, el `A3-5-11` nuevo y la fecha del día. El fallo estaba en el
    configurador.
    - **La causa**: `bancoPublicado()` llevaba la guarda `if (!lista.length || banco.length)
      return;`. Es decir, **si este navegador ya tenía un banco en `localStorage`, el
      publicado ni se miraba**. Se subía una versión nueva y el configurador seguía enseñando
      la vieja **sin decir nada**. Es el mismo error que me costó una medición falsa en la
      decisión 68, ahora del lado del navegador.
    - **El arreglo**: se compara siempre. Si el navegador no tiene banco, se carga el
      publicado (como antes). Si lo tiene y **la firma coincide** —los ids, el número de
      notas, las respuestas y la tonalidad de cada fragmento—, no se dice nada. Si no
      coincide, sale un **cartel ámbar** en el apartado del banco, con las dos cifras y la
      fecha del publicado, y dos botones: *Cargar el banco publicado* y *Quedarme con el de
      este navegador*. Como el cartel queda por debajo del pliegue, sale además el aviso
      flotante, que se ve sin bajar.
    - **No se sustituye solo, y es deliberado**: lo que hay en el navegador puede llevar
      correcciones todavía sin descargar ni subir, y machacarlas sería perderlas. La
      aplicación avisa; la decisión es del profesor.

78. **Aviso de cambios sin subir** (26/9/2026, Diego: «¿puedes programar un avisador que me
    recuerde si el navegador tiene fragmentos modificados que no están en mi banco todavía?»).
    Es el reverso de la decisión 77 y se resuelve con el mismo cartel, que ahora mira en las
    **dos direcciones** —eran dos avisos distintos para una sola diferencia, y se solapaban—.
    - Al arrancar se guarda la **firma de cada fragmento publicado** (sus notas, sus cifras,
      su tonalidad y las dos listas de la lección). Después de cada cambio en el banco se
      compara con lo que hay en este navegador y el cartel dice, fragmento a fragmento y con
      sus identificadores: **cuáles has cambiado aquí**, **cuáles son nuevos aquí** y
      **cuáles hay en el publicado que aquí no están**.
    - Tres botones, porque la aplicación **no puede saber cuál de los dos bancos es el
      bueno** —puede que hayas corregido aquí sin subir, o que hayas subido desde otro
      sitio—: *Descargar banco.json*, *Cargar el banco publicado* y *Ahora no* (que lo
      esconde hasta la siguiente recarga: es un recordatorio, no una notificación que se
      descarta para siempre).
    - **Descargar no es publicar**: el botón de descarga avisa ahora de que falta subirlo a
      GitHub, y el cartel **no se apaga al descargar**; se apaga solo cuando, al recargar, el
      publicado ya coincide. Es la única prueba de que los alumnos ven lo mismo.
    - Y un último recordatorio al **cerrar la pestaña** con cambios sin subir.
    - Solo funciona con la aplicación publicada: desde el disco no hay con qué comparar.

79. **El cartel de desfase empujaba a destruir el banco** (26/9/2026, Diego: «descargo del
    explorador, subo a GitHub y actualizo y sigue apareciendo el avisador… el problema es que
    el configurador no está actualizado, porque el fragmento sí que está actualizado»).
    Estaba en lo cierto, y el cartel de la decisión 78 tenía dos fallos que se sumaban.
    - **Decía lo que no sabía.** A cualquier fragmento con contenido distinto lo etiquetaba
      *«Aquí has cambiado…»*. En su caso era al revés: su navegador guardaba una copia de
      **130 fragmentos** y el publicado tenía **132** —le faltaban `A3-2-11` y `A3-2-13`—, así que
      lo distinto no era obra suya, era que su copia era la vieja. Ahora se dice lo que se ve
      y nada más: *«Dicen cosas distintas aquí y en el publicado»*.
    - **Y ofrecía primero el botón peligroso.** *Descargar banco.json* salía como acción
      principal. Si la hubiera seguido —descargar esos 130 y subirlos—, **habría borrado dos
      fragmentos para los alumnos** sin que nada lo avisara. Comprobado que no llegó a pasar:
      el publicado seguía con los 132 correctos.
    - **La dirección, ahora deducida**: si al publicado le sobran fragmentos respecto de esta
      copia, es que **esta va por detrás** (uno no borra fragmentos por accidente, pero sí
      abre el configurador en un navegador que lleva semanas sin mirar) → cartel **rojo**,
      título «La copia de este navegador se ha quedado atrás» y *Cargar el banco publicado*
      como acción principal. Si los de más están aquí, **va por delante** → «Tienes cambios
      sin subir» y *Descargar* como principal. Si solo cambia el contenido y el número
      cuadra, **no se puede saber**: se dice así y no se destaca ningún botón.
    - **Red de seguridad al descargar**: si el publicado tiene fragmentos que aquí no están,
      el botón pregunta antes, nombrándolos y diciendo que desaparecerán para los alumnos.
    - **Y el aviso al cerrar la pestaña solo salta cuando hay algo que perder aquí**: si esta
      copia es la atrasada, no hay nada que salvar y preguntar en cada salida sería una lata.

80. **Qué es síncopa armónica, en cuatro reglas** (26/9/2026, Diego). Sobre un tiempo que
    pide cambio de armonía, la armonía ha de cambiar de verdad. Hasta ahora el motor solo lo
    miraba cuando **el bajo repetía la nota** —el resto lo eximía como «arpegio de la marcha
    de la RO»—, y por ahí se colaban casos evidentes. Las reglas, en sus palabras:
    - **El mismo acorde siempre sincopa, aunque cambie la nota del bajo.** Un I6 en parte
      débil seguido de I en el tiempo fuerte lo es, vaya el bajo do → la.
    - **Dos acordes de DOMINANTE siempre, aunque sean distintos y el bajo se mueva.** VII6 al
      final de un compás y V6/5̸ al principio del siguiente: la dominante no se renueva por
      cambiar de inversión.
    - **Dos SUBDOMINANTES distintas, no.** En Do M, IV al final de un compás y VI al principio
      del siguiente es un cambio legítimo.
    - **Dos TÓNICAS distintas, tampoco** —y no hace falta escribirlo: el VI detrás de una
      tónica ya cuenta como subdominante y cae en la regla anterior.

    **Una excepción que hubo que añadir, medida.** Con la regla tal cual, saltaban 7 casos, y
    **4 eran `V → V7` sobre el mismo bajo en A3-1** (`A3-1-08`, `A3-1-09`, `A3-1-30`,
    `A3-1-32`): la fórmula **I–V–V7–I** de la primera lección del método. Eso no es una
    dominante nueva, es la misma completándose, igual que el 6/4 cadencial. Así que el mismo
    acorde sobre el mismo bajo que **gana o suelta su séptima** queda exento. Diego puede
    vetarlo: es el único punto donde me he apartado de lo que dijo.

    **Lo que queda: 3 casos en el banco**, y son exactamente sus tres supuestos.
    | | | |
    |---|---|---|
    | `A3-3-21` notas 6→7 | do3 I6 → la2 I | el mismo acorde |
    | `A3-5-12` notas 6→7 | fa3 V4/2 → sol3 V | dos dominantes |
    | `A3-8-05` notas 3→4 | do♯3 V6/5̸ → re3 V | dos dominantes |

    **El motor los detecta pero no los repara**, y se ha comprobado por qué: en los tres,
    **todas** las cifras admisibles de las dos notas sincopan —el repertorio de la lección no
    ofrece ninguna salida—, así que la pasada de «el modelo no sincopa nunca» no tiene por
    dónde. Hace falta **cambiar una nota del bajo**, como en `A3-5-11`. Es cosa de Diego.
    Detalle a tener presente: `A3-5-12` arrastra **en esa misma nota** el aviso de conducción
    de la séptima que no baja (el fa del bajo sube a sol). Son el mismo problema visto dos
    veces, y se arreglan juntos.

81. **La anacrusa desplazaba toda la métrica** (26/9/2026, Diego: «en A3-3-21 no veo ninguna
    síncopa armónica. No la hay»). Tenía razón, y el fallo era mío: `Teoria.fuerzasMetricas`
    contaba la posición de cada nota sobre un **reloj corrido** desde el principio del
    fragmento, dando por hecho que todos los compases venían llenos. En `A3-3-21` el primer
    compás es una **anacrusa de una negra en 3/4**, de modo que todo lo que venía detrás
    quedaba desplazado un tiempo: el motor tomaba por primer tiempo notas que eran el
    tercero, y de ahí salía la síncopa fantasma.
    - Ahora la posición se cuenta **dentro de cada compás**. Un compás corto al **final** no
      desplaza nada —no hay nada detrás—; el de una **anacrusa** sí, así que sus notas se
      alinean por la **derecha**: una anacrusa de negra en 3/4 cae en el tercer tiempo, que es
      débil, como debe ser.
    - **Medido**: en todo el banco hay **una sola anacrusa**, la de `A3-3-21` —y es justo el
      fragmento del falso positivo—, más 5 compases finales cortos, que no desplazan. Con el
      arreglo, las síncopas del banco pasan de 3 a **2**, y las dos que quedan son las buenas:
      `A3-5-12` y `A3-8-05`. Nada más se mueve.

82. **Al revisar un fragmento del banco, su repertorio** (26/9/2026, a raíz de que Diego no
    encontrara el 6/4 cadencial entre los acordes de dominante). El hallazgo de fondo: al
    cargar un fragmento del banco, el configurador **no aplicaba el repertorio de su
    lección** —dejaba marcado el de por defecto, el de tercero—. Dos consecuencias:
    - En `A3-5-12`, de la lección **del 6/4 cadencial**, la casilla `I|64` quedaba sin marcar
      y el 6/4 no aparecía entre las opciones de dominante, exactamente como decía Diego. A
      cambio salían marcadas cifras que esa lección no tiene (`6/5`, `4/3`, `4/2`, `7`).
    - Y peor: **si se volvía a analizar, se analizaba con la paleta equivocada**.
    Ahora `cargarDelBanco` marca las casillas desde `leccionRepertorio` y `leccionAcordes`
    del propio fragmento.

    **Cambiar la función vuelve a marcar los acordes.** Pedido por Diego: «estaba asignada
    Dominante, lo he cambiado a Subdominante; sería bueno que se marcaran las casillas que
    podrían funcionar sabiendo que la función es subdominante, en vez de ir cambiando yo a
    mano». En la melodía ya se reanalizaba; en el **bajo** solo se repintaba la vista previa.
    Ahora se marcan solas las cifras del repertorio de la lección que sobre ese bajo dan un
    acorde de la función elegida (`Reglas.candidatosFuncion`, que se exporta para esto), con
    un aviso que las nombra; si no hay ninguna, **no se toca nada** y se dice —más vale
    dejarlo como estaba que vaciar la nota—. Comprobado en `A3-5-12`: sobre fa, poner **S**
    marca IV, II6 y II4/3; sobre sol, poner **D** marca V, V7 y **el 6/4 cadencial**.

    **Y el enlace `#id=` funcionaba solo con el banco ya cargado**: en un navegador sin banco,
    el hash se resolvía antes de que llegara el `banco.json` y no abría nada. Ahora se
    reintenta en cuanto el banco publicado termina de cargarse.

83. **Un renglón por tonalidad, no uno por cada cambio** (26/9/2026, Diego, sobre
    `A3-8-05`). Cada acorde pivote abría un renglón nuevo para los grados, de modo que un
    fragmento que sale de Sol M, toma prestado un acorde de Re M y **vuelve a Sol M** gastaba
    **tres** renglones, y el tercero repetía el primero. Ahora cada tonalidad tiene el suyo y,
    al volver a una ya usada, se vuelve a **su** renglón: lo normal pasa a **dos** —el de
    partida y el de la modulación—, que es como se escribe a mano, donde el sitio entre
    sistemas es el que es. Un tercero solo si de verdad aparece un tercer tono.
    - En el pivote, cada grado va al renglón de **su** tonalidad, y al volver la nueva puede
      quedar **por encima** de la anterior: la casilla que queda arriba es la que se estira
      hasta la de abajo, sea cuál sea, y las dos barras verticales van del renglón más alto
      al más bajo. El nombre de la tonalidad se escribe **una vez por renglón**.
    - Comprobado en `A3-8-05` (Sol M → Re M → Sol M): de tres renglones a **dos**. Y en
      `A3-8-01` (Do M → Sol M), que no vuelve, sigue en dos, igual que antes.

84. **Dos dominantes solo sincopan si son del mismo tono** (26/9/2026, Diego, sobre
    `A3-8-05`). La regla de la decisión 80 decía «dos acordes de dominante, siempre», y era
    demasiado ancha. Su razón: **VII6, V y V7 se oyen todos como subconjuntos del acorde
    total, el V7**, de modo que pasar de uno a otro no renueva la armonía. Pero eso vale
    dentro de **un** tono: si cada dominante es de un tono distinto —una secundaria y después
    la de la tonalidad— son dos armonías de verdad diferentes y sí renuevan.
    - En `A3-8-05`, do♯3 es **V6/5̸ de Re M** (dominante secundaria) y re3 es **V de Sol M**:
      tonos distintos, no hay síncopa. Diego lo vio y tenía razón.
    - Con la corrección, las síncopas del banco pasan de 1 a **0**. Nada más se mueve.

85. **Semáforo del banco, siempre visible, con botón para igualar** (25/9/2026, Diego:
    «asigna un indicador de colores y un botón para igualarlos»). El aviso de desfase
    (decisiones 77-79) solo aparece cuando hay desfase, y callar era ambiguo: podía
    significar «todo en orden» o «no se ha mirado». Ahora hay una franja fija encima del
    banco que **siempre dice algo**, en color y en palabras (el color nunca va solo):
    - **verde** — este navegador y lo publicado son idénticos;
    - **ámbar** — o hay fragmentos aquí sin subir, o dicen cosas distintas los dos;
    - **rojo** — esta copia va por detrás: subirla borraría fragmentos publicados;
    - **gris** — no hay con qué comparar (abierto desde el disco, o sin banco publicado).
    - El botón **Igualar** no hace siempre lo mismo: en rojo trae el banco publicado, en
      ámbar-adelantado descarga `banco.json` para subirlo, y en el caso ambiguo no aparece
      —ahí no se puede saber cuál es el bueno y decidirlo por Diego sería el error de la
      decisión 79 otra vez—.
    - **`Volver a comprobar`** vuelve a leer `banco.json` sin recargar la página, con
      `?t=` para saltarse la caché. Esto es lo que faltaba: la foto de lo publicado se
      tomaba una sola vez al arrancar, así que Diego subía a GitHub y el aviso seguía ahí
      (y recargar tampoco bastaba hasta pasado un rato, por la caché de GitHub Pages).

86. **La función del acorde siguiente se mira con su cifra, no solo con su grado**
    (25/9/2026, al revisar la función tonal por contexto). `funcionDe` decide si el VI
    hace de subdominante mirando si lo que viene detrás es una dominante, y para eso
    miraba **solo el grado romano**. El **6/4 cadencial se escribe I6/4**: por el grado es
    una tónica, aunque el propio motor ya lo trate como dominante en todo lo demás. Un VI
    que va a parar a él se etiquetaba T cuando ya está haciendo de S.
    - `funcionDe(romano, romanoSiguiente, cifra, cifraSiguiente)`: el cuarto argumento es
      nuevo, y la comprobación pasa de `funcionesDe(romanoSiguiente)` a
      `funcionesDeAcorde(romanoSiguiente, cifraSiguiente)`. Actualizados los tres que la
      llaman (`Ejercicios.funcionModelo` y dos sitios de `reglas.js`).
    - En el banco cambian dos casos, los dos `I → VI → I6/4`: `A3-6-14` y `A3-7-07`, en
      melodía de soprano. Los VI con función de subdominante pasan de 1 a **3** de 16.
    - Sin tocar: 11 discrepancias de 273 en el corpus, 0 paralelas en las tres posiciones
      automáticas, 0 incoherencias, 0 avisos y 0 síncopas en el banco.
    - **Queda una decisión de Diego**, no del motor: los **13 VI restantes** son todos de
      la forma `I → VI → IV` o `I → VI → II6`. Hoy salen **T**, entendiendo que el VI
      prolonga la tónica y que la subdominante empieza en el IV/II6 que viene detrás. La
      otra lectura —que el VI ya abre la zona de subdominante— daría **S**. La regla que
      hay (VI = S solo si lo siguiente es dominante) da las otras tres bien: `V → VI → IV`
      de `A3-8-01` sale **T**, que es la rota, y `IV → VI → V` de `A3-6-13` sale **S**.
    - **El IV6 no necesita regla**: sus 9 apariciones son todas `I → IV6 → V`, subdominante
      sin discusión. La lectura del IV6 como resolución de una cadencia rota (`V → IV6`)
      no se da nunca en el banco, porque **no hay ninguna cadencia rota**.

87. **El 6/4 cadencial, solo en parte fuerte** (25/9/2026, Diego). El 6/4 cadencial
    retrasa la dominante, y para que se oiga como retraso y no como un tropiezo tiene que
    caer en parte fuerte. Su criterio, literal: «en compás binario ha de ir en tiempo
    fuerte; en compás ternario puede ir, adicionalmente, en el 2.º o el 3.º; en binario
    solo en los tiempos fuertes (en 4/4, el 1.º y el 3.º)».
    - `Teoria.cabeSeisCuatro(compas, fuerza)`, sobre las fuerzas de `fuerzasMetricas`
      (3 primer tiempo · 2 mitad del compás · 1 otro tiempo · 0 a contratiempo):
      en **ternario** (3/4, 3/8, 9/8) vale de 1 para arriba; en **2/4** solo el primer
      tiempo, porque ahí la mitad del compás ES el segundo y es débil; en **4/4 y los
      compuestos** (6/8, 12/8) el primero y la mitad; **a contratiempo, nunca**.
    - Se aplica en los dos motores: en `seiscuatroCadencial` (armonización de bajo,
      regla R7) y en la inserción del 6/4 de la cadencia final (armonización de soprano).
    - **El banco ya lo cumplía**: sus 40 acordes de 6/4 están 35 en primer tiempo y 5 en
      la mitad del compás, ninguno en parte débil. La regla es una barandilla para lo que
      venga, no una corrección de lo que hay. Compases del banco: 125 en 4/4, 6 en 3/4,
      1 en 2/4.

88. **El VI que va hacia la dominante ya es subdominante** (25/9/2026, Diego: «interpreto
    VI – IV – V como VI que es ya subdominante, entendiendo como tal las sonoridades sobre
    movimientos del bajo que preparan la dominante»). La regla anterior pedía que la
    dominante viniera **inmediatamente** detrás; con su definición basta con que el VI esté
    ya dentro del movimiento que la prepara, aunque entre medias haya otra subdominante.
    - El VI es **S** cuando lo que sigue es dominante (D o DD) **o subdominante**; es **T**
      cuando lo que sigue es tónica o cuando no hay nada detrás.
    - **Una excepción, la cadencia rota**: el VI que *resuelve* una dominante sustituye a
      la tónica, y ahí es **T**. Sin ella, `V → VI` se leería D → S, que es justo lo que
      las reglas de enlace prohíben.
    - Para saberlo hace falta el acorde anterior: `funcionDe` recibe ahora un quinto
      argumento, `anterior` = `{romano, cifra}`.
    - En el banco: los VI con función de subdominante pasan de 3 a **15** de 16. El único
      que sigue siendo T es `A3-8-01`, `V → VI → IV`, que es precisamente la rota.
    - El cambio afecta **solo a la fila de funciones** que se enseña (y al texto de la
      explicación): las reglas de enlace del motor usan `funcionesDeAcorde`, no `funcionDe`,
      así que las sucesiones admitidas no se mueven. Comprobado: 11 discrepancias de 273
      en el corpus, 0 paralelas en las tres posiciones automáticas, y el banco en 0
      incoherencias, 0 avisos y 0 síncopas.

89. **«Parte fuerte» es relativo al ritmo armónico** (25/9/2026, Diego, corrigiendo la
    decisión 87: «en 2/4 también puede ir 6/4 en el segundo tiempo si el ritmo armónico es
    de corchea, porque entonces la primera corchea del segundo tiempo es fuerte. Esto se
    aplica a la división de tiempos y figuras y no a la figura en sí»).
    - `Teoria.divideElTiempo(compases, compas)` devuelve, nota a nota, si en **su compás**
      el tiempo está dividido. Lo mide con la **figura más corta del compás**, no con la
      de la nota: como aquí cada nota del bajo lleva un acorde, la figura más corta del
      compás *es* el ritmo armónico de ese compás. Así se cumple lo de «la división de
      tiempos y figuras y no la figura en sí»: un 6/4 de negra rodeado de corcheas cae en
      un compás dividido, y una corchea suelta en un compás de blancas, no.
    - Con el tiempo dividido, `cabeSeisCuatro` sube **un nivel**: vale la cabeza de
      cualquier tiempo (fuerza ≥ 1). El **contratiempo sigue sin valer nunca**, en ningún
      compás: lo que se promueve es el tiempo, no la subdivisión.
    - **Extensión más allá de lo que Diego dijo, que puede vetar:** su enunciado habla del
      2/4, pero el principio es general, así que se aplica igual a los demás compases. En
      un 4/4 con ritmo armónico de corchea, el 2.º y el 4.º tiempo pasan también a admitir
      el 6/4.
    - Probado con casos sintéticos: en 2/4 con negras el 6/4 en el 2.º tiempo se rechaza;
      con corcheas se admite; a contratiempo se rechaza en los dos. **El banco no cambia**:
      ninguno de sus 1123 tiempos está en un compás con el tiempo dividido —todo son
      negras, blancas y redondas—, así que la regla es, otra vez, una barandilla para lo
      que venga.

90. **El grado que responde el alumno, según el tipo de ficha** (25/9/2026, Diego). Hasta
    ahora, en los cuatro tipos el alumno daba lo mismo: una cifra y el grado de la
    **fundamental** en romano. Ahora depende de para qué sirve la ficha:
    - **Armonización de bajo** → el **grado de la escala que ocupa la nota del bajo**, en
      arábigo (1 … 7, con ♯/♭ si va alterado). Es la única ficha con el bajo delante y el
      trabajo de leerlo con la regla de la octava, que es lo que Diego quiere que memoricen.
    - **Análisis** → el grado de la **fundamental**, en romano. Analizar es nombrar el acorde.
    - **Audición** → la **fundamental** también (corregido por Diego el 25/9, después de
      una primera versión que la puso con la armonización de bajo). Allí el bajo **no se
      ve**, así que pedir el grado que ocupa en la escala no tendría sentido: lo que hace
      el alumno es identificar el acorde que suena, que es análisis de oído.
    - **Armonización de soprano** → la fundamental, por fuerza: de ella y de la cifra sale
      el bajo que se dibuja.
    - `Ejercicios.campoGrado(ej)` da `'bajo' | 'fundamental'`, y se puede fijar por
      ejercicio con `campoGrado`. `Ejercicios.gradoDe(ej, pareja)` devuelve el que toque;
      toda la corrección, la paleta, la lista «Grados en este ejercicio» y el texto del
      enunciado pasan por ahí.
    - **Cómo se corrige.** El grado del bajo **no depende de la cifra** —la nota es la que
      es—, así que todas las parejas de una nota llevan el mismo `gradoBajo` y el camino de
      corrección es el mismo que el del romano, sin excepciones. En el **pivote** de una
      modulación sigue habiendo dos lecturas, una por tonalidad: en `A3-8-01`, el do del
      bajo es **1 = 4** (grado 1 de Do M y grado 4 de Sol M).
    - **Los circulitos se apagan solos** cuando el grado del bajo es justo lo que se pide:
      si no, la respuesta estaría escrita encima de la nota. El profesor puede reponerlos
      con `gradosBajo: true`. En Análisis siguen puestos, porque allí lo que se pide es
      otra cosa; en Audición nunca se dibujan, porque el bajo no se ve.
    - **La tecla sigue siendo el grado**, no el sitio en la paleta: 1 … 7 para el bajo,
      I = 1 … VII = 7 para el romano. Los grados alterados (♯4) comparten cifra con el
      natural, así que se quedan sin tecla y se pulsan con el ratón.
    - **La vista previa del configurador enseña lo mismo que vería el alumno** con el tipo
      elegido, para que el profesor no vea I – V – I donde el alumno ve 1 – 5 – 1.
    - **El banco no cambia.** Lo que guarda son las cifras y los acordes admisibles; el
      grado del bajo se calcula de la nota y la tonalidad, así que los enlaces repartidos
      siguen valiendo y el `banco.json` es el mismo.
    - Probado de punta a punta en la página del alumno: en armonización de bajo la paleta
      sale 1 … 7, la lista dice «1 4 5 6», no hay circulitos, y la corrección da 4 de 4
      con el modelo y 3 de 4 cambiando un grado; en Análisis, lo mismo con I … VII.

91. **Los grados del bajo, en tres estados y con rampa dentro de la ficha** (25/9/2026,
    Diego). El circulito de grado (decisión 52) y el grado que responde el alumno
    (decisión 90) son **el mismo dato**, así que los manda un solo interruptor:
    - **dado** — el circulito va encima de la nota y el alumno no lo escribe;
    - **pedido** — lo escribe él, y entonces no se dibuja: sería la respuesta a la vista;
    - **oculto** — ni se dibuja ni se pide.
    Vive en `ej.gradosBajo` y lo lee `Ejercicios.estadoGrados(ej)`. Sin decir nada, en
    armonización de bajo se **piden** —es de lo que va la ficha— y en los demás tipos van
    **dados**. Pedirlos solo cabe en armonización de bajo, que es donde el bajo está
    delante; en los otros tipos un «pedido» se comporta como «oculto».
    - **La rampa** (`gradosPrimero`, casilla «dar los grados solo en el primer fragmento»):
      es lo que pidió Diego —«se presenta la información en el fragmento 1 pero no en los
      siguientes»—. Marcada, el fragmento 1 de la ficha los lleva **dados** y en los demás
      se **piden**: se le enseña una vez y luego los hace él. Se aplica en
      `Banco.ejercicio(e, filtro, k)`, que ya sabe qué número hace el fragmento.
    - **Los enlaces repartidos antes siguen valiendo**: llevan un booleano en `gradosBajo`
      y se leen como `true` = dado, `false` = oculto, que es exactamente lo que hacían.
    - La vista previa del configurador enseña el estado elegido, y con la rampa marcada
      enseña el fragmento 1, o sea los grados dados.
    - **El estado es del FRAGMENTO, nunca de una nota suelta** (cerrado el 25/9/2026 por
      Diego, recordando el argumento que se había dado antes). La idea de dar los grados
      solo donde el bajo se ajusta a la regla de la octava se descarta por una razón de
      fondo: un circulito puesto en unas notas y no en otras estaría **señalando dónde se
      aplica la regla**, que es justo lo que el alumno tiene que reconocer por su cuenta.
      Todos o ninguno. Es lo que ya hacía el dibujo —`partitura.js` los pinta sobre todas
      las notas del bajo o sobre ninguna—, así que no hubo nada que cambiar.
    - Para el archivo, la medida que se había hecho para decidirlo: de los **118** bajos
      del banco, **64** se explican solo con la RO por grados conjuntos (R7) más el final
      y la cadencia, y los otros **54** usan además alguna regla de salto —arpegio, 4̂ que
      salta, fórmulas funcionales, repetición—. No se usa para nada: queda como dato.

92. **«En esta ficha entran»: el inventario de acordes, sin posiciones** (25/9/2026,
    Diego). La cabecera del alumno decía «Cifrados de esta lección» y listaba los siete u
    ocho iconos de cifra del fragmento en curso. En una ficha que mezcla lecciones eso
    cambia de un fragmento a otro, y decir «de esta lección» confunde. Ahora esa fila es
    **el inventario de acordes de toda la ficha, sin inversiones**, y es **la misma en los
    N fragmentos**: `I II II7 IV V V7 VI VII`.
    - Es lo que Diego hace en clase: «escribir los acordes que han de emplear en la
      pizarra, todos los acordes que hemos visto hasta ese momento».
    - **Por qué la unión vale**: las listas de acordes de las lecciones son
      **acumulativas** —comprobado en el banco, A3-1 ⊂ A3-2 ⊂ … ⊂ A3-8—, así que la unión
      de los fragmentos de una ficha es exactamente «todo lo visto hasta la lección más
      avanzada que entra». No hace falta más maquinaria.
    - **Sin posiciones** (`Teoria.acordeSinPosicion`): «V 6/5̸» y «V +4» son el mismo
      acorde, V7. El número de notas del acorde se cuenta llamando a `vocesSuperiores`
      sobre un bajo cualquiera —el número de voces superiores no depende del bajo— y se
      memoriza por cifrado; contar la aridad de `CIFRADOS[id].voces` **no** vale, porque
      `voces` es una función `(bajo, ton) => [...]`, y por ahí se coló el primer intento,
      que fundía V y V7 en uno.
    - En una dominante secundaria la cifra va antes de la barra: **V7/V**, no V/V7.
    - **El detalle no se pierde**: las inversiones que de verdad se usan van en el título
      de cada etiqueta («I — en este repertorio, en 3 posiciones: — · 6 · 6/4»), y los
      cifrados siguen en la paleta, que es donde se pulsan.
    - En un **ejercicio suelto** (sin ficha) la fila dice «En este ejercicio entran» con el
      inventario de su lección. En un ejercicio propio del configurador, sin lista de
      acordes, se queda como estaba: los cifrados del repertorio.

93. **El orden de las filas bajo el pentagrama** (25/9/2026, Diego). De arriba abajo:
    **FUNCIÓN · CIFRADO · GRADO · TONALIDAD**. Antes la función iba entre el grado y la
    tonalidad.
    - **Por qué.** Leído de abajo arriba es la cadena de la que cuelga cada dato: la
      tonalidad manda sobre el grado —el mismo do es 1 en Do M y 4 en Sol M—, el grado
      manda sobre el cifrado, y del cifrado sale la función. Con la función en medio, esa
      cadena quedaba partida por la mitad.
    - Se aplica en los cuatro tipos, no solo en armonización de bajo: tener dos
      disposiciones distintas confundiría al alumno que hace fichas de varios tipos, y la
      cadena se lee igual de bien cuando la casilla del grado es el romano.
    - En `partitura.js` es un cambio de las constantes de altura: `Y_FUN` pasa a ser la
      primera fila bajo el pentagrama y `Y_CASILLA` cuelga de ella. El dibujo de cada fila
      no cambia.
    - **Los circulitos no se mueven**: solo aparecen donde el grado del bajo NO se pide
      —Análisis, Audición y melodía de soprano—, y ahí son una anotación sobre la música,
      no una fila que el alumno rellene. En armonización de bajo el grado del bajo vive en
      su fila, que es donde lo escribe.

94. **En armonización de bajo, la fila del grado es siempre el grado del bajo**
    (25/9/2026, Diego, a partir de su lista de cuatro filas). La decisión 91 hacía que con
    los grados **«dados»** el alumno viera los circulitos sobre el pentagrama y además se
    le pidiera el **romano de la fundamental**. Pero en esa ficha no hay fila de romano: la
    fila del grado es la del grado del bajo, y lo único que cambia es quién la escribe.
    - **dado** — la fila está, viene **escrita** y no se responde: ni se navega, ni hay
      paleta de grados, ni cuenta en la corrección. Se pinta como las otras casillas dadas
      —la de función y la de tonalidad—, para que se distinga de las que él rellena. El
      alumno pone **solo el cifrado**. En el **pivote** van las dos lecturas, una por
      tonalidad, con sus barras: en `A3-8-01`, `1` sobre `4`.
    - **pedido** — la escribe él (decisión 90).
    - **oculto** — **no hay fila de grado**: se cifra y nada más.
    - `Ejercicios.campoGrado` devuelve ahora `'bajo'` en armonización de bajo sea cual sea
      el estado, y se añaden `gradoDado(ej)` y `sinFilaGrado(ej)`. En `app.js`, un solo
      predicado —`pideGrado()`— separa «hay fila» de «se responde», y por él pasan la
      navegación, la paleta, el enunciado, la corrección y el desglose del resultado.
    - **Los circulitos sobre el pentagrama quedan solo para los otros tres tipos**, donde
      la fila del grado es el romano y el grado del bajo es una anotación sobre la música.
      En armonización de bajo no se dibujan nunca: estaría el mismo dato dos veces.
    - La **rampa** de la decisión 91 sigue igual y ahora significa lo que parecía:
      en el fragmento 1 los grados vienen escritos y en los demás los escribe él.

95. **La fila de funciones, partida en el acorde pivote** (25/9/2026, Diego: «si
    modulamos a través de Sol Mayor, la función de este último será distinta en cada tono
    —Dominante en Do Mayor y Tónica en Sol Mayor—; por esto cada tonalidad ha de tener su
    propia línea de función»). En el pivote la casilla se parte en dos, arriba la función
    en el tono de partida y abajo en el de llegada, unidas por las mismas barras
    verticales que ya llevaba la casilla del grado.
    - **Las dos son verdad**, y las dos se corrigen, **cada una en SU tonalidad**: se
      añade `Ejercicios.funcionModeloEn(ej, i, ton)` y `funcionesAdmisiblesEn`, y la nota
      solo cuenta como correcta si acierta las dos. En `A3-8-01`, el do del bajo es **T**
      en Do M (es su I) y **S** en Sol M (es su IV) — y debajo, en la fila del grado, **1**
      y **4**.
    - `estado.funciones2` guarda la segunda, con su campo de navegación `funcion2`, su
      casilla bloqueable y su `okFuncion2`. En el desglose de errores el pivote sale como
      `T = S`, igual que el grado sale `1 = 4`.
    - La fila **crece al doble de alto solo cuando hay pivote**: en un fragmento que no
      modula la partitura queda exactamente igual que antes.
    - Se parte en cuanto hay fila de tonalidad y una marca en esa nota, tanto si las
      funciones vienen **dadas** como si se **piden**. La vista previa del configurador
      la enseña igual.
    - Probado de punta a punta: con el modelo, 7 de 7; cambiando la función de la casilla
      de arriba del pivote, 6 de 7.

96. **«Sonar al elegir», marcada por defecto** (25/9/2026, Diego). El interruptor que hace
    sonar el acorde en cuanto la nota queda completa venía apagado. Oír lo que se escribe
    es la mitad del ejercicio, y esperar a que el alumno descubra la casilla era perder esa
    mitad en la mayoría de los casos. Ahora viene encendida y se puede apagar igual que
    antes.

97. **La sensible manda sobre el modo** (25/9/2026, regla de Diego: «si el pasaje emplea
    la armadura de bemol en si y do sostenido, entonces está en re menor y no en Fa mayor;
    aplicable a todos los tonos menores»). Una armadura vale para dos tonalidades, y hasta
    ahora el modo solo se corregía **a posteriori**, cuando la lectura mayor dejaba alguna
    nota del bajo sin cifra (decisión 53). La prueba de Diego es más directa y llega antes:
    **si aparece la sensible de la relativa menor, el pasaje está en menor**.
    - `Banco.modoPorLaSensible(ton, notas)`: toma la relativa menor de la misma armadura y
      mira si alguna nota es su 7.º grado **elevado**. Se aplica al principio de
      `tonalidadQueCuadra`, antes que nada.
    - **Dos cosas que la regla vieja no hacía**: vale aunque la lectura mayor sea completa
      —que es justo el caso que se colaba, y el de `A3-2-10`— y vale **sin bajo**, solo con
      la melodía, donde la prueba de «una nota sin cifra» no dice nada.
    - La corrección es **silenciosa**, como debe ser: la armadura está bien escrita, solo
      se había equivocado el modo, así que no se marca con (?) ni se avisa al profesor.
    - El límite de esta regla sola —que ese do♯ podría ser la tercera de un V/vi en Fa
      mayor— lo resuelve la subregla del relieve, decisión 98.
    - **En el banco no cambia nada**: ninguno de los 132 fragmentos escritos en mayor
      contiene la sensible de su relativa menor (`A3-2-10` ya estaba corregido a re menor).
      La regla es una barandilla para lo que se importe a partir de ahora.
    - Probado con nueve casos: `A3-2-10` escrito en Fa M se corrige a re menor; lo mismo en
      Do M → la m, Sol M → mi m y Mi♭ M → do m; funciona con melodía sola; y no toca ni un
      fragmento que esté de verdad en mayor ni uno ya escrito en menor.

98. **El relieve: la tónica es la nota en la que se insiste, no una nota de la escala**
    (25/9/2026, Diego, refinando la decisión 97). Qué notas usa un pasaje se resume en una
    escala, y una escala no distingue **Do mayor de re dórico**: las notas son las mismas y
    lo que cambia es cuál manda. Lo que decide es en cuáles **insiste** la melodía. Sus tres
    señales, y el peso que se les ha dado:
    - **acabar** en ella (4) y **empezar** en ella (3) — el final pesa más que el principio;
    - llegar a ella **por salto**, de 3.ª o más (2) — el do–sol de «Campanitas del lugar»;
    - destacarla con un **cambio de dirección** melódica, un pico o un valle (1).
    `Teoria.relievePorNota(notas)` devuelve los puntos de cada nota y
    `Teoria.relieveDeTonica(ton, notas)` los de una tónica concreta. Los pesos son un orden
    de importancia, no una medida. **No se cuentan la duración ni la parte métrica**: Diego
    nombró estas tres señales, y añadir más por mi cuenta sería cambiarle la regla.
    - **Dónde se usa.** Primero, para cerrar el hueco de la decisión 97: cuando aparece la
      sensible de la relativa menor, la lectura mayor **solo se conserva si su tónica tiene
      más relieve que la menor**. Así, `fa do fa re do♯ re do fa` se lee Fa mayor con un
      V/vi de paso (fa=12, re=3), mientras que `re la do♯ re` se lee re menor (fa=0, re=7).
      En el empate manda la sensible, que es la prueba más fuerte de las dos.
    - Y segundo, para **ordenar las candidatas** cuando la armadura no basta: si varias
      admiten todas las notas, gana aquella en cuya tónica insiste el pasaje. El desempate
      es estable, así que el orden anterior se conserva cuando el relieve empata.
    - Comprobado con las dos melodías que puso Diego de ejemplo: **«Campanitas del lugar»**
      da `do:7 sol:2` —la tónica primero y, detrás, la nota a la que salta—, y un giro
      **dórico** sobre re con las notas de Do mayor da `re:10 la:2`.
    - En el banco no cambia nada: 132 fragmentos, 0 incoherencias, 0 avisos, 6 con (?).

99. **El corte del móvil es por anchura O por altura** (25/9/2026). Los dos puntos de
    corte del CSS eran solo de anchura (600 y 719 px). Un móvil en HORIZONTAL mide
    844×390: pasaba de largo por los dos y recibía la disposición de escritorio dentro
    de una ventana de 390 px de alto. Medido antes y después, sobre A3-8-08 (14 notas,
    armonización de bajo, con la realización a la vista):

    | | preámbulo | paletas | ¿ve el alumno la partitura al abrir? |
    |---|---|---|---|
    | Antes | 504 px | sueltas, a 984 px de distancia | no, ni una nota |
    | Ahora | 210 px | fijas abajo, 144 px | sí |

    - La `@media` pasa a ser `(max-width: 719px), (max-height: 559px)`, y
      `ajustarCompacto` en `app.js` usa los **mismos dos umbrales**: si se cambia uno hay
      que cambiar el otro. 559 deja fuera cualquier portátil (600 px de alto para arriba)
      y coge todos los móviles en horizontal (320–430).
    - En ventana **baja** se recorta además el preámbulo, porque con las paletas fijas
      quedan ~245 px de banda útil y cada píxel de preámbulo se come una línea de música:
      fuera el sobretítulo, el enunciado a una línea y el pie; y las dos filas de
      referencia —grados y cifrados— se **pliegan** detrás de un botón (no se borran:
      un toque las devuelve), que además están repetidas en las paletas de abajo.
    - Lo que esto NO arregla: la partitura sigue midiendo 546 px de alto y 1109 de ancho,
      así que en la banda de 245 px se ve menos de la mitad y hay que desplazarse. El
      `enfocarActiva` que ya existía se encarga de que la casilla activa esté siempre a la
      vista sobre las paletas —comprobado: con la nota 9 activa, la casilla queda en
      y=195 y las paletas empiezan en y=246—. El **vertical** sigue pidiendo el reflujo en
      varios sistemas, que es lo caro y sigue pendiente.
    - Escritorio y tableta, sin tocar: las medidas son idénticas a las de antes.

100. **El globo de repaso: las cifras admisibles al pasar el ratón por un acorde**
    (25/9/2026, Diego: «al pasar el ratón por un acorde se muestren las opciones
    seleccionadas como válidas para cifrar/armonizar ese acorde… me permitiría revisar
    muy rápida y fiablemente»). En la vista previa del paso de revisión, pasar el ratón
    por un acorde abre un globo con lo que se ha marcado para esa nota.
    - **Qué enseña**: «Acorde n · nota · grado g de la tonalidad · función», las cifras
      marcadas con su icono y su grado romano —la modelo la primera y en verde— y, al
      pie, cuántas son. Si no hay ninguna, lo dice en rojo.
    - **De dónde sale**: del mismo sitio que las fichas de la tabla. `pintarRevision`
      guarda en `estado.resumen[i]` lo que acaba de pintar, y el globo lee de ahí; así el
      globo y la tabla no pueden decir cosas distintas.
    - **Dónde se pone**: ENCIMA del circulito, no debajo. Los números van en la banda de
      arriba, fuera del pentagrama, de modo que el globo cae sobre el margen y **no tapa
      la música**, que es justo lo que hay que mirar al mismo tiempo. Solo baja cuando
      arriba no cabe, y nunca se sale de la ventana.
    - **Dónde se pasa el ratón**: por toda la COLUMNA del acorde, no solo por el
      circulito, que es un blanco de 27 px y obliga a apuntar. La zona es un rectángulo
      transparente pegado **al final** del dibujo —si se pone donde se dibujan los
      números queda debajo de las notas y de las casillas, y el ratón solo la encuentra
      en los huecos—. Pulsar la columna hace lo mismo que pulsar el circulito: llevar a
      la fila de la tabla.
    - El globo es **solo lectura** y no recibe el ratón (`pointer-events: none`), así que
      no puede robárselo al acorde ni parpadear al aparecer bajo el cursor. Para cambiar
      algo se sigue pulsando.
    - Solo existe en el configurador: la zona y el globo los crea quien define
      `alPasarNumero`, y en la página del alumno nadie lo define.

101. **La lista de acordes de la lección también corrige** (25/9/2026, Diego: «¿o el
    configurador filtra y los acordes asignados a un acorde en un fragmento determinan qué
    está bien y qué no? En ese caso, IV en el segundo acorde podría estar bien o mal
    dependiendo de la lección»). Hasta ahora mandaban solo las fichas marcadas a mano en la
    tabla de revisión, que se guardan **en el fragmento**: una opción marcada valía en
    todas las lecciones que usaran ese fragmento, aunque la lección todavía no hubiera
    visto ese acorde. Ahora `Ejercicios.admisibles` mira además `ej.acordes`, la lista de
    acordes de la lección.
    - **No es una regla nueva, es aplicar la que ya había.** El motor ya se limitaba a esa
      lista al proponer (`acordePermitido`, en `reglas.js`: «el alumno solo tiene esos
      acordes a mano, así que proponerle cualquier otro es ponerle una trampa»). Lo que se
      saltaba la comprobación eran las opciones marcadas a mano, y al corregir nadie
      volvía a mirarla. La corrección y el motor dicen ahora lo mismo.
    - **Dos cautelas, las dos a favor del alumno.** El **modelo nunca se quita** —si el
      modelo queda fuera de la lista de su lección eso es un error de datos, no motivo para
      dejar la nota sin respuesta correcta—, y en el **acorde pivote** basta con que la
      opción valga en una de las dos tonalidades (al proponer se exige en las dos).
      Comprobado: **0 notas** del banco se quedan sin respuesta correcta.
    - **Lo que cambia en el banco: 4 opciones de 2167.**

      | | qué pasa |
      |---|---|
      | `A3-3-04` bajo n2 · IV 5/3 | deja de darse por buena. A3-3 **no tiene ninguna subdominante** en su lista |
      | `A3-7-04` bajo n2 · IV 7 | deja de darse por buena. A A3-7 le falta `IV\|7` |
      | `A3-7-09` bajo n2 · IV 6/5 | es la única opción, así que se respeta; a A3-7 le falta `IV\|65` |
      | `A3-5-12` bajo n6 · II 6/5 | ya se caía **antes**, por el repertorio de cifras: A3-5 no tiene `65` |

      Tres de las cuatro son exactamente los tres acordes que el punto 4 de la bitácora
      daba por ausentes de `leccionAcordes`. Deja de ser una omisión cosmética de la paleta
      de la melodía: es la causa de que cuatro respuestas del bajo no cuadren con su
      lección.
    - **Cómo se ve.** En la tabla de revisión, una ficha marcada que la lección no admita
      sale tachada y en rojo; el globo (decisión 100) la tacha igual y lo dice al pie; y
      bajo la tabla aparece un aviso que las nombra, distinguiendo el caso grave —que la
      que sobre sea la modelo—. El corpus de la regla de la octava sigue en 11
      discrepancias y el banco en 132 fragmentos · 0 incoherencias · 0 avisos.

102. **Transportar sobre la marcha, sin guardar copias** (25/9/2026, Diego: «¿sería posible
    que replicaras ese fragmento en do mayor en cada una de las tonalidades que propone el
    configurador?»). El banco está escrito mayormente en Do M y la menor —48 y 26 de 132
    fragmentos, el 56 %—. Ahora la ficha puede repartirlo por las tonalidades que el
    profesor elija, **sin añadir ni un fragmento al banco**.
    - **Por qué sale tan barato.** Las respuestas del banco están escritas en un lenguaje
      que no depende del tono: cifras (`53`, `+4`) en el bajo y `romano|cifra` (`V|7+`) en
      la melodía; `leccionRepertorio` son cifras y `leccionAcordes`, grados romanos.
      **Lo único que lleva altura son los compases y la tonalidad.** Transportar es mover
      las notas, la tonalidad y el destino de sus modulaciones; todo lo demás queda igual,
      literalmente. Comprobado: en 1 980 transportes del banco entero, **0 respuestas
      alteradas**.
    - **Se descartó poblar el banco con copias** (la otra opción que planteó Diego). El
      mantenimiento es el argumento: los 33 fragmentos que él corrigió el 25/9 habrían sido
      165 ediciones. Y hay dos daños menos visibles: su barra de revisión pasaría de «92 de
      118» a «92 de 590», y el semáforo y la auditoría empezarían a contar copias. La
      ventaja que se le veía —poder imprimir— es falsa: para imprimir hace falta dibujar,
      no guardar.
    - **Determinista, no al azar.** La tónica de cada fragmento sale de un revoltijo de su
      `id` y de una **semilla que viaja en el enlace**. Así el mismo enlace da siempre los
      mismos tonos —se puede repetir, comparar entre alumnos, imprimir y reanudar a
      medias— sin guardar nada. La semilla se renueva al cambiar cualquier opción de la
      ficha; pulsar «Generar» dos veces seguidas da el mismo enlace.
    - **Una tonalidad por fragmento**, no el mismo fragmento repetido en varias (elección
      de Diego). Así el alumno percibe variedad, no transporte. Encaja con lo anterior: el
      acorde es invariante y el tono no, de modo que lo que se repasa es el **acorde**, en
      fragmentos y tonos distintos, no el fragmento, que es lo que acabaría memorizando.
    - **El intervalo se reduce entero, no por partes.** `intervaloEntreTonicas` normaliza
      los pasos de letra y los semitonos **a la vez**. Hacerlo por separado —el error que
      tuve primero— da pares imposibles (bajar una cuarta de letra y subir un tritono de
      semitonos) y de ahí salían 51 fragmentos con dobles alteraciones que no debían tener.
    - **La octava.** Tras transportar se corren las dos voces a la vez —si no, se
      cruzarían— por la octava que menos saque al fragmento del registro que tenía.
    - **El techo real son las dobles alteraciones.** La fuente incrustada es un subconjunto
      de Bravura con ♯, ♭ y ♮; **no tiene 𝄪 ni 𝄫** (comprobado leyendo el cmap: 57 glifos,
      sin E263 ni E264). `Teoria` sabe nombrarlas pero la partitura no sabe dibujarlas.
      Medido sobre el banco:

      | tope | casos | no dibujables |
      |---|---|---|
      | 2 alteraciones | 660 | 0 |
      | 3 alteraciones | 924 | 1 |
      | 5 alteraciones | 1 452 | 51 |
      | 7 alteraciones | 1 980 | 226 |

      Y se concentran donde la teoría manda: **sol♯, re♯ y la♯ menor** (la sensible pide
      𝄪) y las tonalidades de 6 y 7 bemoles. Cuando un fragmento no se puede dibujar en la
      tónica que le tocaba, se le da **la siguiente marcada**: nunca se rompe nada, esas
      tonalidades salen menos. Añadir los dos glifos al subconjunto de la fuente lo
      arreglaría del todo y queda pendiente.
    - **En el configurador**, bloque «En qué tonalidades», con los cuatro cursos que fijó
      Diego como atajo —1.º de Armonía hasta 2 alteraciones · 2.º de Armonía hasta 3 ·
      1.º de Análisis/Fundamentos hasta 5 · 2.º de Análisis/Fundamentos hasta 7— y las
      tónicas marcables una a una: tocar cualquiera pasa el desplegable a «a medida». Al
      generar el enlace se enseña **el reparto**, que es determinista y por tanto se puede
      anticipar. No confundir con «Alteraciones de la armadura» del bloque de arriba, que
      es un filtro de qué fragmentos entran, no de a qué tono salen.
    - En el enlace viaja `maxAlt` (el tope, que se adapta al modo de cada fragmento) o
      `tonos` (la lista a mano), más `semilla`. Sin ninguno de los dos **no se transporta
      nada**: las fichas de antes siguen dando exactamente lo que daban.

103. **Una dominante secundaria no es una modulación, y la tríada también cuenta**
    (25/9/2026, Diego: «si hay una dominante secundaria, no es necesario poner un nuevo
    renglón, porque ese acorde es un préstamo en la tonalidad que ya estábamos, y se cifra
    consecuentemente como V/V»). Dos cosas, una de datos y otra de motor.
    - **`A3-8-08` tenía una modulación de una sola nota.** El banco decía «→ Re M» en la
      nota 12 y «→ Sol M» en la 13. Quitándolas, el do♯ se lee solo:

      | | con la modulación | sin ella |
      |---|---|---|
      | n12 do♯ | V de Re M (pivote) | **V/V** de Sol M · función **DD** |
      | n13 re | V de Sol M (pivote de vuelta) | V de Sol M |

    - **El motor no reconocía la tríada.** `esSecundaria` solo mira la cifra, así que veía
      la dominante secundaria cuando llevaba séptima (`7+`, `+6`, `65d`, `+4`) y se le
      escapaba la **tríada mayor sobre el 2.º grado** —la-do♯-mi en Sol M, la V/V sin
      séptima—, que salía rotulada «II». Ahora hay `esSecundariaEn(id, bajo, ton)`, que con
      el bajo y el tono delante puede comprobar lo que de verdad importa: **si la 3.ª sobre
      la fundamental es mayor**. En el II diatónico —tercera menor en mayor, disminuido en
      menor— da falso, así que el II de siempre se sigue llamando II.
    - De la **función tonal** no hubo que hacer nada: `funcionesDe` ya lee `V/V` como `DD`,
      de modo que el renglón de funciones sigue solo al rótulo.
    - **Medido sobre el banco entero: de 798 acordes, cambia de rótulo exactamente uno**,
      el que señaló Diego. Controles: `re 5/3` en Do M sigue siendo II, `fa 6` en Do M
      sigue siendo II, `si 5/3` en la menor sigue siendo II, y `do♯ 6` en Sol M pasa a ser
      V/V.
    - **Efecto colateral útil:** al dejar la nota 12 en Sol M, la decisión 101 destapa que
      la lista de acordes de A3-8 **no tiene `II|65d`** —la V/V en primera inversión, que es
      justo el modelo de ese fragmento—. Antes quedaba tapado porque la nota vivía en Re M,
      donde se leía `V|65d`, que sí está. El modelo se respeta igual; queda para decidir si
      se añade a la lección.

104. **Los renglones, por bloques de tonalidad** (25/9/2026, Diego: «esto es un galimatías
    tal y como está; por ejemplo, las dos funciones tonales juntas no se terminan de
    entender»). **Sustituye a la decisión 93.** De arriba abajo:

    | renglón | qué | |
    |---|---|---|
    | 1 | **Cifrado** | común a todas las tonalidades |
    | 2 · 3 · 4 | **Función · Fundamental · Tonalidad** | tono de partida |
    | 5 · 6 · 7 | **Función · Fundamental · Tonalidad** | tono de llegada |

    - **El principio es de Diego**: arriba, una sola vez, lo que no cambia con el tono —la
      cifra—; debajo, un bloque cerrado por tonalidad. Antes la función iba sola arriba del
      todo y en el pivote se partía en dos casillas apiladas, y los grados se partían otra
      vez más abajo: dos funciones apiladas arriba y dos grados apilados abajo, sin manera
      de saber qué iba con qué.
    - El mecanismo de **un renglón por tonalidad** (decisión 83) ya existía para los grados;
      ahora gobierna también la función y la tonalidad. Un bloque por renglón, y los tres
      renglones de dentro son opcionales: el bloque se encoge en las fichas sin funciones,
      sin grado o sin fila de tonalidad.
    - **La casilla del grado ya no se estira** hasta la de abajo: cada lectura vive dentro
      de su bloque. Las **dos barras verticales** del pivote pasan a abarcar los bloques
      enteros —de la función del de arriba a la tonalidad del de abajo—, que es lo que se
      lee dos veces.
    - **Las casillas de tonalidad vacías que no se responden ya no se dibujan.** Repartidas
      por los bloques llenaban la página de recuadros huecos; cuando la tonalidad viene
      dada, solo se dibujan las notas donde se declara una.
    - **El orden de las flechas ↑ ↓ sigue al de la vista**: cifra · función · grado ·
      función₂ · grado₂.
    - **Un fallo viejo, de paso:** la casilla de cifra decidía si la casilla activa era otra
      de la misma nota con una lista —`romano`, `romano2`, `funcion`, `tonalidad`— en la que
      faltaba `funcion2`, que llegó con la decisión 95. Al bajar a la función del segundo
      bloque se encendían dos casillas a la vez. Ahora la pregunta es al revés
      (`estado.campo !== 'cifra'`), que no se queda corta cuando aparezca un campo nuevo.
    - **Y una fuga que esto destapó.** El reparto en renglones salía de las tonalidades
      VERDADERAS del ejercicio, no de la lectura del alumno. Mientras era un renglón más de
      grados apenas se notaba; convertido en un bloque entero, abrir un bloque nuevo en la
      nota 2 le estaba diciendo al alumno que ahí hay una modulación —que es justo lo que
      se le pregunta cuando la tonalidad va en modo «pedir»—. Ahora el reparto usa
      `estado.tonalidadesNota`, que es la lectura del alumno, igual que hacen los
      circulitos de grado desde la decisión 56. Comprobado: con la tonalidad pedida se
      dibuja **un solo bloque**; con la tonalidad dada, los dos con sus rótulos.

105. **El rótulo de cada paleta, a la izquierda de las teclas** (25/9/2026, Diego: «para no
    ocupar tanto espacio vertical… de manera que título y botones de selección queden en el
    mismo renglón, aunque Función tonal ocupe dos renglones»). Cada paleta se ahorra así un
    renglón entero, y son tres o cuatro. El rótulo va en una columna de 7,2 rem, alineado a
    la derecha contra las teclas y centrado sobre ellas; puede ocupar dos líneas —«Grado de
    la fundamental» las ocupa, «Tonalidad nueva desde la nota activa», tres— sin dejar de
    compartir renglón. **Medido: las cuatro paletas pasan de 431 a 292 px, 139 px menos.**
    En pantalla estrecha el rótulo vuelve arriba: allí lo escaso es el ancho, y 7 rem de
    rótulo a la izquierda se comerían dos teclas de cada fila.

106. **Las filas vuelven a ser bandas, con otro orden** (25/9/2026, Diego, tras verlo en
    pantalla). **Deja sin efecto la decisión 104 y sustituye a la 93.** De arriba abajo:

    | | |
    |---|---|
    | **Cifrado** | una banda |
    | **Fundamental** | una banda, con un renglón por tonalidad (decisión 83) |
    | **Función** | una banda, que se dobla si algún pivote lleva sus dos lecturas |
    | **Tonalidad** | una banda |

    - El reparto en bloques por tonalidad (104) resolvía la confusión de las casillas
      apiladas, pero repetía el renglón de función y el de tonalidad una vez por tonalidad
      y crecía demasiado a lo alto. Diego lo probó y prefiere las bandas.
    - Lo que sí queda de aquella revisión es **el orden**: la cifra arriba, pegada a la
      música, y debajo lo que se deduce de ella —la fundamental, su función y el tono—.
      Antes la función iba arriba del todo.
    - En el pivote, cada casilla se parte en dos dentro de su propia banda, unidas por las
      dos barras verticales.
    - Las flechas ↑ ↓ recorren cifra · fundamental (y su segunda lectura) · función (y la
      suya).
    - **Se conservan las dos correcciones que salieron con la 104:** la casilla de cifra ya
      no se enciende a la vez que `funcion2`, y el reparto en renglones sale de la lectura
      del alumno, no de las tonalidades verdaderas, para no delatar la modulación.

107. **Los números de las paletas, y el orden de las cifras** (25/9/2026, Diego).
    - **Función tonal:** el número de cada tecla es el GRADO que da nombre a la función —
      **tónica 1, subdominante 4, dominante 5**— en vez del sitio que ocupa el botón. Así
      la tecla se aprende sola. La dominante de la dominante lleva el **2**, que es el
      grado sobre el que se construye.
    - **Grado de la fundamental:** el número es el del grado (I = 1 … VII = 7), que ya era
      así desde la decisión 90; el V/V, que no es grado de la escala, se queda con el 8.
    - **Cifrados:** se ordenan por familias y, dentro de cada una, por inversiones:
      `— · 6 · 6/4` (tríadas) · `7/+ · 6/5̸ · +6 · +4` (dominante) · `7 · 6/5 · 4/3 · 4/2`
      (séptima diatónica), y el `9` cierra. El orden lo pone `Ejercicios.ordenarCifras` al
      PINTAR la paleta, no el orden en que esté guardado el repertorio de cada lección: así
      las fichas ya repartidas y los bancos viejos también salen ordenados. Con once cifras
      a la vista la última se queda sin tecla, porque los atajos son 1…9 y 0.

108. **El pivote se rellena entero antes de pasar al acorde siguiente** (25/9/2026, Diego).
    Con la tonalidad **dada** ya era así: el salto automático recorre `funcion · funcion2 ·
    romano · romano2 · cifra` y solo entonces cambia de acorde (comprobado en armonización
    de bajo con y sin funciones, y en análisis).
    - Lo que fallaba era con la tonalidad **pedida**. Ahí el acorde no es pivote hasta que
      el alumno declara la modulación, así que hasta ese momento tiene una sola lectura.
      Al marcarla, `marcarTonalidad` movía el foco mirando **solo el grado** —«si ya está
      el romano, al romano2»—, de modo que con las funciones pedidas la **segunda función
      se quedaba sin visitar** y el salto se iba al acorde siguiente con el pivote a
      medias.
    - Ahora, al marcar la tonalidad, el foco va a la primera casilla de ESA nota que quede
      por rellenar, en el mismo orden en que se rellenan. Comprobado: rellenar del tirón
      hasta la nota 2, marcar allí la tonalidad nueva y seguir da
      `funcion2 → romano2 → cifra` antes de cambiar de acorde.

109. **El nombre de la ficha en la hoja de calificaciones** (25/9/2026, punto 9 de la
    bitácora). Al mirarlo apareció un fallo que no estaba anotado: el nombre automático se
    construía con los fragmentos **que le habían tocado a ese alumno**, y el sorteo es
    distinto para cada uno. En una ficha de varias lecciones, a un alumno le salía
    «2 lecciones · Armonización de bajo · 6 ejercicios» y a otro «3 lecciones · …»: **dos
    filas distintas para la misma práctica**, que es justo lo que rompe la agrupación del
    Cuaderno.
    - Ahora el nombre automático sale del **filtro**, que es el mismo para todos, y lleva
      pegado un **código de cuatro caracteres** sacado de ese filtro, para que dos fichas
      de la misma lección, tipo y tamaño —la de esta semana y la de la siguiente— no se
      confundan. Comprobado: tres aperturas de la misma ficha dan
      `A3-5 · Armonización de bajo · 6 ejercicios · y0e9`, idéntico; cambiar el tipo, el
      tamaño o la lección cambia el código.
    - El título del profesor sigue mandando sobre todo lo anterior, y al generar el enlace
      **sin título** el configurador lo avisa, diciendo con qué nombre va a salir.

110. **El reparto de tonalidades, por rotación y no por sorteo** (25/9/2026, Diego). La
    tónica sale ahora de la **posición** del fragmento en la ficha y no de un revoltijo de
    su identificador: se recorre la lista de tónicas en orden, empezando por donde diga la
    semilla, de modo que **no se repite ninguna mientras queden libres**. Antes, con 7
    tónicas y 8 ejercicios, repetía más de la cuenta (en una prueba, 3 de 8 en Mi♭ M);
    ahora, 0 repeticiones.
    - Lo que se puede anticipar deja de ser «qué tono le toca a cada fragmento» y pasa a
      ser **la vuelta entera**: el 1.º en este tono, el 2.º en este otro… El configurador
      la enseña así, con los dos modos en cada sitio, porque el fragmento que caiga ahí
      decide con cuál de las dos listas se cuenta.
    - Sigue siendo determinista: el mismo enlace da siempre lo mismo, y una ficha a medias
      se reanuda en los mismos tonos.

111. **En el móvil, la leyenda de cada paleta también a la izquierda** (25/9/2026, Diego:
    «ocupa muchísimo espacio… media pantalla en vertical y prácticamente toda en
    apaisado»). Las paletas fijas abajo llevaban todavía la disposición vieja, con el
    rótulo en su propia línea encima de las teclas. Ahora van como en la pantalla grande
    —rótulo a la izquierda, en el mismo renglón que las teclas— y con el **texto corto**:
    FUNCIÓN · GRADO · CIFRADO · TONO, en versalitas de .58 rem y una columna de 3,4 rem.
    Medido sobre un ejercicio con las cuatro paletas a la vista:

    | | antes | ahora |
    |---|---|---|
    | Móvil vertical (390×844) | 315 px · **37 %** de la pantalla | 243 px · **29 %** |
    | Móvil apaisado (844×390) | 271 px · **69 %** | 199 px · **51 %** |

    - El rótulo corto no es cosmética: con «Grado de la fundamental» la columna se comía
      el ancho y las siete teclas de grado se partían en dos filas. Con «Grado» caben en
      una, y eso vale un renglón entero.
    - El texto largo y el corto conviven en el HTML (`.etq-larga` / `.etq-corta`) y los
      reparte la media query; no hay JavaScript de por medio.
    - **Un fallo de paso:** la paleta que se destaca salía de una lista de campos en la que
      faltaba `funcion2`, así que en la segunda función del acorde pivote se destacaba la
      de cifrados. Importa más que antes, porque es la misma comprobación que decidiría
      qué paleta enseñar si algún día se enseña una sola.
    - Queda en pie que en apaisado las cuatro paletas siguen siendo la mitad de la
      pantalla. La palanca que falta es **enseñar solo la paleta que toca** —las otras tres
      no sirven en ese momento, porque la casilla activa solo admite lo suyo—, que dejaría
      la barra en unos 47 px, el 12 %. Está sin hacer a propósito: Diego pidió los tres
      renglones a la vista.

112. **El teclado del móvil, a renglón seguido; y la paleta de tonos solo donde hay tono
    que marcar** (25/9/2026, Diego: «los encabezados están bien… reduce el espacio entre
    los renglones de los botones lo máximo que se pueda, quizá ubicándolos adyacentes un
    renglón al siguiente. Y, si el fragmento no modula, no es necesario mostrar los
    botones de tonalidades»). Dos cosas distintas que tiran del mismo hilo:

    - **Renglones pegados.** Cada caja de paleta tenía 1 px de margen y 5 px de relleno
      arriba y abajo, y la barra 10 px de los suyos: 30 px repartidos en hueco. Ahora
      `margin-top: 0` y `padding: 0 3px` en `.paleta-caja`, y `1px 8px 3px` en `.paletas`.
      Lo que separa un renglón del de abajo es el hueco propio de las teclas, y el recuadro
      de la paleta activa queda ceñido a ellas. **No se tocan las teclas**: siguen con sus
      36–40 px de alto, que es lo que las hace pulsables con el dedo.
    - **La paleta de tonos, solo cuando hay modulación.** `tonalidades: 'pedir'` es una
      opción de la **ficha entera**, y en una ficha la mayoría de los fragmentos no modulan:
      en ellos la fila «Tonalidad» no recogía nada y la paleta de tonos ocupaba un renglón
      entero del teclado para nada. Ahora `Ejercicios.tonalidades` devuelve `null` cuando
      la ficha dice `'pedir'` y el fragmento no modula: no hay fila, no hay paleta y el
      enunciado no pide marcar lo que no hay. **No se descubre nada con ello**, porque el
      enunciado ya decía «este fragmento modula» cuando modula, y la tonalidad de partida
      sigue a la vista en la cabecera («Tonalidad: Do mayor»). Donde sí modula, todo
      queda igual: fila, paleta, orden de relleno del pivote (decisión 108) y corrección.

    | | antes (111) | ahora |
    |---|---|---|
    | Vertical (390×844), fragmento que modula | 243 px · **29 %** | 213 px · **25 %** |
    | Vertical, fragmento que no modula | 243 px · **29 %** | 171 px · **20 %** |
    | Apaisado (844×390), fragmento que modula | 199 px · **51 %** | 169 px · **43 %** |
    | Apaisado, fragmento que no modula | 199 px · **51 %** | 127 px · **33 %** |

    - El caso que más gana es el más frecuente: el fragmento que no modula en apaisado, que
      pasa de media pantalla a un tercio y deja ver el pentagrama entero con sus tres filas
      de casillas.
    - Sigue en pie la palanca del punto anterior —enseñar solo la paleta que toca—, sin
      hacer por lo mismo: Diego quiere los tres renglones a la vista.

113. **Lo mismo en los cuatro tipos: el grado que se responde es siempre el de la
    FUNDAMENTAL** (25/9/2026, Diego: «no me convence que en la armonización de bajos se
    indique solo el grado del bajo. Me resulta confuso a mí, que espero poder indicar la
    fundamental del acorde, más les resultará a los estudiantes. Mejor indicar en todos
    los ejercicios lo mismo: tonalidad · función tonal · fundamental del acorde ·
    inversión»). **Deroga las decisiones 90 y 94.**

    Las cuatro filas que pide Diego son las cuatro que ya había; lo que cambia es la
    tercera. De arriba abajo (el orden es el de la decisión 106):

    | fila | qué recoge | quién la pone |
    |---|---|---|
    | Cifrado | la inversión **y la especie**: `6` tríada en primera, `6/5` séptima diatónica en primera, `6/5̸` la de dominante | el alumno, siempre |
    | Fundamental | el grado en **romano**, I … VII, V/V | el alumno, si se pide |
    | Función | T · S · D · DD | dada, pedida o sin fila |
    | Tonalidad | la que rige y dónde cambia | dada, pedida o sin fila (decisión 112) |

    - **Por qué la 90 se cae.** Aquella decisión cambió el análisis armónico por el
      entrenamiento de la regla de la octava: en la armonización de bajo la fila recogía el
      grado de la ESCALA que ocupa la nota del bajo (1 … 7). El precio es el que vio Diego:
      un alumno puede poner *6* sobre el 7.º grado por reflejo, sin saber que ha escrito un
      V6. Pedir la fundamental le obliga a leer la armonía, que es de lo que va la
      asignatura.
    - **Y se podía hacer porque ya se hacía.** La **armonización de soprano** pide la
      fundamental desde siempre, y allí el acorde también lo elige el alumno: la corrección
      juzga el grado **contra la cifra que él mismo ha puesto**, no contra un modelo
      (`cand(pares) = okCifra ? pares.filter(p => p.cifra === cifra) : pares`). La
      armonización de bajo era la única de las cuatro que no lo aprovechaba.
    - **El grado de la escala del bajo no desaparece: deja de ser una respuesta.** Vuelve a
      ser lo que es en los otros tres tipos, el circulito de la decisión 52 sobre la nota,
      con dos estados —`dado` · `oculto`— y la rampa de la decisión 91, que ahora significa
      «puestos en el fragmento 1, quitados en los demás» y vale en los cuatro tipos. Se
      descarta la quinta fila (Diego, preguntado: «solo el circulito»): habría sido un
      renglón más bajo el pentagrama y una paleta más en el móvil, justo después de la 112.
    - **Los dos sistemas de numeración se reparten el trabajo**, como en la escritura
      corriente: **arábigo en circulito** = grado de la escala que ocupa el bajo; **romano
      en la casilla** = fundamental del acorde. Pueden estar los dos a la vez sin
      confundirse.
    - **En el pivote**, la casilla se parte en dos romanos, uno por tonalidad, con la
      maquinaria que ya existía (decisiones 83, 95 y 106): en `A3-8-01` armonizando el
      bajo, `VI` de Do M sobre `II` de Sol M. Comprobado de punta a punta: 7 de 7.
    - **Lo que se simplifica.** Desaparecen `campoGrado`, `gradoDado` y `sinFilaGrado`;
      `gradoDe(ej, p)` devuelve `p.romano` y nada más; `estadoGrados` pasa de tres estados
      a dos; `pideGrado()` en `app.js` es ya solo `estado.pedirRomano`; y se va de
      `partitura.js` el pintado de la «casilla de grado escrita» de la decisión 94. El
      desplegable del configurador queda en dos opciones, sin «auto» ni «pedidos».
    - **Ojo con los enlaces ya repartidos.** Los de armonización de bajo cambian de
      significado: donde pedían el grado del bajo ahora piden la fundamental. `'pedido'` se
      lee como `'oculto'` —que es lo que aquellos enlaces dibujaban sobre el pentagrama,
      nada— y, si lo que se quiere es que no haya fila de grado, ahora se consigue
      desmarcando «pedir el grado», igual que en los otros tres tipos.
    - Comprobado en los cuatro tipos: paleta I … VII, enunciado «el grado de su
      fundamental», lista «Grados en este ejercicio» en romano, circulitos en armonización
      de bajo y análisis, ninguno en audición (el bajo no se ve) ni con `oculto`. Regresión
      en verde: 11 discrepancias de 273 notas, corrección 4 de 4 y 3 de 4, pivote 7 de 7.

114. **El doble sostenido y el doble bemol, y el fallo que escondían** (25/9/2026, Diego,
    eligiendo el punto 1 de «El transporte de tonalidad: lo que queda abierto»). El
    subconjunto de Bravura incrustado tenía **57 glifos** y no incluía 𝄪 (U+E263) ni 𝄫
    (U+E264). Sin esos dos dibujos, `transportarEntrada` descartaba cualquier tónica cuyas
    notas los pidieran, de modo que los topes que Diego había configurado para sus cursos
    —5 alteraciones en 1.º de Análisis / Fundamentos, 7 en 2.º— no llegaban hasta donde
    decían. Ahora el subconjunto tiene **59 glifos** (12 016 bytes en vez de 10 580) y el
    filtro deja pasar todo lo que sea **doble o menos**; el tope real pasa a ser el triple,
    que ninguna tonalidad del configurador produce.

    - **Debajo había un fallo de verdad**, y era mío, de la decisión 102.
      `intervaloEntreTonicas` calculaba los pasos de letra descendentes como `pasos - 7`.
      Está bien mientras las letras sean distintas, pero con **la misma letra** —do → do♭,
      la → la♭, mi → mi♭— `pasos` vale 0 y `0 - 7` metía una octava entera de más: la nota
      salía con **once alteraciones** y el tono entero se descartaba en silencio. Lo
      correcto son los pasos que FALTAN para la octava, en negativo: `-((7 - pasos) % 7)`,
      que para la misma letra da 0. Do♭ M era el caso más ruidoso, 48 de los 101 que
      quedaban.
    - **En el pentagrama** van los signos de verdad, que dibuja Bravura. `glifoAlt` y
      `anchoAlt` pasan de tres alteraciones a cinco, y el doble bemol necesita su medida
      propia: **1,65 espacios** —son dos bemoles pegados— frente a 0,9 del bemol simple.
      Sin ella la nota se le montaba encima.
    - **En el texto**, no. Los caracteres Unicode 𝄪 (U+1D12A) y 𝄫 (U+1D12B) no los tiene
      ninguna fuente de sistema y salían como un cuadradito; incrustarlos en Bravura para
      el texto tampoco valía, porque el 𝄪 ocupa 0,25 del cuadratín y el 𝄫 0,61, así que no
      hay un tamaño que les vaya bien a los dos. `ALT_TEXTO` escribe ahora **♯♯ y ♭♭**, dos
      signos sencillos que tiene cualquier fuente: «fa♯♯3», «si♭♭2».

    | tope de alteraciones | antes | ahora |
    |---|---|---|
    | 2 · 1.º de Armonía | 0 de 660 imposibles | 0 de 660 |
    | 3 · 2.º de Armonía | 1 de 924 | **0 de 924** |
    | 5 · 1.º de Análisis / Fundamentos | 51 de 1 452 (3,5 %) | **0 de 1 452** |
    | 7 · 2.º de Análisis / Fundamentos | 226 de 1 980 (11,4 %) | **0 de 1 980** |

    - Comprobado que el transporte sigue siendo correcto, no solo posible: en los **1 980**
      transportes del banco entero, **cada nota conserva su grado** en la tonalidad nueva
      (0 discrepancias), la alteración más alta que aparece es **doble** y salen las quince
      armaduras, de −7 a +7. En 125 de esos transportes hace falta una doble alteración.
    - Visto en pantalla: `A3-1-15` en **sol♯ menor** dibuja su fa𝄪 con los cinco sostenidos
      de la armadura.

115. **En el móvil, la partitura siempre a su tamaño natural** (25/9/2026, Diego: «si el
    fragmento tiene pocas notas, aparece muy grande y no puede verse bien; sería mejor
    mantener un tamaño algo más homogéneo independientemente del número de acordes, y
    mejor un tamaño que resulte adecuado para fragmentos largos»). El CSS del móvil tenía
    `svg.partitura { min-width: 560px }`, puesto con la decisión 99 pensando en que la
    partitura no se encogiera. Pero un SVG con `viewBox` y `height: auto` **se escala
    entero** al estirarlo: el fragmento corto no ocupaba más sitio, es que crecía.

    | fragmento | ancho natural | en pantalla (antes) | escala | ahora |
    |---|---|---|---|---|
    | `A3-1-01`, 3 notas | 317 px | **560 × 734 px** | **1,77** | 317 × 416 px · 1,00 |
    | `A3-7-03`, 4 notas | 553 px | 560 × 421 px | 1,01 | 553 × 416 px · 1,00 |
    | `A3-3-24`, 17 notas | 666 px | 666 × 416 px | 1,00 | 666 × 416 px · 1,00 |

    - 734 px de alto en una pantalla de 844: el fragmento de tres notas se comía la
      pantalla entera y había que desplazarse para ver las casillas. Ahora **una negra mide
      lo mismo tenga el fragmento 3 notas o 17**, y el alto es idéntico, 416 px.
    - El tamaño que queda es el de escala 1 —un espacio de pentagrama, 10 px—, que es
      justo «el adecuado para fragmentos largos» que pedía Diego: es el que ya tenían y el
      que la decisión 99 eligió para que las casillas siguieran siendo pulsables con el
      dedo. `max-width: none` se queda: el fragmento largo se desplaza en horizontal.
    - `margin: 0 auto` para que el corto quede centrado en su caja y no arrinconado a la
      izquierda, que en apaisado son 828 px de caja para 317 de música.
    - **El escritorio no se toca**: la regla vive dentro de la media query del móvil, y
      allí la partitura ya iba a escala 1.

116. **Una función que no es función: «—»** (26/9/2026, Diego: «hemos de incorporar la
    posibilidad de que un acorde pivote no tenga función tonal —por ejemplo, viniendo de
    Do Mayor, el III como acorde pivote con la menor»; preguntado si eso es propiedad del
    pivote o del grado, responde **«del grado»**). Hasta ahora todo grado tenía función:
    `I, III → T`, `II, IV → S`, `V, VII → D`, `VI → T o S`. El **III** pasa a no tener
    ninguna, y se ve con toda claridad donde Diego lo pone: viniendo de Do M, el acorde de
    mi es el III de Do y el **v natural** de la menor, y ninguna de las dos lecturas es
    una función tonal.

    - Por dentro es `'N'`; escrito, **—**. No vale `null`, que ya significa «sin
      responder», y hacían falta dos cosas distintas.
    - Se ofrece **solo cuando el ejercicio la pide**, como la DD: `FUNCIONES_EXTRA`.
      La tecla lleva el **0** (decisión 107: T = 1, S = 4, D = 5, DD = 2; «ninguna», 0).
    - **Un fallo de paso, y de los que se notan:** `funcionesDelEjercicio` armaba la paleta
      mirando cada nota en la tonalidad que rige, pero en el **pivote** la casilla está
      partida y la de arriba se lee en la tonalidad de PARTIDA (decisión 95). Con el III de
      pivote, la casilla pedía «—» y en la paleta no había ninguna tecla con la que ponerlo.
      Ahora, en los pivotes, también se miran las funciones de la tonalidad anterior.
    - **No mueve nada de lo que ya hay:** medido sobre el banco entero, el III **no aparece
      ni una vez**, ni como respuesta modelo ni como alternativa, en las dos voces de los
      132 fragmentos. El cambio solo afecta a lo que se escriba de A3-9 en adelante.
    - El **VI** se queda como está —T o S según prepare o resuelva—, que es la decisión 88
      y es de Diego. Aquí no se toca.
    - Probado de punta a punta: en `do3 mi3 | la2 mi2 | la2` con modulación a la menor
      desde la nota 2, la paleta sale `T S D —`, el pivote pide **— = D** y la corrección
      da funciones 5 de 5.

    **Queda abierto, y es lo de fondo:** en ese pivote la realización a cuatro voces
    escribe **sol♯**, porque en menor el V lleva sensible y el acorde se lee en la
    tonalidad de llegada. El acorde que suena es mi–sol♮–si, el **v natural**, que la
    aplicación todavía no sabe escribir: `vocesSuperiores` en menor da siempre la forma
    armónica. Mientras no exista ese v, un fragmento con el III de pivote sonará con sol♯
    ahí. La función ya se puede decir; la nota, no.

117. **La numeración del programa: 1 a 19 seguido, y el curso en el prefijo** (26/9/2026,
    Diego, dictando el programa entero). Las lecciones se numeran **del 1 al 19 de
    corrido** —no 1…9 en un curso y 1…10 en el otro—, y el prefijo dice de qué curso son:
    **`A3-1` … `A3-9`** para 1.º de Armonía y **`A4-10` … `A4-19`** para 2.º.

    - **Lo que estaba mal colocado.** «Modulación al V» es la **lección 10**, la primera de
      2.º, y en el banco estaba como `A3-8`, que es el sitio de «Otros usos del IV, IV6 y
      VI». Renumerada: `A3-8` → **`A4-10`**, y con ella los ocho identificadores
      (`A3-8-01` → `A4-10-01`). Quedan libres `A3-8` para la prolongación T – S – T y
      `A3-9` para la serie de sextas.
    - **Ordenar los códigos como texto ya no vale** en cuanto hay dos cifras: `A3-10` caía
      entre `A3-1` y `A3-2`. `Banco.lecciones` ordena ahora por **curso y número, como
      números** (`comparaLecciones`). Se arregla en el código y no rellenando los códigos
      con ceros: el dato se queda legible y el apaño vive en un solo sitio.
    - **La fórmula T – S – T, desactivada hasta la lección 8.** El programa lo dice desde el
      21/9 —«esquema S – D – T» en las lecciones 1 a 7, «esquema T – S – T» a partir de la
      8— pero en el banco **ninguno** de los 132 fragmentos llevaba el campo `formulaTST`, y
      al faltar vale *activada*: un alumno de A3-1 podía contestar I – IV – I y se le daba
      por bueno. Ahora las lecciones 1 a 7 lo llevan en `false` (124 fragmentos) y de la 8
      en adelante queda activada (8).
    - **No invalida nada de lo que hay:** comprobados los **889 enlaces** de las respuestas
      modelo del banco, en las dos voces, **ninguno** usa una subdominante que vuelva a la
      tónica. El cambio cierra una puerta que estaba abierta, no corrige ningún fragmento.

    El programa completo, tal como lo dictó Diego, está en
    `claude/Armonia-programa-de-lecciones.md`.

118. **La lección A4-11, «Modulación al relativo mayor»: el banco pasa a 140 fragmentos**
    (26/9/2026). Diego importó ocho fragmentos nuevos —bajo y soprano, todos en la menor
    con inflexión a Do mayor— y esa copia, la de su navegador, era la **única** que los
    tenía. Fundido: sus ocho `A3-9` pasan a **`A4-11-01` … `A4-11-08`**, que es el sitio que
    les da el programa (lección 11, «La modulación al relativo, uso de los acordes III y
    VI»). Los otros 132 de su archivo eran idénticos a los de aquí, así que la fusión no
    tuvo que decidir nada: se conservan los míos —ya renumerados y con `formulaTST`— y se
    le añaden sus ocho, recalculados.

    - **La lista de acordes de la lección venía mal.** Los ocho llevaban
      `leccionAcordes` de A3-2 —seis acordes: `I|53 I|6 V|53 V|7+ V|6 VII|6`—, no la de la
      lección. Con seis acordes, **seis de los ocho** tenían notas sin cifra posible. Con
      los **23 acumulados** que hereda de A4-10, cinco de ellos quedan limpios de golpe: lo
      que faltaba eran el IV, el II, el VI y el 6/4, no música rara.
    - **Tres necesitaban la etiqueta de modulación.** El sol♮ del modo menor solo tiene
      acorde como dominante del relativo: donde aparece, hay que rotular. Puestas donde el
      pivote es de verdad común a las dos tonalidades (la última nota que todavía admite un
      acorde de las dos): `A4-11-02` nota 1 → Do M y nota 3 → la m; `A4-11-05` igual;
      `A4-11-06`, notas 3 y 12 → Do M y notas 7 y 16 → la m (dos inflexiones, y el pivote
      de vuelta es el la = VI de Do M = i de la menor). Con eso, **cero avisos** en los
      ocho. En el banco ya están; conviene ponerlas también en el `.mscz`, como texto de
      pauta sobre esa nota, para que una reimportación no las pierda.
    - **El III todavía NO entra en la lista de la lección, y no por descuido.** Probado:
      al añadir `III|53` el motor lo construye con la **menor melódica** y sale
      **do–mi–sol♯**, el III aumentado. No es una rareza de laboratorio: en `A4-11-01`,
      melodía, nota 3 (sol♯4) el III aumentado se comió las respuestas del V y dejó el
      compás leído como III – II. La decisión 116 ya dio al III su función «—»; falta que
      `bajoDe`/`vocesSuperiores` lo obliguen a la forma natural —do–mi–sol♮— como ya hacen
      con el bajo del 7.º grado. Hasta entonces, el III se queda fuera del vocabulario y
      **ningún fragmento de A4-11 lo necesita**.
    - **Comprobado:** 140 fragmentos, 0 etiquetas desfasadas, **0 acordes modelo fuera de
      su lección**, **1 053 enlaces** de las respuestas modelo aceptados por el motor, 0
      incoherencias. Sigue habiendo un solo aviso en todo el banco, y es de antes:
      `A3-4-04`, cuya melodía acaba en el 6.º grado (re en Fa mayor) y pediría el VI, que en
      la lección 4 aún no existe.

119. **Por qué falla, y no solo qué falla: la sintaxis explicada también en los bajos**
    (26/9/2026, Diego: «tiene que ser algo útil al alumno, relacionado con la sintaxis y el
    uso de esquemas de acordes, y no tanto que has puesto el II y aquí tocaba el V»). La
    aplicación nunca dice «tocaba el V» —admite cualquier armonización correcta y el modelo
    solo se enseña como referencia—, pero en la armonización de bajo lo único que decía
    cuando el alumno se equivocaba era **«(falla la cifra)»**, que no enseña nada. Ahora da
    el motivo, y el motivo es de sintaxis.

    - **La comprobación del enlace, también en el bajo.** `Reglas.enlaceAlumno` ya sabía
      decir «la subdominante (II) no vuelve a la tónica: va a la dominante», «la sensible
      en el bajo ha de subir a la tónica», «la séptima en el bajo ha de bajar de grado»,
      «el 6/4 cadencial resuelve en V sobre el mismo bajo», «no se vuelve de la dominante a
      la subdominante», «la dominante de la dominante resuelve en la dominante»… pero solo
      se llamaba en la armonización de melodía. Ahora se llama en las dos.
    - **Dos fallos que lo impedían**, los dos por dar por sentado que la nota del ejercicio
      es la de la melodía:
      · `enlaceValido` comparaba esa nota con el bajo del acorde para buscar octavas y
        quintas seguidas. En un bajo dado, esa nota **es** el bajo, así que daba octavas en
        todos los enlaces: **280 de los 531** del modelo salían rechazados. Ahora, si no se
        conoce la melodía, esa comprobación no se hace (la conducción de voces ya la audita
        la realización a cuatro voces).
      · `candidatosSoprano` descartaba por doblado —la séptima, la sensible, la tercera de
        una tríada mayor— cuando la nota dada coincide con el bajo del acorde. Con un bajo
        dado coinciden siempre, de modo que el **I6, el VII6 y el V4/2 no se encontraban** y
        el enlace se saltaba en silencio. Ahora, con la nota en el bajo, esas reglas no se
        aplican; y además el acorde ha de tener **esa** nota en el bajo, no solo contenerla.
    - **El pivote tiene dos lecturas, también para el enlace.** El acorde que estrena el
      tono nuevo suena también en el anterior. El do que abre Sol mayor es su IV, y llegar
      ahí desde la dominante de Do no es volver de la dominante a la subdominante: es
      resolverla. El enlace vale si es correcto en cualquiera de las dos lecturas, igual
      que la función en la decisión 116. Con esto quedó bien `A4-10-08`.
    - **Y por qué no vale la cifra** (`porQueCifra`, `js/app.js`), que es el caso
      frecuente, porque el alumno suele escribir algo que ni siquiera está entre las
      admisibles. Tres respuestas posibles, en este orden, y si ninguna encaja no se
      inventa nada: la cifra **no da ningún acorde** sobre esa nota en esa tonalidad; el
      acorde existe pero **no entra en esta lección**; o es de la lección y la que no anda
      es la **sucesión**, con el acorde de antes o con el de después —y entonces se dice
      con las palabras de la regla—. El final tiene la suya: «el fragmento acaba en
      cadencia o en semicadencia: el último acorde ha de ser la tónica o la dominante, en
      estado fundamental».
    - **No hace falta pedir el grado.** En un bajo dado, la cifra y la nota ya determinan
      el acorde, así que el grado con el que se juzga la sintaxis (`romanoReal`) sale solo.
    - **Comprobado:** simulada la corrección de la respuesta modelo en los **502
      ejercicios** que salen de los 140 fragmentos por los cuatro tipos, **un solo fallo**,
      y es el de siempre: `A3-4-04`, cuya melodía acaba en el 6.º grado. De todas las
      parejas de admisibles del banco, solo **23 combinaciones** rompen la sintaxis: el
      cambio casi nunca convierte en error algo que antes se daba por bueno; lo que hace es
      explicar.
    - Dos respuestas modelo corregidas de paso: `A4-11-07` y `A4-11-08`, nota 3. El motor
      prefería el II4/3 sobre el la del pivote, viniendo de la dominante de la menor; lo
      natural es el **la–do–mi** (I de la menor = VI de Do mayor), que ahora va primero.

120. **La soprano de la realización acaba en la tónica siempre que se puede** (26/9/2026,
    Diego). El último acorde de un bajo que cierra en cadencia es la **posición de
    octava**: la tónica arriba. La tercera deja la cadencia abierta y la quinta, más aún.
    La preferencia ya existía pero era floja —12 puntos frente a la tercera, 25 frente a la
    quinta, cuando mover una voz cuesta un punto por semitono—, así que la comodidad de
    conducción se la llevaba por delante en **7 de los 107** fragmentos de bajo del banco.
    Ahora son 45 y 90: la tónica gana a cualquier ahorro de movimiento y sigue muy por
    debajo de las paralelas (120), que no se admiten nunca por acabar mejor.

    - **Con una excepción, que es la que hacía falta:** el **unísono** en el acorde final
      pasa a costar 60. Sin eso, `A3-7-03` y `A3-7-12` cerraban `la2 · do4 la4 la4`, con
      el contralto y la soprano en la misma nota, solo para poner la tónica arriba. Ahora
      cierran `la2 · do4 mi4 la4`, el acorde completo y con la tónica en la soprano.
    - El acorde **incompleto** sí se admite: `A3-7-09` acaba `do3 · do4 mi4 do5`, sin la
      quinta, que es la resolución de manual del V6/5 y no un defecto.
    - **Comprobado:** los **107** fragmentos de bajo que acaban en el I en estado
      fundamental acaban ahora con la tónica en la soprano (antes, 100). Cero paralelas en
      todo el banco; en el corpus, cero paralelas en las tres posiciones iniciales, cero
      séptimas mal resueltas y cero sensibles dobladas. El salto de la soprano al acorde
      final sube de 1,16 a 1,21 semitonos de media: la línea sigue andando por grados.
    - Los 19 fragmentos que acaban en **semicadencia** no se tocan: ahí no hay tónica que
      poner.

121. **La explicación hablada de los errores** (26/9/2026, Diego). Al corregir, el
    ordenador puede **leer en voz alta** por qué falla cada nota. Lo hace el sintetizador
    del propio navegador (`js/voz.js`, Web Speech API): gratis, sin conexión, sin clave y
    sin servidor, con las voces en español que el alumno ya tiene en su Mac, su iPad, su
    móvil o su PC. Funciona igual en GitHub Pages que abriendo el archivo.

    - **No hay ningún modelo de lenguaje detrás, y es a propósito.** El motor ya sabe por
      qué falla cada nota —qué función sigue a cuál, cómo resuelven la sensible, la
      séptima y el 6/4 cadencial (decisión 119)—, y eso es más exacto que cualquier
      redacción improvisada. Además, un modelo exigiría una clave de API y un servidor, y
      en una página estática la clave quedaría a la vista de cualquier alumno.
    - **Qué lee:** cuántas notas están bien; si el cambio de tonalidad está mal marcado;
      nota por nota, el motivo —el de la sintaxis, no «tocaba el V»—; y los avisos de
      conducción de voces. Hasta cinco notas y tres avisos, y luego «y N más», para que no
      se haga interminable. **No lee la respuesta modelo**: cantarle la solución mientras
      todavía puede reintentarlo sería contraproducente; el modelo lo tiene en pantalla
      cuando pulsa «Ver la solución».
    - **Lo que se dice no es lo que se escribe.** `Voz.comoSuena` traduce: «sol♯3» → «sol
      sostenido» (la octava se calla), «II» → «segundo grado», «V/V» → «dominante de la
      dominante», «6/5̸» → «seis cinco tachado», «6/4» → «seis cuatro», «+6» → «más seis»,
      «—» → «en estado fundamental». Los nombres de las cifras habladas están en una tabla
      al principio de `js/voz.js` y se cambian ahí en una línea.
    - **Cuidados:** la voz se elige en español (es-ES primero, y de preferencia una
      instalada en el aparato; si no se elige, el sistema lee el español con acento
      inglés); la lista de voces llega tarde, así que se escucha `voiceschanged`; Chrome
      corta las frases largas a los ~15 segundos, así que el texto se parte en frases y se
      encolan varias; y el instrumento se para antes de hablar, para que no se pisen (Esc
      y «■ Parar» detienen las dos cosas).
    - **La casilla «leer los errores»** aparece solo si el navegador tiene sintetizador, se
      recuerda entre sesiones y **no se enciende sola**: en el iPhone y en el iPad la voz
      solo arranca después de que el alumno toque algo, y empezar a hablar sin que nadie lo
      haya pedido asusta más que ayuda. Con la casilla apagada sigue estando el botón
      **«▶ Leer los errores»** en el recuadro de la corrección, que además detiene la
      lectura si se vuelve a pulsar.

122. **El esquema de lo que ha escrito el alumno, y el nombre de su cadencia**
    (26/9/2026, Diego). Al corregir, dos datos más: la **cadena de funciones** de SU
    armonización —`T – S – D – T`, que es como se ve de un vistazo si la sintaxis anda— y
    el **nombre de la cadencia** con la que cierra. Es un espejo, no la solución: el
    esquema del modelo no se enseña, porque eso sería cantársela.

    - **Los acordes de dos funciones se leen por el contexto.** El VI es tónica o
      subdominante (decisión 88): en la cadena sale **S** si va a una dominante y **T** si
      viene de ella. El 6/4 cadencial sale **D**, que es lo que es.
    - **Una barra donde cambia el tono.** En un fragmento que modula, las funciones de
      después no son del mismo tono que las de antes, y sin la marca el esquema engaña:
      `T – D – T | D – T – D – T | S – D – T…`
    - **Los nombres de cadencia** salen de los dos últimos acordes: *cadencia auténtica*
      (V o V7 en estado fundamental → I), *auténtica con VII6*, *cadencia plagal*,
      *semicadencia*, *semicadencia frigia* (IV6 → V en menor), *cadencia rota* (dominante
      → VI o IV6), y, cuando no es ninguna cosa de esas, una descripción sin nombre:
      «acaba en la tónica, con la dominante invertida» o «acaba en la tónica en primera
      inversión».
    - **Medido sobre los 126 fragmentos de bajo del banco**, con su respuesta modelo: 89
      cadencias auténticas, 18 que acaban en la tónica con la dominante invertida y 10 en
      el I6 —las dos cosas son de A3-2 y A3-3, donde las inversiones del V y del V7 son
      justamente la lección—, 8 semicadencias y **una semicadencia frigia**, `A3-6-11`
      (IV6 – V en sol menor), que ya estaba en el banco sin saberlo. Ninguno se queda sin
      nombre.
    - La voz (decisión 121) lo lee también, con las funciones dichas enteras.

123. **La tónica final puede ir en primera inversión** (26/9/2026, Diego). En la
    armonización de soprano, la última nota admitía solo el estado fundamental, y eso
    dejaba fuera un final perfectamente escribible: el **I6**. Ahora la nota final admite
    **I 5/3 y I 6** —la cadencia auténtica imperfecta por inversión, que es lo que quiere
    un fragmento que no cierra del todo—, y la dominante de una semicadencia sigue
    admitiendo solo el estado fundamental. La **respuesta modelo no cambia**: el estado
    fundamental lleva un pequeño recargo a favor, de modo que el I6 queda admitido pero
    nunca es el modelo. El acorde inicial ya admitía las dos cosas.

124. **Los acordes de la lección, siempre a mano y plegados** (26/9/2026, Diego). La
    rejilla de acordes por función tonal —la que decide qué acordes autoriza una
    lección— solo se veía en la armonización de soprano, y sin embargo gobierna los dos
    tipos de ejercicio: es el inventario que el alumno ve («En este ejercicio entran») y
    lo que la corrección admite. Ahora está **siempre**, dentro de un plegable
    «Acordes de la lección» que muestra en el rótulo cuántos hay marcados, y se abre solo
    cuando el ejercicio es de soprano.

    - **Faltaban las cuatro inversiones del IV7.** El catálogo tenía las del II7
      (`II|7`, `II|65`, `II|43`, `II|42`) pero del IV solo el 5/3 y el 6. Al revisar un
      fragmento de A3-7, los cuatro acordes de IV7 que el banco sí guarda no tenían
      casilla donde marcarse — y «Dar a esta lección el repertorio de arriba» los habría
      borrado sin avisar. Añadidos `IV|7`, `IV|65`, `IV|43` y `IV|42`, desmarcados por
      defecto, con su nota sobre qué grado del bajo lleva cada inversión.

125. **El esquema de funciones lo firma el mismo juez que la partitura** (26/9/2026,
    Diego). La cadena de funciones que se muestra al corregir (decisión 122) se calculaba
    con una regla propia, escrita en `js/app.js`: subdominante solo si el acorde siguiente
    era dominante. Con eso, el **VI que va a otra subdominante** —I – VI – II – V, que es
    el caso corriente— salía como **tónica**, en contra del criterio de Diego (decisión
    88: subdominante es toda sonoridad que prepara la dominante, aunque entre medias haya
    otra), y además **el esquema podía contradecir a las etiquetas escritas bajo las notas
    del propio fragmento**, que sí salen de `Teoria.funcionDe`. Ahora la cadena llama a
    `Teoria.funcionDe` con el acorde que el alumno ha escrito y sus dos vecinos: un solo
    juez para la partitura, el motor y el esquema. Comprobado: I – VI – II – V – I da
    `T – S – S – D – T`, y la cadencia rota V7 – VI sigue dando `T – D – T`.

126. **En un reintento se puede tocar todo, también lo acertado** (26/9/2026, Diego).
    Al pulsar «Corregir los errores», las casillas acertadas quedaban **fijas** y solo se
    podían editar las erróneas. Eso dejaba callejones sin salida: una nota tiene dos
    casillas —fundamental y cifrado— y a veces el error de una **solo se arregla tocando
    la otra**. Con la fundamental acertada y el cifrado mal, no había manera de escribir
    un cifrado que pertenece a otra fundamental. Ahora **nada se bloquea**: el verde dice
    «esto ya estaba bien», no «esto no se toca», y el alumno puede cambiar cualquier
    casilla, la tonalidad del pivote incluida, antes de volver a corregir.

    - En el estado interno, `bloqueadas` pasa a llamarse `acertadas`, que es lo que
      siempre fue; las casillas acertadas se pintan en verde pero sin la clase `fija`,
      de modo que conservan el cursor y el foco.
    - La navegación automática no cambia de criterio: al avanzar sigue saltando a lo que
      **no** está acertado, para que el camino corto lleve a los errores.
    - El aviso pasa a decirlo: «En verde, lo que ya estaba bien; en rojo, lo que hay que
      cambiar. Puedes tocar cualquier casilla —también las verdes».

127. **La ficha se mide en compases, no en número de ejercicios** (26/9/2026, Diego).
    Pedir «ocho fragmentos» reparte mal el trabajo: uno de ocho compases da la faena de
    tres de tres. Ahora el filtro puede llevar `compases: [min, max]` —un presupuesto de
    compases para toda la ficha— y `Banco.elegir` va tomando fragmentos barajados hasta
    llegar al mínimo sin pasarse del máximo; el que no quepa se salta y prueba con el
    siguiente. Así entran más fragmentos si son cortos y menos si son largos, y la ficha
    dura lo mismo.

    - `n` deja de mandar y queda como **tope** de ejercicios, por si el presupuesto diera
      para una lista interminable de fragmentos de dos compases.
    - Sin `compases` en el filtro, todo sigue como antes: los `n` primeros.
    - El configurador pide el rango en dos casillas, «Compases por ficha, de … a …».
      Con el mínimo en 0 se desactiva y vuelve a mandar el número de ejercicios.
    - Los compases de un fragmento los da su etiqueta; si faltara, se cuentan las voces
      escritas (`Banco.compasesDe`).
    - Tamaños de las hojas de tema: análisis 20–26 compases; audición, armonización de
      bajo y de soprano, 14–18. En las lecciones de cuatro compases eso son seis
      fragmentos de análisis y cuatro o cinco de los demás.

128. **Lo impreso no lleva la dirección del ejercicio, sino un código** (26/9/2026,
    Diego). Los códigos QR del cuadernillo apuntan todos a `f.html#<código>` —por
    ejemplo `f.html#a34-cifrar`—, y es esa página la que traduce el código y manda al
    alumno a donde toque. Nace de dos preguntas suyas seguidas: si los QR se leerán bien
    en papel, y si las direcciones seguirán valiendo cuando cambie la aplicación.

    - **El papel no se corrige.** Con la dirección larga metida en el QR, cualquier
      cambio en el filtro, en el código de una lección o en la dirección de un ejercicio
      de fuera dejaba muertas las hojas repartidas. Ahora lo que cambia es `f.html`.
    - **Y se lee mejor.** La dirección pasa de 233 caracteres a 52: el símbolo baja de la
      versión 16 —81 módulos— a la 6 —41—, de modo que a 22 mm el módulo mide 0,49 mm en
      vez de 0,235. Simulando la impresión con 0,25 mm de ganancia de tinta, el QR viejo
      deja de leerse y el nuevo se lee sin problema.
    - `f.html` lleva tres tablas: las lecciones por su código corto (`a34` → `A3-4`), los
      cuatro tipos de ejercicio con su página y su presupuesto de compases, y las
      direcciones de los ejercicios de musictheory.net. **Un código ya impreso no se
      borra nunca**; si algo cambia de sitio, se cambia su destino.
    - Un código desconocido no deja una pantalla en blanco: la página lo dice y ofrece la
      portada.
    - El tamaño de la ficha en compases (decisión 127) pasa a vivir en `f.html` para las
      fichas impresas; el configurador lo sigue teniendo para las que genera Diego.

129. **Tres reglas más de conducción, y el cierre conclusivo del todo** (27/9/2026,
    Diego). Nacen de un fragmento que le salió mal al motor y que él describió como
    «desastrosa»: la soprano llegaba a la séptima por salto, saltaba una quinta sin
    compensarla y remataba con una séptima ascendente. Las tres primeras reglas viven en
    `costeTransicion` y en `Realizacion.auditar`; la cuarta amplía la decisión 120.

    - **La séptima se prepara, o se alcanza por grado conjunto; nunca por salto directo.**
      Lo ideal es que la nota venga ya sonando en el acorde anterior —se oye entonces como
      un retardo—; en su defecto, que se llegue a ella por segunda. *Excepción, la que
      hacen los tratados:* la séptima menor de la dominante, que el oído da por conocida.
      Sin esa excepción, `II6/5 – V7` no tiene solución a cuatro voces.
    - **La novena va por encima de la sensible.** En el acorde de novena la tercera —la
      sensible— ha de sonar **debajo** de la novena; al revés chocan en segunda con la
      sensible arriba y esa nota pierde su tendencia. La excepción es que la novena venga
      preparada del acorde anterior, y eso se mira en el enlace, no en la disposición.
    - **El salto grande se compensa.** Una voz que salta una quinta o más ha de volver
      después por grado conjunto —o por tercera— **en sentido contrario**. La séptima
      melódica no se admite en ningún caso. El coste del salto crece de prisa a partir de
      la cuarta, y la pauta avisa del salto sin compensar nombrando la voz y las dos notas.
      Solo se miran las tres voces superiores: el bajo lo da el fragmento.
    - **El cierre conclusivo, ampliado (decisión 120).** «Se ha de tender, si es posible, a
      terminar la melodía de la soprano sobre la tónica y, en su defecto, sobre la 3.ª del
      acorde de tónica.» Así que la quinta arriba deja de ser una opción cómoda: pasa de 90
      a **110** puntos, y la tercera baja de 45 a **30**, que es lo que significa «en su
      defecto». Y la regla vale ahora para **cualquier inversión** del acorde de tónica, no
      solo la fundamental: lo conclusivo es la nota con que acaba la melodía, no el bajo.
      Los tres números siguen por debajo de las paralelas (120), que no se admiten nunca
      por acabar mejor.

    - **Comprobado**, banco entero (126 fragmentos × 3 posiciones iniciales = 378
      realizaciones del propio motor, que es lo que el alumno ve en el modo Análisis):
      las que incumplen algo de la pauta bajan de **47 a 28**; los cierres sobre la quinta,
      de **11 a 0** (319 sobre la tónica, 32 sobre la tercera). En el corpus, cero séptimas
      mal resueltas, cero sensibles dobladas, ninguna abertura mayor de octava y los 105
      finales sobre la tónica. Los 59 prototipos de los cuadros impresos siguen pasando la
      pauta.

130. **Las tres tintas de las funciones tonales** (27/9/2026, Diego). Tres funciones, tres
    tintas, **y la tónica lleva la suya**:

        T  azul pizarra  #33588C      S  ciruela  #7A4E7D      D  oro  #8F6A0E

    - **Por qué la tónica va marcada.** Se probó dejarla sin marca —el reposo como
      ausencia— y se cae por dos sitios. Musicalmente, en un lenguaje de tensión y
      relajación la relajación es un estado, no la falta de uno. Y técnicamente, «sin
      marca» ya estaba ocupado: el III **no tiene función tonal** (decisión 116) y se
      escribe «—». Con la tónica sin tinta, tónica y «ninguna función» se dirían igual.
      **El III es el que no lleva banda**, y esa ausencia ahora significa una sola cosa.
    - **Por qué estas tres.** El verde del acierto (145°) y el carmín del error (3°) son de
      la CORRECCIÓN y no se tocan. Antes la dominante era una terracota a **12°** del
      carmín —una dominante se leía como un fallo— y la subdominante un verde oliva a
      3,52:1 de contraste, por debajo del mínimo de 4,5. Ahora la más cercana a la
      corrección es el oro, a 40° del carmín, y los contrastes son 6,89 · 6,26 · 4,75:1.
      Entre sí, la pareja más próxima queda a 81°.
    - **La dosis: el color es una anotación, no un relleno.** La casilla se queda neutra y
      el color vive en la LETRA y en una BANDA FINA debajo (`.banda-fun` en la partitura,
      `border-bottom` de 3 px en las teclas). Teñir la casilla entera era lo que daba el
      aire de pegatina, y le quitaba a la corrección el único sitio donde puede hablar sin
      competir. La casilla **dada** también pasa a ser neutra: que venga resuelta lo dice
      el borde entero, no un relleno ámbar encima de la tinta que hay que leer.
    - **Cómo crece con el cromatismo, que es lo que había que dejar resuelto antes de que
      llegue: no se añaden tintas, se añade TRAZO.** Una V/V es una dominante y una
      napolitana una subdominante, pero **de otro tono**, no del tono en que se está; así
      que llevan la tinta de su familia con la **banda partida**. El alumno ve de qué
      familia es antes de saber cómo se llama, y dar de alta un grado en
      `Teoria.SECUNDARIAS` no estrena color. Se descartó distinguirlas bajando la
      intensidad de la misma tinta: una tecla más pálida ya significa otra cosa aquí
      —`.tecla:disabled` va al 45 % de opacidad— y se leería como «no disponible» en vez
      de «prestada de otro tono».
    - El **VI** conserva las dos funciones: media banda de tónica y media de subdominante.
    - **Comprobado** con los estilos ya calculados en el navegador: I azul, II y IV
      ciruela, V y VII oro, III sin banda y con la letra en tinta, VI con la banda partida
      en dos mitades, y la DD con la banda discontinua en oro. Ningún error de consola.

131. **La cabecera de la aplicación, y dos colores con dos oficios** (27/9/2026, Diego).
    La pantalla pasa a tener **carrocería**: una barra en negro ciruela `#241630` con el
    nombre y los tres destinos, y debajo una banda a sangre en **morado eléctrico
    `#B026FF`** que dice en qué estás y por dónde vas. El contenido se centra dentro de
    `.envoltorio`; las dos franjas van de borde a borde. Es lo que separa una aplicación de
    un documento: el documento empieza en su título, la aplicación tiene cabecera.

    - **De dónde sale.** De mirar Auralia, que es adonde apunta la hoja de ruta. Su color
      fuerte **no está repartido**: hay una barra casi negra, UNA banda saturada que
      identifica la sección y, debajo, todo neutro. La sensación de eficiencia viene de que
      el color es escaso, saturado y está en un solo sitio.
    - **Por qué un color CLARO y con el texto según toque.** El verde de Auralia es
      `#89E334`: 76 % de saturación y **55 % de luminosidad**. Los primeros candidatos que
      se probaron rondaban el 40 % de luminosidad —colores oscuros— y por eso sonaban
      apagados. Sobre su verde el blanco da 1,60:1 y la tinta 11,80:1: por eso su rótulo va
      en oscuro. El `#B026FF` cae del otro lado (blanco 4,60:1) y lleva el texto en blanco.
    - **Por qué la barra es negro CIRUELA y no un grafito neutro.** Con la barra `#111419`
      el salto de luminancia con la banda era de **2,78:1** —dos bloques oscuros pegados,
      sin jerarquía— cuando en Auralia ese salto es de 10,15:1. El problema no era solo la
      luminancia: un gris azulado neutro y un magenta saturado no se conocen de nada. El
      `#241630` está a 272° de tono, la familia del morado, así que la banda parece **salir
      de** la barra en vez de aterrizar encima. Por lo mismo, el fondo general se tiñe a
      `#faf8fc`: si la cabecera es de la familia y el fondo no, el problema cambia de sitio.
    - **Dos colores, dos oficios.** `--marca` (el morado) es identidad y llamada a la
      acción: la banda, la pestaña en la que estás y el botón «Corregir». Nada más.
      `--acento` (el negro ciruela) son los estados de TRABAJO: la casilla que se está
      rellenando, la posición elegida, las casillas de verificación, el foco del teclado.
      Hay un motivo medido además del de jerarquía: sobre papel blanco el morado da 4,60:1
      y el ciruela 17,04:1, y el contorno de la casilla activa —que se mueve con cada
      nota— en morado quedaría flojo. El verde del acierto y el carmín del error no los
      toca ninguno de los dos.
    - **Qué transmite, dicho sin adornos.** Un magenta violeta saturado es el color del
      neón y del directo —el morado de Twitch es `#9146FF`—, así que el alumnado de 14 a 18
      lo lee como territorio propio, que es exactamente el encargo: que la puerta de
      entrada atraiga en vez de aburrir. A cambio, lee más a producto personal que a
      herramienta institucional y envejecerá antes que un neutro. Se asume, y **vive en una
      sola variable**: cambiarlo es una línea. Más adelante se podrá elegir entre varios.
    - **El sepia que quedaba escondido.** Cambiar `--acento` no bastó: había marrones
      ESCRITOS A MANO que no salían de ninguna variable y por eso sobrevivieron. Eran tres
      focos: el viejo `rgba(122, 74, 31, …)` —entre otros sitios, en el recuadro de la
      paleta activa, que en el móvil es lo más visible de la pantalla—; un ocre
      `rgba(160, 120, 60, …)` repartido por los plegables del configurador; y unos beiges
      que estaban puestos **de reserva** de variables que no existen (`var(--borde,
      #d8d0c4)`, `var(--fondo-suave, #faf7f2)`), de modo que la reserva era justo lo que se
      veía. Todos pasan a la familia ciruela o a `var(--linea)`. El semáforo del
      configurador conserva sus luces —verde, ámbar y rojo son ahí el significado— pero
      pierde los fondos crema.
    - **Comprobado** en las cuatro pantallas reales —alumno, estructuras, cifrados y
      configurador— y en el móvil apaisado: ningún error de consola, la corrección sigue
      marcando bien y mal, los atajos responden y la anchura de la partitura no varía.

132. **Las tres funciones, en color plano; la corrección, por forma** (28/9/2026, Diego).
    Sustituye a la decisión 130.

        T  azul #0B5CD5        S  rojo #D62828        D  amarillo #F2C200

    - **De dónde salen.** De Kandinsky, en *De lo espiritual en el arte*: el azul es un
      movimiento hacia dentro, profundo y quieto —lo emparenta con los instrumentos
      graves—; el amarillo, uno hacia fuera, agudo y punzante, próximo a una trompeta
      estridente; el rojo, una fuerza firme que se sostiene sin dispersarse. Llevado a la
      armonía: azul el reposo (tónica), amarillo lo que empuja y necesita resolver
      (dominante) y rojo la fuerza intermedia que prepara (subdominante). Nótese que
      invierte la atribución intuitiva: el amarillo va a la dominante, no a la subdominante.
    - **Por qué en BLOQUE y no en anotación fina.** El amarillo saturado da **1,85:1** sobre
      blanco: como letra es ilegible. Con colores vibrantes la dosis se invierte —se pinta
      el bloque y la letra va en el contraste que le toque, blanco sobre azul y rojo, tinta
      sobre amarillo—, que es además el color plano que se buscaba.
    - **La rueda estaba llena, y por eso cede la corrección.** Reservando ±30° alrededor de
      cada color con significado, el carmín del error ocupaba 333°–33°, el verde del
      acierto 115°–175° y el morado de la banda 248°–308°: quedaban tres tramos sueltos y
      **no caben tres colores vibrantes bien separados**. No es cuestión de gusto, es
      aritmética. Así que la **corrección deja de usar relleno**: pasa a contorno de 3 px
      más un símbolo ✓ / ✗ en la esquina (`marcaCorreccion`, en `partitura.js`). Con eso se
      liberan el verde y el rojo, y además la corrección deja de depender del color: se lee
      en escala de grises y con cualquier daltonismo.
    - **Cómo crece: no se añaden tonos, se añade TRATAMIENTO**, y el tratamiento significa
      lo mismo en las tres familias. **Pleno** = la función diatónica del tono. **Hueco**
      (contorno grueso, sin relleno) = la función **de otro tono**: la DD y las V/x que
      vengan. **Rayado** = la función **alterada**: préstamos modales, napolitana, sexta
      aumentada. **Sin nada** = sin función tonal (el III). Se descartó distinguirlas por
      intensidad: una superficie más pálida ya significa «no disponible» en esta interfaz.
    - El **VI** sigue partido, mitad tónica y mitad subdominante.

133. **Sobre el color, la letra va en blanco; y la cabecera es la misma en las cuatro
    ventanas** (28/9/2026, Diego).
    - **La avería que lo destapó.** Un `:root` de más al final de `css/estilo.css` —resto
      de las pruebas de escala tonal— redefinía `--marca-texto` con el morado oscuro
      `#7B00C2`. Esa variable es *la tinta de lo que va sobre el morado*: el título de la
      banda, su selector, «Cerrar» y el botón «Comprobar» salían en morado oscuro sobre
      morado eléctrico, en las cuatro ventanas. Se elimina esa redefinición: sobre el
      morado, la letra es **siempre blanca**.
    - **La misma banda en las cuatro ventanas.** Barra en negro ciruela con el logotipo en
      la esquina y la banda en morado eléctrico debajo, con idéntico comportamiento en la
      pantalla del alumno, las dos de ayuda y el configurador. Lo que se salía eran los
      mandos que cada ventana de ayuda se había estilado por su cuenta —rótulos en gris de
      documento sobre el morado, segmentos blancos— y el paso del ratón, que devolvía letra
      oscura. Regla única: **sobre el morado, todo blanco**; lo que se enciende o está
      elegido se va al **negro ciruela**, que es el otro color de la casa.
    - **Los botones, rellenos.** Un botón de contorno claro con letra oscura no se lee como
      botón: parece un rótulo. Todo lo que sea pulsar va relleno en negro ciruela con la
      letra en blanco, y al pasar por encima se enciende en el morado. El morado queda para
      la **acción principal** («Comprobar», «Igualar») y para lo **elegido** (en su versión
      apagada). Quedan fuera, a propósito: las **teclas** de las paletas y del cuadro de
      cifrados —no son acciones, son símbolos musicales, y las de función llevan el color de
      su función (decisión 132)— y los **▶ dibujados dentro de la partitura**, que
      pertenecen al pentagrama. Desaparece la clase `boton-lleno`: ya no hace falta pedir
      lo que es la norma.

134. **Ajustes de la pantalla del alumno** (28/9/2026, Diego).
    - **Fuera el renglón «Tonalidad»** del recuadro de referencia: la tonalidad la dice el
      cifrado del ejercicio o la pone el alumno en la fila de tonalidades, según se marque
      en el configurador; tenerla además escrita ahí la regalaba.
    - **«▶ Tono inicial» pasa a «▶ Escuchar tono»**, en la misma forma que sus dos vecinos.
    - **El aviso del envío sube al enunciado**: «Podrás enviar el resultado al terminar los
      N ejercicios de la ficha» es una condición de la tarea, y debajo de la partitura
      llegaba tarde. El renglón de progreso se queda solo con el número de intento.
    - **«Sonar al elegir» baja con las paletas**: no es una herramienta de audio como
      «Escuchar tono», es lo que hacen esas teclas al pulsarlas.
    - **El informe cuenta ACORDES, no notas**: «4 de 4 acordes correctos». Lo que se juzga
      en cada casilla es el acorde, no la nota del bajo.
    - **Fuera el recuento por casillas** («Funciones: x de n · Grados: y de n · Cifrados: z
      de n»): cada casilla ya lleva su contorno y su ✓ o ✗ en la partitura, así que contarlas
      otra vez era decir dos veces lo mismo. Queda lo que no se ve de un vistazo: enlaces,
      avisos de conducción de voces y cómo fue el primer intento.

135. **La subdominante, amarilla; la dominante, roja** (28/9/2026, Diego).
    Corrige el reparto de la decisión 132, que daba el rojo a la subdominante y el amarillo
    a la dominante. Los tres colores y su papel siguen siendo los mismos; cambia a qué
    función va cada uno:

        T  azul #0B5CD5        S  amarillo #F2C200        D  rojo #D62828

    - La tinta de cada bloque sigue al color: blanco sobre el azul y el rojo, oscuro sobre
      el amarillo. La función **hueca** —la de otro tono, la DD y las V/x— pasa a contorno
      rojo con la letra en rojo oscuro `#9B1C1C`.
    - **El VI, que es mitad tónica y mitad subdominante**, ya no puede llevar la letra
      blanca en sus dos mitades: sobre el amarillo desaparecía. Se dibuja **dos veces**, la
      segunda recortada a la mitad derecha y en tinta oscura, de modo que la «V» sale blanca
      sobre el azul y la «I» oscura sobre el amarillo.

136. **El techo de la soprano: el la5 (el la4 del índice español)** (28/9/2026, Diego).
    La voz superior no se escribe por encima de esa nota, que es el tope clásico de la
    soprano en la escritura a cuatro voces. No es un coste sino un **filtro**: las
    disposiciones que lo pasan ni siquiera se consideran. Solo se cede si con el techo no
    hay **ninguna** disposición posible para el acorde, y aun entonces se prueba antes a
    abrir el trío hasta la novena (que el coste relega) que a subir la soprano.
    - **Medido sobre el banco** (378 combinaciones fragmento × posición, 1 971 acordes): sin
      techo, 15 acordes pasaban del la5 en 8 fragmentos, y el más agudo llegaba al do6. Con
      el techo, **0 acordes por encima** y ninguno se queda sin realizar. El precio son tres
      combinaciones más con aviso de la pauta (de 28 a 31, todas por movimiento directo).
    - En la armonización de **soprano** el techo no interviene: allí la voz superior es la
      melodía que da el ejercicio.

137. **Oscuro solo lo que es una acción; y el reparto de los dos renglones**
    (28/9/2026, Diego). Corrige la decisión 133, que había rellenado de negro ciruela todos
    los botones: en la pantalla del alumno había demasiado negro y pesaba.
    - **Rellenos y con la letra en blanco**, solo las **acciones con consecuencias**:
      «Comprobar» (en el morado), «Otro ejercicio», «Reiniciar», «Ver la solución»,
      «Escuchar el comentario» y los del configurador.
    - **Claras las HERRAMIENTAS**: los ▶ de escuchar —también los de las dos ventanas de
      ayuda—, «Cuadro de cifrados», «Estructuras armónicas» y los segmentos de la posición
      melódica, que vuelven al botón de contorno con lo elegido en el morado apagado.
      «Parar» se queda en contorno rojo y se rellena al pasar por encima.
    - **Los dos renglones de la barra**, a ras del recuadro de la partitura y cada uno a su
      lado: arriba la **escucha, a la izquierda**; abajo, a la **derecha**, «Grados del
      bajo» y a continuación la **posición melódica inicial**.
    - **El pie de las paletas**: «sonar al elegir» a la izquierda, en la misma columna que
      los rótulos de las paletas, y el **«Cuadro de cifrados» centrado** debajo, junto a las
      teclas de cifrado que es lo que explica.
    - **Los grados del ejercicio, con el color de su función** (las mismas tintas que sus
      teclas, VI incluido a dos tintas): el alumno ve de un vistazo qué funciones entran.

138. **Los rótulos del configurador, en morado y por encima del valor** (28/9/2026, Diego).
    «Tipo de ejercicio», «Lección», «Modo»… iban en 13,6 px y en gris, **más pequeños que el
    texto del propio desplegable** (16 px): el rótulo, que dice qué se está eligiendo, pesaba
    menos que el valor elegido y el bloque costaba de leer. Pasan a la sans, en negrita, a
    14,7 px y en un morado de la familia de la marca, `#8B3FB0` —más hondo que el
    `--marca-apagada`, que sobre el gris del panel se quedaba en 4,2:1; este da 5,9:1—, con
    el valor en tinta normal debajo. Dos niveles claros: rótulo morado, valor negro.

139. **La dominante, en naranja** (28/9/2026, Diego). Corrige otra vez el reparto de la
    decisión 135:

        T  azul #0B5CD5        S  amarillo #F2C200        D  naranja #FF7A00

    La dominante pasa a llevar **tinta oscura** (`#1F0E00`), porque el naranja con letra
    blanca da 2,6:1 y es ilegible; la función hueca —la DD y las V/x— queda en contorno
    naranja con la letra en `#8A3B00`.
    **A tener en cuenta**: el naranja está a **19° de tono** del amarillo de la
    subdominante (28,7° frente a 48,1°), donde el rojo estaba a 137°, y ahora las dos
    funciones comparten familia cálida y tinta oscura. Se leen distintas, pero ya no saltan
    a la vista como opuestas. Si al verlo en clase se confunden, hay dos salidas sin tocar
    el amarillo: llevar el naranja al rojo-naranja `#FF5A00` (27° de separación) o apagar el
    amarillo hacia un oro más verdoso.

140. **«Sonar al elegir», en el primer renglón de paletas y a la derecha**
    (28/9/2026, Diego). Deja el pie —que se queda solo con el «Cuadro de cifrados»,
    centrado— y pasa a vivir **dentro** del primer renglón de paletas que esté a la vista
    —el de la **función tonal** cuando se piden—, **centrado verticalmente** en él y
    **alineado con el borde derecho** del recuadro de la partitura, mientras el rótulo de
    ese renglón ocupa el borde izquierdo. Como el renglón de función tonal solo aparece
    cuando la ficha pide las funciones, `colocarSonar()` (en `app.js`) mueve el nodo —no lo
    vuelve a crear, así conserva su estado— al primer renglón visible en cada pintado.
    (En la versión 20260929-0345 estuvo un rato en un renglón propio encima de las paletas;
    duró lo que tardó Diego en verlo.)

141. **La banda dice la LECCIÓN; por dónde va la ficha baja junto a «Comprobar»**
    (28/9/2026, Diego). La banda empieza por la palabra **«Lección»** y sigue con el nombre
    de la lección tal como lo guarda el banco (por ejemplo «Lección A3-5 · El 6/4
    cadencial»). Se probó antes con «Tema», que duró una versión. Sale de
    ahí el «(Ejercicio 1 de 4)», que pasa a un rótulo en tinta suave **al lado del botón
    «Comprobar»**: por dónde va la ficha es lo que el alumno mira al terminar un ejercicio,
    no al empezarlo.
    - De paso se corrige una repetición que venía de antes: cuando un fragmento no tiene
      título propio hereda el nombre de su lección, y la banda escribía «A3-5 · El 6/4
      cadencial · El 6/4 cadencial». Ahora el título del fragmento solo se añade si dice
      algo que el nombre de la lección no diga ya.
    - En los ejercicios del corpus de demostración, que no pertenecen a ninguna lección, la
      banda sigue diciendo la colección, sin la palabra «Lección»: no hay lección que
      nombrar.

142. **Las paralelas dejan de ser un coste y pasan a ser un veto** (28/9/2026, Diego, que
    las vio escritas en un ejercicio de armonización de soprano).
    - **Por qué salían.** El motor elige la serie de disposiciones más barata, y una octava
      o una quinta seguidas costaban **120 puntos**. Pero un final conclusivo cuesta 110 y un
      salto grande 90 por voz: sumando dos o tres defectos, al motor le salía a cuenta
      **pagar una paralela**. Ahora pesan `PESO_PARALELA = 100000`, más de lo que puede
      sumar cualquier serie de defectos de un fragmento entero, de modo que el motor solo
      escribe una paralela cuando **no existe ninguna disposición que la evite**.
    - **El movimiento directo, encarecido de 30/20 a 75/55.** Con las paralelas vetadas el
      motor se refugiaba en la directa (de 21 a 29 avisos). Encarecida, las combinaciones del
      banco con algún aviso bajan de 31 a **20** y las directas a 17.
    - **El bajo deducido deja sitio a las voces de en medio.** En la armonización de soprano
      el bajo lo deduce la respuesta del alumno (`Ejercicios.bajosDe`), y solo se le pedía
      estar una **quinta** por debajo de la melodía. En ese hueco no caben el tenor y la
      contralto sin unísonos, y de los unísonos salían octavas paralelas que ninguna
      disposición podía evitar. Ahora se le pide una **octava**.
    - **Medido sobre el banco entero.** Como armonización de bajo (378 combinaciones
      fragmento × posición): de 4 combinaciones con paralelas a **0**, y de 31 con algún
      aviso a 20. Como armonización de soprano con las respuestas del modelo (110
      fragmentos): de 6 con paralelas a **1**. En el corpus de demostración, 0 paralelas en
      las tres posiciones. El bajo medio apenas se mueve (51,0 → 50,8 en cifra MIDI) y
      ninguno baja del mi2.
    - **El caso que queda**, `A3-7-12`: quintas entre el **bajo y la soprano**, las dos voces
      dadas. No es cosa del motor —no puede cambiar ninguna de las dos—, sino de la propia
      sucesión de acordes del modelo (un VI en estado fundamental ahí). Queda anotado para
      revisar ese fragmento.

143. **El informe, más corto** (28/9/2026, Diego).
    - **Fuera «Tu armonización: T – D – T · cadencia auténtica»** (decisión 122): con las
      funciones pintadas en la partitura, la cadena se lee en ella. El **comentario hablado**
      la sigue diciendo, que ahí no hay nada que mirar.
    - La casilla que pone el comentario automático pasa a decir **«escuchar el comentario»**,
      las mismas palabras que su botón.

144. **El trío puede quedarse arriba: tres octavas de tenor y hasta dos octavas y una
    quinta sobre el bajo** (28/9/2026, Diego, que vio «saltos injustificados y un unísono
    innecesario»).
    - **Lo que pasaba.** Al generar disposiciones, el tenor solo se probaba en **dos**
      octavas por encima del bajo y nunca a más de 24 semitonos de él. Con un bajo grave
      —`A3-6-06` acaba en fa2— las disposiciones altas no existían, así que el trío tenía
      que **desplomarse** al final de la frase, y la programación dinámica lo anticipaba
      desbaratando el enlace anterior: de ahí el salto de sexta de la soprano y el unísono.
    - **Lo que se hace.** Se prueban **tres** octavas de tenor y el tope sube a **31**
      semitonos (dos octavas y una quinta), que es la distancia normal entre el bajo y el
      trío en la escritura de teclado cuando el bajo está grave.
    - **El caso de Diego**, `A3-6-06` con I · VI · V · I y posición inicial Fund., pasa a ser
      el enlace de manual, sin un solo aviso:
      `fa3: la4 do5 fa5 | re3: la4 re5 fa5 | do3: do5 mi5 sol5 | fa2: do5 fa5 la5`
      —notas comunes mantenidas, movimiento contrario al bajo en el V y soprano cerrando en
      la tercera—.
    - **Medido sobre el banco**: de 20 combinaciones con aviso a **17** de 378, con las
      directas de 17 a **7** y los saltos de 22 a **15**. Sigue habiendo 0 paralelas, y en el
      corpus 0 en las tres posiciones.

145. **«Ver la solución» enseña el ejercicio BIEN RESUELTO** (28/9/2026, Diego). Hasta ahora
    mostraba la lista de errores y las respuestas modelo en las casillas, pero el pentagrama
    seguía con la armonización del alumno —la fallida—. Ahora la realización que se dibuja es
    la del **modelo**: en la armonización de soprano se rededuce también el **bajo** del
    modelo, y las notas dejan de marcarse en rojo, porque lo que se está viendo ya está bien.
    Las casillas siguen diciendo, en verde y en rojo, lo que respondió cada uno.

146. **Rótulos** (28/9/2026, Diego). La casilla del comentario automático dice **«Lectura
    automática del comentario al comprobar»**; «Sonar al elegir» va con mayúscula inicial; y
    el selector de posición se llama **«Posición melódica»** con las opciones **Fund. · 3.ª ·
    5.ª** en todas las ventanas —en el cuadro de cifrados decía «Posición» y numeraba 1.ª,
    2.ª, 3.ª—.

147. **Al ver la solución se enseña la armonización del ALUMNO con lo fallado arreglado, y
    en naranja lo que cambia** (28/9/2026, Diego). Con la
    Corrige la decisión 145: lo que se dibuja **no es la armonización del modelo entera**,
    sino la del alumno con los acordes fallados sustituidos por los del modelo. Donde acertó
    se queda **su** acorde, aunque el modelo prefiera otro de los admitidos —si no, alguien
    que lo tiene todo bien veía cambiada media armonización, y marcada en naranja, que es lo
    contrario de lo que el naranja quiere decir (Diego, 28/9/2026)—. Los acordes sustituidos
    se pintan enteros en naranja `#D95F00`, para que vea de un vistazo qué le cambia. El acorde lo fija el **cifrado** sobre el bajo dado; en la melodía de
    soprano, también el grado, porque de él se deduce el bajo. Un acorde con el cifrado bien
    y el grado mal —el mismo acorde con otro nombre— no se marca: lo que suena es idéntico.
    Ojo: NO vale mirar si la respuesta estaba «bien». Una cifra puede ser **admisible** —y
    salir en verde— sin ser la del modelo; entonces el pentagrama enseña un acorde que el
    alumno no escribió, y hay que señalarlo igual.
    Se probó antes a comparar nota a nota con la realización del alumno, pero entonces un
    acorde bien respondido salía marcado solo porque su disposición cambiaba —la conducción
    se decide para la frase entera y un error posterior mueve lo anterior—, y eso confunde
    más de lo que enseña.

148. **El recorrido de las casillas, siempre en el mismo orden** (28/9/2026, Diego).
    **Función → fundamental → cifrado**, y a la nota siguiente, **aunque la casilla ya tenga
    respuesta**: antes se saltaban las rellenas y el recorrido daba brincos imprevisibles en
    cuanto se corregía algo. En el acorde **pivote** de una modulación diatónica, primero los
    datos del acorde en la tonalidad de partida —función, fundamental y cifrado— y después
    los de la tonalidad nueva —su función y su fundamental—; el cifrado no se repite, que es
    el mismo acorde.
    - De paso se arregla un error que esto dejó a la vista: la segunda función del pivote
      (`funcion2`) faltaba en la lista de paletas del **teclado**, así que con el foco ahí el
      número iba a parar a la paleta de cifrados y el recorrido se quedaba dando vueltas
      entre el cifrado y la función.

149. **Vuelven los acordes del ejercicio, y el botón de las estructuras deja de depender de
    los grados** (28/9/2026, Diego). El renglón «En este ejercicio entran» (o «En esta ficha
    entran») se había retirado por repetir lo que hay en la paleta; en el aula se echaba en
    falta y vuelve. Con él se lleva el acceso al **cuadro de estructuras de la lección**, que
    vivía en el renglón de los grados: ese renglón se oculta en los ejercicios que no piden
    el grado, y el botón se iba con él sin que nadie lo hubiera pedido.

150. **La nota de la melodía tiene que caber en el acorde** (28/9/2026, Diego). En la
    armonización de soprano, el acorde que escribe el alumno puede no contener la nota que
    tiene encima —un 6/4 de tónica bajo una melodía que en ese punto lleva la quinta de la
    dominante, por ejemplo—. La realización respeta **siempre** la melodía, porque el alumno
    ha de ver lo que ha escrito y no una versión arreglada; así que el acorde salía con una
    nota de más y aparecían segundas que no venían de la conducción de voces sino del acorde
    elegido, y nada lo decía. Ahora esa nota de la melodía **sale en rojo** y, al pulsarla,
    explica qué pasa: «El acorde que has escrito no contiene la nota de la melodía (si):
    sobre ese bajo no cabe ahí. Elige otro acorde, u otra inversión».

151. **La escala de tamaños de la interfaz** (28/9/2026, Diego). Medido lo que había: las
    teclas de función y grado, **46 px**; las de cifrado, **62** —y, peor aún, eran
    rectángulos VERTICALES, porque el número del atajo de teclado ocupaba un renglón propio
    debajo del símbolo—; las fichas de «Grados en este ejercicio», rectángulos **apaisados**
    de 38 × 34 y del mismo color que las teclas; los botones de herramienta, 33; los
    segmentos, 29; «Comprobar», 45; las casillas, 13. Y las dos franjas de arriba quedaban
    fuera de cualquier escala, de modo que se veían menguadas al lado del resto.
    Se ordena todo en **una sola escala, múltiplos de 8**, que incluye las franjas —cada una
    lleva botones o información de la página— y que da a teclas y fichas **la misma forma, el
    cuadrado**:

    | alto | qué |
    |---|---|
    | **48 px** | la **banda** morada (título a 1,12 rem). Nunca por debajo de las teclas: es lo que identifica la página. Se probó a 64 —a esa altura el morado pesa como un cartel—, a 56 y a 52, y se eligió 48 comparando las alturas una encima de otra |
    | **40 px** | las **teclas** de las paletas, cuadradas de 40 × 40, y las **acciones** de la botonera: la tecla no debe asomar por encima del botón que se pulsa al final |
    | **32 px** | la **barra** ciruela y las **herramientas**: navegación y utillaje, no contenido |
    | **32 px** | las **fichas** de referencia, cuadradas, y las herramientas: escuchar, cuadros, estructuras, segmentos, mandos de la banda |
    | **≈24 px** | los **▶ de cada acorde**, que van dentro de la partitura y miden en unidades del pentagrama, no en píxeles de la interfaz |
    | **16 px** | las **casillas** de verificación |

    En el móvil la escala se comprime manteniendo el orden: 46 · 40 · 36 · 28 · 15.
    - El **número del atajo** de teclado pasa a la **esquina inferior izquierda** de la tecla,
      en posición absoluta y sin recuadro, heredando la tinta de la tecla al 72 % de
      opacidad. **Sin negrita**: es intendencia, no parte del ejercicio musical, y en negrita
      se daba una importancia que no le toca (se probó y se retiró el mismo día).
      Eso es lo que permite que la tecla sea cuadrada sin encoger el símbolo (el icono de la
      cifra mide 32 px dentro de los 48).
    - «Borrar» y las teclas de **tonalidad** crecen a lo ancho, no a lo alto: llevan palabra.
    - Los **rótulos de las paletas** se meten 10 px hacia dentro, para que la línea del
      recuadro que marca la paleta activa no corte la primera palabra.
    - **Dónde está el selector de posición melódica**: en la armonización de SOPRANO no se
      muestra, y es a propósito —la disposición la fija la melodía, que ya viene dada—. Lo
      mismo pasa con «Grados del bajo» cuando la ficha no los permite; por eso en ese
      ejercicio faltaba el renglón entero.

152. **El renglón de la solución: una tinta, un sitio** (28/9/2026, Diego). Al ver la
    solución había **tres tintas contando tres historias** del mismo acorde. Las notas del
    pentagrama salían en **naranja** donde la solución cambiaba lo del alumno (decisión
    147). La **función** del modelo se escribía dentro de la casilla vacía y, como la
    casilla estaba corregida, salía **roja**: parecía una respuesta suya, y equivocada. Y el
    **grado y la cifra** ni se rellenaban en su casilla ni iban con los demás: se dibujaban
    en un renglón aparte bajo las notas, el grado en **verde** —el color que en esta
    aplicación significa «lo acertaste», justo lo contrario de la verdad— y la cifra en
    negro, porque su regla de estilo apuntaba a `.casilla .modelo` y aquel grupo nunca
    colgó de una casilla. Diego: «¿y el cifrado????».

    Queda un solo reparto, y se dice en un sitio:

    > **naranja = lo que pone la solución · verde = lo que acertaste · rojo = lo que fallaste**

    - Bajo cada nota que falló, **una sola línea naranja** con **función · grado · cifra**, en
      ese orden —el mismo de la lista de comentarios y el mismo del recorrido de casillas
      (decisión 148)—, centrada en la nota. En el **pivote**, las dos lecturas del acorde
      separadas por barra, la vieja sobre la nueva: `T/S`.
    - Es el **mismo naranja** (`--cambio`) que marca las notas que la solución cambia, que era
      justo lo que faltaba por explicar en el pentagrama.
    - Las **casillas** se quedan diciendo **solo lo del alumno**: verde, rojo o vacía. La
      función del modelo sale de dentro de la casilla.
    - La **función** va un punto por encima del **grado**: **18 px contra 16**
      (Diego, 28/9/2026). Ligeramente, no más: en este renglón la función es la lectura que
      manda —es lo que se pregunta primero y lo que ordena la frase— y el grado viene detrás.
      La cifra se dibuja a escala 0,7 de la de las casillas.
    - Si la línea no cabe entre nota y nota —el caso malo es un `VII` con una `DD`— se
      **encoge** en vez de pisar a la vecina. Medido en el banco entero: el más ancho llega a
      53 px sobre 54 disponibles, así que en la práctica no llega a encogerse nunca.

    **Lo que de verdad se arregla** (Diego: «el cifrado ha de coincidir con los acordes
    escritos»). El renglón imprimía siempre `parejas[0].cifra` —la primera admitida— mientras
    el pentagrama se dibujaba con `cifrasSolucion()`, que **conserva el acorde del alumno
    donde acertó** (decisión 147, corregida). Bastaba escribir `I 6` donde el modelo pone
    `I —` —las dos admitidas— y fallar la función para que abajo se leyera un acorde y arriba
    sonara otro. Ahora las dos cosas salen de **la misma lista**: `paresSolucion()` en
    `app.js`, que es la que realiza el pentagrama. En Análisis devuelve el par del modelo,
    porque allí la realización es siempre la del modelo; en los demás modos, la armonización
    del alumno con lo que falló arreglado. La **función** se deduce de ese par: la del
    ejercicio cuando el acorde es el del modelo —sabe de tonalidades, de préstamos y de la
    cadencia rota, y respeta la que fije la ficha— y `Teoria.funcionDe` sobre el grado y la
    cifra del alumno cuando es el suyo el que se conserva.

    **Fallo aparte, destapado por la auditoría** (28/9/2026). `Ejercicios.primeraAjena` le
    pasaba a `Teoria.acordeAjeno` el id admisible **entero**, que en los fragmentos de
    melodía de soprano viene como pareja `«grado|cifra»`, y además le daba como bajo la nota
    **escrita**, que en esos fragmentos es la soprano. Saltaba un `Cifrado desconocido:
    I|53` **en mitad de `corregirMarcas`**: en la lección `A4-11` en melodía de soprano el
    alumno pulsaba Comprobar y no pasaba nada. Ahora la pareja se separa y el bajo se deduce
    del grado y la cifra, como en `bajosDe`.

153. **Al ver la solución, una frase y no una lista** (28/9/2026, Diego). Debajo del informe
    se desplegaba la **lista numerada de errores** —«Nota 3 (la): has puesto ¿función? ·
    ¿grado? · ¿cifra?; la respuesta modelo es T · I —»— nota por nota. Era decir por segunda
    vez lo que la partitura ya dice mejor: cada casilla lleva su ✓ o su ✗, y desde la
    decisión 152 bajo cada nota fallada está en naranja lo que pone la solución. Y hacía
    daño: la lista tira la mirada **hacia abajo**, que es justo donde NO está la corrección.

    En su lugar, **una frase que manda mirar el pentagrama y hace de leyenda**, con el
    nombre de cada color pintado de su color. Se adapta a lo que pasó:

    - **Nada acertado**: «Lo que pone la solución va en *naranja*: bajo **cada nota**, su
      función, su grado y su cifra…».
    - **Algo acertado**: «…bajo **las notas 1 y 2**…», y añade: «Donde acertaste se queda tu
      acorde, aunque el modelo prefiriese otro de los admitidos» —que es la decisión 147
      corregida, dicha en voz alta.
    - Las **lecturas** que nombra son las que ese ejercicio pide: si no hay fila de función,
      no la nombra; si no se pide el grado, tampoco.
    - En **Análisis** el pentagrama no cambia —la realización es la del ejercicio—, así que
      dice «los acordes que no analizaste bien» en vez de «las notas que por eso cambian».
    - **Todo bien salvo la conducción de voces**: no hay nada en naranja, y prometerlo sería
      mandar al alumno a buscar lo que no está; dice que los grados y los cifrados están bien
      y que lo que se arregla es la armonización que producen.
    - Cierra siempre con el reparto de colores: «Las casillas siguen diciendo lo tuyo: en
      *verde* lo que acertaste, en *rojo* lo que no».

    El **detalle nota a nota** —qué falla exactamente en cada una— sigue estando en
    «Escuchar el comentario», que no se toca. La **explicación de la regla** del motor, que
    iba bajo cada renglón de la lista, vuelve en la decisión 154, en un globo.

154. **El porqué, en un globo sobre el cifrado naranja** (28/9/2026, Diego). La explicación
    de la regla —lo único que la lista tenía de suyo— vuelve, pero **a petición**: con el
    ratón encima del cifrado naranja, o tocándolo con el dedo. Reaprovecha el globo que ya
    existía para los avisos de conducción de voces; cambia el borde, que aquí es naranja, y
    comparten la banda reservada al pie, de modo que el globo nunca tapa la música.

    - **Ratón**: abre al entrar y cierra al salir. **Dedo**: un toque abre, el siguiente
      cierra. **Teclado**: la zona entra en el recorrido del tabulador y el foco lo abre.
    - Ratón y dedo **no se pueden tratar igual**, y costó dos intentos. El móvil sintetiza
      un `mouseenter` antes del toque, así que con `mouseenter` + `click` el dedo abría el
      globo y lo cerraba en el mismo gesto. Y al arreglarlo apareció el mismo parpadeo por
      otra puerta: el `pointerdown` del toque también da el **foco**, y el `focus` volvía a
      abrirlo. Se mira `ev.pointerType` para el puntero y `:focus-visible` para el foco, que
      es justo la distinción entre «me han tabulado hasta aquí» y «me han tocado».
    - La zona sensible es un **rectángulo transparente aparte**: el renglón lleva
      `pointer-events: none`, y sin él el ratón tropezaría con cada glifo y el globo
      parpadearía al pasar de la función al grado.
    - El globo solo se ofrece donde el acorde que se enseña **es el del modelo**, que es el
      que el motor razonó. Donde se conserva el del alumno —acertó con otra admisible— la
      regla no habla de ese acorde, y colgarle la explicación sería mentir. La frase de la
      decisión 153 solo lo anuncia si de verdad hay alguno.

    **Al grano** (Diego: «no repitas lo que ya está en el cifrado naranja»). Las
    explicaciones del motor tienen la forma «*por qué*: *qué acorde*», y ese acorde es justo
    lo que se lee debajo de la nota. Así que `alGrano()` en `app.js`:

    - **corta por los dos puntos** cuando lo que sigue es corto —un acorde y poco más, 45
      caracteres— y deja el texto entero cuando lo que sigue trae razonamiento («la armonía
      ha de cambiar…»);
    - **no corta** si la cabeza es un jirón de menos de 14 caracteres: «Grado 1» a secas no
      es una frase;
    - **quita el paréntesis final** del modo soprano —«(bajo do; función T, tónica)»—, que
      repite el bajo y la función una por una.

    Medido sobre el banco entero: 174 textos distintos, 152 recortados, el más largo queda en
    152 caracteres. Quedan sin tocar los de la **regla de la octava** («Grado 1: estado
    fundamental»), porque la cabeza es demasiado corta para cortar por ahí; son los únicos
    que siguen repitiendo lo que dice la cifra, y reescribirlos es cosa de la redacción de
    las reglas, no del recorte.

155. **Las técnicas armónicas, en un cuadro sobre los acordes que las forman**
    (28/9/2026, Diego). Módulo nuevo, `js/tecnicas.js`. Lee la cadena de acordes y devuelve
    los tramos que forman una técnica; la partitura los encierra en un cuadro que abarca
    **de arriba abajo lo que la forma** —los acordes en el pentagrama y sus casillas—, con
    el nombre en el centro y la explicación en un globo al pasar el ratón o tocar.

    **Qué se reconoce.** Un tramo válido de *i* a *j* empieza y acaba en la misma función y,
    por dentro, **o es todo esa función o no la toca ninguna vez**. Lo que no vale es
    mezclar las dos cosas —T D T D T—, porque entonces no es una técnica sino dos.

    | | Forma | Ejemplo | Cómo se rotula |
    |---|---|---|---|
    | **Arpegio** | el mismo acorde, cambiando de inversión | `I – I6`, `V – V6`, `II – II6` | «I arpegiado», caja de trazo discontinuo |
    | **Prolongación de una función** | acordes distintos, todos de la misma función | `IV – II6`, `I6/4 – V7` | «Prolongación de la subdominante» |
    | **Prolongación con marco** | se sale de la función y se vuelve a ella | `T – D – T`, `T – S – T`, `S – T – S` | «Prolongación de la tónica» |
    | **Cadencia** | el final del fragmento | `V – I` | «Cadencia auténtica perfecta», caja más gruesa |

    - La **tríada que gana o suelta su séptima** cuenta como el mismo acorde —`V – V7` es la
      dominante completándose, no una nueva—, que es la excepción ya medida en la decisión 80.
    - La **cadencia manda**: se reserva antes que nada, y las prolongaciones no pueden
      ocupar sus acordes. Empieza en la **subdominante** cuando la hay pegada a la dominante,
      que es el `S – D – T` que Diego opone a la prolongación `T – D – T`.
    - **Perfecta o imperfecta**: perfecta si los dos acordes van en estado fundamental y la
      soprano llega a la tónica; si falta cualquiera de las dos cosas, imperfecta. La soprano
      sale de la realización dibujada.
    - Una nota sin contestar o un **cambio de tonalidad cortan** el tramo: las funciones de
      un lado y del otro no se leen en el mismo tono, y el cuadro engañaría.

    **Cuándo y sobre qué.** Al **comprobar**, y sobre lo que escribió el **alumno**, acertado
    o no: lo que enseña es ver qué ha construido él. Con la solución a la vista se redibujan
    sobre la buena. En Análisis y en la armonización de bajo las respuestas del banco son
    cifras a secas, sin grado, así que el grado se toma de la corrección —`modeloRomano` o
    `gradoReal`—; sin eso, en esos dos modos no salía ni un solo cuadro.

    **El dibujo, en dos pasadas.** Primero se mide todo y después se dibuja, porque el
    carril no lo decide el cuadro sino **lo que de verdad ocupa la técnica: el cuadro o su
    rótulo, lo que sobresalga más**. Se probó a decidirlo solo por el cuadro y dos pastillas
    vecinas se tocaban aunque los cuadros no llegaran a rozarse.
    - Dos técnicas seguidas **comparten el acorde de cierre**, así que sus cuadros se pisan:
      la segunda baja de carril y se mete medio espacio hacia dentro.
    - El **rótulo no va al centro geométrico** del cuadro: ahí caía sobre el pentagrama del
      bajo y tapaba las notas. Va al **hueco entre el sistema y las casillas**, que es el
      único sitio del cuadro donde no hay nada dibujado, y cada carril baja un escalón.
    - El rótulo se encoge para caber, pero **no por debajo de 0,8**: ajustarlo a un cuadro de
      dos acordes lo dejaba en letra de mosca. Por debajo de ahí la pastilla asoma por los
      lados —es opaca, se lee igual— y del solape se encarga la medida.
    - La **caja no recoge el puntero** (`pointer-events: none`): si lo hiciera, no se podrían
      pulsar las casillas. Quien abre el globo es la **pastilla del rótulo**, con el mismo
      reparto ratón / dedo / teclado de la decisión 154.
    - Color: el **ciruela de la marca**, que en esta aplicación es el color de lo que se
      anota *sobre* la música —rótulos de tonalidad, barras del pivote—, y no compite con el
      verde, el rojo ni el naranja de la corrección.

    **Pendiente, de la misma conversación**: las marcas de Berklee (decisión 141, de prueba)
    han de aparecer en cuanto el alumno tenga acordes suficientes para usarlas —`V – I`,
    `II – V – I`—. Queda para el paso siguiente.

156. **El bajo deducido es una línea, no una sucesión de elecciones** (28/9/2026, Diego,
    revisando el banco). En la armonización de soprano el bajo lo deduce la respuesta: el
    grado y la cifra dicen **qué nota** va abajo, y lo único que queda por elegir es **en qué
    octava**. Eso se hacía nota a nota, cogiendo la más cercana a la anterior (decisión 143).
    Es una mirada miope: cada paso parecía razonable y la línea entera salía mal. Diego
    señaló tres cosas, cada una en un fragmento distinto, y la auditoría las encontró todas:

    | Lo que dijo | Dónde | Medido en el banco |
    |---|---|---|
    | «se va más allá del extremo grave del bajo» | `A3-3-23` | **5 notas** por debajo del mi2, la más grave un **do♯2** (MIDI 37) |
    | «salto de séptima sin justificar» | `A3-3-24` (sol–la), `A3-5-15` (si2–do2) | **4 séptimas** |
    | «salto de sexta sin compensar, sin movimiento en sentido contrario a continuación» | `A3-3-23` | **6 sextas** sin compensar |

    El comentario del código decía «dentro de mi2 … mi4», pero la condición dejaba pasar
    hasta el **do2**: el límite estaba escrito en la prosa y no en el código.

    Ahora la octava se elige para la **línea entera**, con programación dinámica. Y como lo
    que hace admisible un salto de sexta es **lo que viene después**, el estado guarda las dos
    últimas octavas: el coste del salto *i−1 → i* se cobra cuando ya se sabe hacia dónde va
    *i → i+1*. Los costes: hasta la quinta, en proporción al salto; la **octava** es
    idiomática en el bajo y se cobra poco; la **sexta** es cara; la **séptima**, prohibitiva;
    y una sexta o séptima que no se sigue de movimiento contrario paga aparte.

    **El nudo que había que deshacer.** La prescripción de Diego para `A3-3-23` —«subir una
    octava a partir de la cuarta nota, el fa negra»— pone el bajo en **fa3**, que queda a
    **menos de una octava** de la melodía; y el hueco de una octava bajo la melodía era un
    **filtro duro** (decisión 143, puesto para que el tenor y la contralto quepan sin
    unísonos). En un fragmento de melodía grave las dos cosas no pueden ser absolutas a la
    vez: exigir la octava es lo que empujaba el bajo al fa2. Así que el hueco pasa a ser una
    **preferencia cara** —18 por debajo de la octava, 60 por debajo de la quinta— y la decide
    la línea entera junto con la tesitura y los saltos. **Y no ha costado nada**: los
    unísonos entre voces contiguas incluso bajan.

    **Medido sobre los 124 fragmentos de soprano (647 notas de bajo):**

    | | antes | después |
    |---|---|---|
    | notas por debajo del mi2 | 5 (la más grave, 37) | **0** (la más grave, 41) |
    | saltos de séptima | 4 | **0** |
    | sextas sin compensar | 6 | **0** |
    | paralelas | 1 | **1** (la misma, `A3-7-12`) |
    | unísonos entre voces contiguas | 51 | **49** |
    | bajo medio (MIDI) | 50,3 | 49,7 |

    En `A3-3-23` la línea sale ya exactamente como él la pidió: sube en la nota 4 y baja en la
    antepenúltima.

    **Pendiente, del mismo mensaje**: en `A3-3-24`, la **nota 9 —una redonda, reposo de
    frase— lleva `V +6`**, o sea la en el bajo, cuando la semicadencia debería reposar en un
    acorde en estado fundamental y consonante (`V`, con **re** en el bajo). Eso no es la
    línea del bajo sino el acorde que elige el modelo, y hace falta decidir si es una regla
    —estado fundamental en los reposos de frase— o una corrección del fragmento.

157. **Las cadencias son de cada FRASE, no solo del fragmento** (28/9/2026, Diego,
    corrigiendo la decisión 155). Tres cosas, las tres suyas:

    - **«Los compases 2 y 3 no son prolongación de tónica, sino semicadencia (S S D)».** La
      cadencia se buscaba solo al final del fragmento, así que los reposos interiores se
      quedaban sin nombre y una prolongación se los comía. Ahora el fragmento se parte en
      **frases** —las cortan los silencios, que es como ya las parte el motor con
      `cortesDe`— y **cada frase resuelve primero su cadencia**, que manda sobre cualquier
      prolongación que quisiera ocupar esos acordes, y después las prolongaciones de lo que
      queda por delante.
    - **«No solo hay prolongación de dominante, sino también cadencia auténtica: S D con
      cuarta y sexta cadencial y T».** El cuadro de la cadencia se extiende hacia atrás por
      **toda la dominante** —el 6/4 cadencial es dominante en esta aplicación (decisión
      130), así que `II6 – I6/4 – V – I` es S + D + T y no una prolongación suelta más una
      cadencia— y, delante de ella, por la **subdominante** que la prepara.
    - **Perfecta o imperfecta**, con sus palabras: es **imperfecta** cuando acaba en V – I
      pero «o bien el bajo no hace salto de quinta —porque use una inversión, bien en la
      dominante o bien en la tónica—, o bien la melodía de soprano no acaba en la tónica».
      Es lo que ya hacía la decisión 155; ahora está dicho así en el código y en el globo,
      que además explica **cuál de las dos cosas** falla en cada caso.

    Y dos cosas del dibujo:

    - El cuadro **baja hasta el cifrado naranja** de la solución, «pues es precisamente este
      el que cumple la técnica que describe el cuadro» (Diego). Solo cuando lo hay: si el
      alumno acertó esos acordes no hay renglón naranja debajo y el cuadro no baja a
      encerrar un hueco vacío.
    - Los **topes se alternan**: uno un poco más alto, el siguiente a la altura de siempre, y
      así. Con todos a la misma altura, dos cuadros seguidos se leían como uno solo.

    Medido en los tres modos por las nueve lecciones: de 67 cuadros a **49**, ninguno fuera
    del dibujo, ningún rótulo pisado, sin errores. Bajan porque la cadencia absorbe ahora lo
    que antes se contaba aparte, que era justo la confusión.

    **La subdominante, afinada** (28/9/2026, Diego, el mismo día): «varias subdominantes
    seguidas **no** lo vamos a llamar prolongación de la subdominante. Cuentan como una sola
    si luego hay una cadencia». Así que:

    - la cadencia se lleva hacia atrás **todas** las subdominantes seguidas, no solo la
      última: en `T S S S D T` la cadencia auténtica abarca `S S S D T`, y en `S S D` la
      semicadencia empieza también en la **primera** S;
    - una tirada de subdominantes que **no** desemboca en una cadencia no se marca: no toda
      sucesión tiene nombre. El **marco** `S – T – S` —«el I dentro del II»— sí sigue siendo
      prolongación de la subdominante, porque ahí la subdominante se abandona y se recupera.

    Comprobado primero contra las sucesiones que él escribió, sin navegador y sin banco
    —`T S S S D T`, `T S S D`, `T S C6/4 D7 T`, `T T6 S D T`—, y después sobre las 27
    pantallas del banco: de 49 cuadros a **43**, y «Prolongación de la subdominante»
    desaparece del todo, absorbida por las cadencias.

158. **La excepción de la síncopa no vale en la cabeza del compás** (28/9/2026, Diego: «esto
    genera síncopa armónica y no es posible, ¿recuerdas?»). La decisión 80 eximió de la
    regla de la síncopa al **mismo acorde sobre el mismo bajo que gana o suelta su séptima**
    —el `V → V7` de la fórmula I–V–V7–I de A3-1— y quedó anotada como el único punto en que
    me aparté de lo que él dijo, para que pudiera vetarla. La veta, y con razón: el tiempo
    fuerte del compás es donde la armonía **tiene** que cambiar.

    Medido antes de tocar nada, los casos que la excepción salvaba partían en dos sin
    solaparse:

    | | casos | fuerza métrica | |
    |---|---|---|---|
    | **dentro del compás** | 4 (`A3-1-08`, `-09`, `-30`, `-32`) | 1→2 | los cuatro para los que se hizo |
    | **cruzando la barra** | 2 (`A3-2-10`, `A3-7-04`) | 2→3 | los que él señala |

    Así que basta pedir que la excepción **no caiga en la cabeza del compás** (fuerza 3). Con
    eso, `A3-7-04` se arregla solo —el modelo pasa a `I – II7 – V7 – I`— y `A3-2-10` queda al
    descubierto.

    **Y al descubrirlo apareció algo mayor: la regla estaba CIEGA en la armonización de
    soprano.** `sincopaBajo` tomaba la nota escrita como bajo, y en soprano la nota escrita
    es la **melodía**: construía los acordes sobre ella —otro acorde, otra clave—, y el 6/4
    cadencial tampoco quedaba exento, porque el identificador allí es `I|64` y no `64`. Por
    debajo había además un error mudo: al deducir el bajo con `Teoria.bajoDe` la nota venía
    **sin octava**, `claveAcorde` reventaba con un «Cannot read properties of undefined», el
    `try/catch` se tragaba el error y la regla contestaba «aquí no hay síncopa» **para todo
    el modo soprano**. Ahora el acorde se deduce de la pareja `grado|cifra` y el bajo lleva
    octava.

    **Rectifico una cifra que di mal.** Con la regla ciega llegué a contar «8 fragmentos que
    sincopan en soprano»: esa medición no valía —le pasaba cifras sueltas a una regla que
    tomaba la melodía por bajo—. Con la regla arreglada son **5**, y son estos:

    | | | |
    |---|---|---|
    | `A3-2-01` nota 3 | `I6 → I` | el mismo acorde sobre el tiempo fuerte |
    | `A3-2-03` nota 3 | `I6 → I` | ídem |
    | `A3-2-10` nota 3 | `V → V7` | el que vio Diego, cruzando la barra |
    | `A3-3-22` nota 4 | `I → I6` | |
    | `A3-3-23` nota 5 | `I6 → I` | |

    Y `evitarSincopas` —«la respuesta modelo no sincopa nunca»— corría solo en `proponer`;
    ahora corre también en `proponerSoprano`. **Al reanalizar, 4 de los 5 se reparan solos**;
    el que no es `A3-3-22`, donde ninguna cifra admisible de esa nota evita la síncopa: hace
    falta mano de Diego, como en su día con `A3-5-11`.

    **Medido sobre los 124 fragmentos de soprano**, reanalizándolos todos: el motor no falla
    en ninguno, **ninguna nota se queda sin acordes admisibles** y la media por nota no se
    mueve (3,37 antes y después), así que el alumno no pierde ni una opción. Los fragmentos
    cuyo modelo cambiaría al reanalizar pasan de 11 a 15 —los 4 reparados—, y las síncopas
    que quedarían, de 0 (que era mentira: no las veía) a 1 (`A3-3-22`, la real).

    **Pendiente, para decidir**: la corrección del alumno sigue sin mirar la síncopa en
    soprano (`app.js` lo excluye con `!esSop`, puesto cuando la regla no servía allí). Ahora
    ya sirve. Activarlo sería coherente con los otros modos, pero cambia lo que se le cuenta
    como error, así que lo decide Diego.

159. **Lo que separa la prolongación de la cadencia es el BAJO** (28/9/2026, Diego). Un
    fragmento de tres acordes, `I – V6/5 – I`, salía rotulado «Cadencia auténtica
    imperfecta»: «en este caso, breve y que no llega a más, se trata de una prolongación del
    I». Y la regla, con sus palabras: «prolongación es T D T y el bajo haciendo un
    movimiento de **bordadura** o de **bordadura incompleta**».

    Eso es lo que faltaba, y resuelve un problema que la sola distinción de funciones no
    podía resolver: `T – D – T` aparece en los dos sitios.

    | | bajo | qué es |
    |---|---|---|
    | `I – V6/5 – I` | do – **si** – do | bordadura: **prolongación** |
    | `I – V4/3 – I6` | do – **re** – mi | bordadura incompleta: **prolongación** |
    | `I – V – I` | do – **sol** – do | salto: sigue siendo **cadencia** |

    Así que la cadencia se devuelve sin nombre —y el detector de prolongaciones la recoge
    como el marco que es— cuando se dan las tres cosas: acaba en el I, **no** hay
    subdominante delante de la dominante, y el bajo va **por grado conjunto** de punta a
    punta del marco. Si el bajo salta, está cadenciando, no adornando. El bajo se lo pasa
    `app.js`: en la melodía de soprano, el que deduce la respuesta; en los demás modos, la
    nota escrita.

    Comprobado primero contra los tres patrones de arriba, sin banco de por medio, y después
    sobre las 27 pantallas: 44 cuadros, ninguno fuera del dibujo, sin errores.

    **Y los cuadros pasan a ser NARANJAS**, como el cifrado que encierran: «los cuadros que
    señalan las técnicas creo que se verían mejor si se mostraran en naranja también». Es
    coherente —el cuadro describe precisamente ese cifrado naranja— y en el ciruela de la
    marca se leían como una anotación ajena a la corrección.

    Pero **no el mismo naranja**: el de la corrección, un punto más claro; el de las técnicas,
    «naranja oscuro —no marrón— todavía vivo pero un poco más condensado» (Diego). Dos
    tonos, `--cambio: #D95F00` y `--tecnica: #B84A00`. Lo que separa el naranja oscuro del
    marrón es la **saturación**, no el tono: el marrón es justo un naranja oscuro y apagado,
    así que el segundo baja de claridad manteniéndola arriba. Y así los dos oranges se
    distinguen entre sí: el cifrado de la solución y el cuadro que lo describe no son lo
    mismo.

160. **La síncopa se comprueba también en la armonización de soprano** (28/9/2026, Diego).
    La corrección del alumno la excluía con un `!esSop`, puesto cuando la regla no servía
    allí (decisión 158). Arreglada aquella, se le pide lo mismo que en los demás modos.
    - Lo que cambia es **qué hay que darle**: en la armonización de bajo basta la cifra sobre
      el bajo escrito; aquí hace falta el acorde entero, `grado|cifra`, para que pueda
      deducir el bajo.
    - Si el alumno **aún no ha puesto el grado**, no hay acorde que juzgar y se deja pasar:
      no se le señala una síncopa que todavía no ha escrito.

    **Aviso sobre el banco tal como está guardado.** El modelo de **5 fragmentos** sincopa
    —`A3-2-01`, `A3-2-03`, `A3-2-10`, `A3-3-22` y `A3-3-23`—, así que un alumno que responda
    exactamente ese modelo recibirá ahora el aviso. Es verdad —la síncopa está ahí—, pero es
    incómodo. Reanalizar esos fragmentos en el configurador repara 4; el quinto,
    `A3-3-22`, necesita cambiar una nota de la melodía (decisión 158).

161. **La semicadencia frigia, en sus dos versiones** (28/9/2026, Diego). Estaba reconocida
    a medias —solo el par final— y ahora entra entera en el repertorio de técnicas:

    - **corta**: `IV6 – V` en modo menor;
    - **larga**: `I – V6 – IV6 – V`, también en menor, y el cuadro la abarca **entera**,
      porque la fórmula se aprende como una sola cosa: la tónica y el V6 del principio
      llevan el bajo por grados hasta ese 6.º grado.

    Lo que la hace frigia es el **bajo**, que baja del 6.º grado al 5.º por **semitono** —el
    paso característico del modo—. En modo mayor la misma sucesión sale como semicadencia a
    secas, y así se ha comprobado.

    De paso, **el modo lo manda ahora la tonalidad que rige EN LA CADENCIA**, no la del final
    del fragmento: en una frase interior de una pieza que modula no tienen por qué ser la
    misma, y con la decisión 157 las frases interiores ya cadencian por su cuenta.

162. **El acorde pivote rompía el nombre de la cadencia** (28/9/2026, Diego: «la cadencia de
    la imagen es auténtica perfecta… corrígelo»). El fragmento era `A4-10-05`, en
    armonización de bajo: `I – IV – V6/5̸ – V – I` en Sol M, con la soprano acabando en la
    **tónica** y la dominante en **estado fundamental** —perfecta de manual—, y salía
    rotulada **imperfecta**.

    El motivo no estaba en la regla sino en lo que le llegaba. Cuando el alumno falla la
    cifra, el detector toma el grado del modelo de `r.modeloRomano`; y en un acorde **pivote**
    ese campo viene como **cadena compuesta con las dos lecturas**, `«I = V»`. Con eso, la
    comprobación «¿es el V?» no casaba con nada y la cadencia se degradaba a imperfecta. La
    nota 4 de ese fragmento es justamente el pivote de la vuelta a Sol M.

    - Ahora el grado se pide a la **pareja modelo** de esa nota —`Ejercicios.gradoDe` sobre
      `Ejercicios.parejas`—, que lo da limpio y en la tonalidad que rige.
    - Y `tecnicas.js` pone una **barandilla**: si le llega el compuesto, se queda con la
      lectura de después del `=`, que es la de la tonalidad vigente. Quien llama debe mandar
      un romano limpio, pero más vale leer el que toca que no reconocer ninguno.

    **Medido**: en el banco, las cadencias auténticas perfectas pasan de 20 a **21** y las
    imperfectas de 5 a **3**; las que cambian son exactamente las que tocaban un pivote. Y se
    comprobó aparte, sin la aplicación de por medio, que `A4-10-05` da «perfecta» con la
    soprano en sol y la tónica en Sol.

163. **Nada reanaliza un fragmento del banco por su cuenta** (28/9/2026, Diego: «si yo
    asigno algo a un fragmento no puedes modificarlo, porque mi criterio es experto y el
    tuyo es ciego aplicando reglas que aún no están bien formuladas»). Tiene razón, y había
    **dos caminos silenciosos** por los que el motor le borraba el trabajo:

    - Cambiar los **acordes de la lección**, la casilla **«Fórmula T S T»** o el selector de
      **funciones de la ficha** con un fragmento abierto disparaba `analizar(true, true)`:
      un reanálisis completo que sustituía las cifras asignadas a mano, sin avisar. Ahora,
      **si el fragmento viene del banco** (`estado.banco`), no se reanaliza: se avisa y queda
      el botón «Analizar la melodía» para quien de verdad lo quiera.
    - `fundir()`, al reimportar un fragmento **ya presente** con las dos voces y **otra
      tonalidad**, reemplaza la entrada entera —respuestas incluidas—. Tiene motivo: las
      viejas estaban leídas en una tonalidad equivocada. Pero pasaba callando. Ahora se
      anotan los identificadores y se dicen aparte, en un aviso propio: «OJO: N fragmentos
      venían en otra tonalidad y se han reemplazado enteros… Si los tenías revisados,
      vuelve a revisarlos».

    **Lo que ya estaba bien y conviene dejar escrito**: la pantalla del alumno **nunca**
    reanaliza. `Banco.ejercicio` sirve las respuestas guardadas tal cual; el motor se llama
    solo para la explicación del globo y para «Escuchar propuesta», y esa explicación se
    muestra **únicamente cuando el motor coincide con el modelo guardado**.

    **Comprobado sobre el archivo**, para poder afirmarlo y no suponerlo: de las 1304 notas
    guardadas en `banco.json`, **85 se apartan de lo que el motor propondría hoy** —65 en el
    bajo (39 fragmentos) y 20 en la soprano (15 fragmentos)—. Esas discrepancias son la mano
    de Diego: si algo hubiera reescrito sus asignaciones, el archivo coincidiría con el motor
    al cien por cien.

164. **Botón a la hoja de respuestas** (28/9/2026, Diego). En la cabecera del configurador,
    junto a «Ir a la página del alumno», aparece **«Ver los resultados →»** cuando su
    dirección está puesta, abajo en «Recogida de resultados».
    - La dirección se guarda **solo en el navegador** (`armonizar.respuestas`) y **no entra
      en `envio.json`**, a propósito: ese archivo se sube a GitHub y la hoja es del profesor.
    - Se aceptan direcciones de Hojas de cálculo, Documentos y Drive; cualquier otra cosa no
      enciende el botón.

165. **«Sonido fundamental» y «cifrado interválico»** (29/9/2026, Diego: «no digas *grado +
    cifra* sino sonido fundamental, en vez de grado, y cifrado armónico, en vez de cifra»;
    y, al verlo puesto, «cifrado armónico, mejor cifrado interválico o cifrado barroco» →
    elige **interválico**, y **sonido fundamental** se queda a secas).
    Cambia el vocabulario de todo lo que se lee, en la pantalla del alumno y en el
    configurador: la paleta de romanos pasa a **«Sonido fundamental»** (en el móvil,
    «Fundamental»), la de cifras a **«Cifrado interválico»**, el renglón de referencia a
    «Sonidos fundamentales en este ejercicio», el plegable del móvil a «Fundamentales y
    cifrados», y las frases del enunciado, de la corrección y de la solución se rehacen en
    consecuencia; en el informe que se envía, las columnas de fallo son ahora `fundamental`
    y `cifrado`.
    - **No cambia** el *grado de la escala del bajo* —los circulitos de Gjerdingen—, que ahí
      sí es un grado: se sigue llamando así en la pantalla y en el configurador.
    - Tampoco cambian los identificadores internos (`romano`, `cifra`): el vocabulario es de
      lo que se lee, no del código.

166. **EL SELLO: un fragmento cerrado es criterio del profesor** (29/9/2026, Diego: «prefiero
    empezar por establecer el procedimiento técnico para poder señalar un fragmento como
    *cerrado* y revisarlos todos a partir de ahí»). La decisión 163 tapó los dos caminos
    conocidos; esta cambia la regla de fondo: **el banco deja de ser algo en lo que hay que
    confiar y pasa a ser algo que se comprueba**.

    - Un fragmento cerrado guarda dos campos nuevos: **`cerrado`**, la fecha en que el
      profesor lo firmó, y **`huella`**, 16 dígitos hexadecimales sacados de su contenido
      armónico —tonalidad, compás y, de cada voz, su música, sus modulaciones y sus cifrados
      admisibles con el modelo delante—. **No** entra el repertorio de la lección, que se
      cambia a propósito desde otro sitio y haría saltar avisos falsos.
    - **Nada del programa reescribe un fragmento cerrado.** «Analizar» se niega y lo dice;
      «Guardar los cambios en el banco» se desactiva; `fundir()` lo deja intacto al importar
      —incluso el reemplazo por cambio de tonalidad— y lo cuenta al terminar. Para tocarlo
      hay que pulsar **«Reabrir para cambiarlo»**, que es un gesto del profesor.
    - **La huella se comprueba sola**: al abrir el configurador y al cargar un `banco.json`
      se recalculan todas las de los cerrados y, si alguna no cuadra, salta un aviso con los
      identificadores delante y la fila sale marcada en la tabla. Si ese aviso no aparece, lo
      que hay es exactamente lo que se firmó.
    - **La cola de repaso**: sobre la tabla del banco, «Repaso» con «Ver todos · Solo los que
      están sin cerrar · Solo los cerrados», y el contador «N de 140 fragmentos cerrados».
      Filtra **la tabla y las flechas de recorrido, no la ficha**. Al cerrar el fragmento en
      revisión con la cola puesta en «sin cerrar», se pasa solo al siguiente: repasar ciento
      y pico fragmentos es mirar, firmar, siguiente.
    - Cerrar exige no tener cambios sin guardar: primero «Guardar los cambios en el banco».

167. **El configurador enseña LAS DOS VOCES del fragmento** (29/9/2026, Diego: «al revisar
    el fragmento quiero conocer qué dos voces suministré, a la vez que los acordes que han
    sido asignados»). Hasta aquí la vista previa enseñaba **una sola**: la del tipo de
    ejercicio elegido en el filtro. En armonización de bajo se veía su bajo y las tres voces
    superiores las ponía el motor a su gusto —su soprano no se dibujaba—; en armonización de
    soprano se veía su melodía y **un bajo deducido**, no el suyo, que ni se dibujaba ni se
    usaba. Su soprano intervenía solo en un sitio discreto: `preferir()`, que pone delante
    como modelo el cifrado que contiene la nota que suena a la vez en la otra voz.

    - Ahora, cuando el fragmento tiene las dos voces y **comparten ritmo**, se fuerzan como
      **voces extremas** de la realización: su bajo abajo (`opciones.bajos`), su soprano
      arriba (`opciones.sopranos`), y el motor escribe solo tenor y contralto.
    - **Las voces del profesor van en morado** (`--voz-dada: #9412DC`, hermano hondo de
      `--marca`); las del motor, en negro; el rojo del error manda sobre los dos.
    - La vista previa deja de ser un dibujo y pasa a ser **una comprobación**: se pasa
      `Realizacion.auditar` sobre la realización con las dos voces dadas y los acordes que
      chocan salen en rojo, con la lista de problemas bajo la partitura.
    - **Medido antes de hacerlo**: de los 140 fragmentos, 110 tienen las dos voces y **104
      de esos comparten ritmo** —mismo número de ataques y en los mismos tiempos—, así que
      una sola rejilla de acordes vale. Los seis que no (`A3-1-29`, `A3-2-11`, `A3-3-04`,
      `A3-5-11`, `A4-11-01`, `A4-11-07`) se dicen bajo la partitura y se dejan como estaban.
    - **Solo el configurador**, por ahora. La pantalla del alumno no cambia: queda anotado
      que en análisis y audición la realización podría llevar también sus voces extremas, y
      que la solución de un ejercicio de soprano podría escribir su bajo en vez del deducido.
    - De paso, un fallo de orden: `cargarDelBanco` apuntaba `estado.banco` **al final**, de
      modo que la vista previa se dibujaba sin saber de qué fragmento venía y la otra voz
      llegaba un paso tarde. Ahora se apunta antes de pintar.

169. **Lo que da el ejercicio, en color; lo que sale de lo que escribe el alumno, en negro**
    (29/9/2026, Diego: «destacar en morado las notas propuestas por el ejercicio —y los
    circulitos del mismo color—, de manera que se distinga fácilmente lo propuesto de lo
    escrito por el estudiante»). Sale de un desajuste que había creado la 167: en el
    configurador el bajo pasaba a morado y **sus circulitos de grado seguían en negro**, que
    es justo al revés.
    - **El circulito del grado toma el color de la voz que anota.** Con el bajo dado, en
      color como él; con el bajo deducido de los acordes del alumno, en negro.
    - **Armonización de bajo**: el bajo y sus grados, en color; la realización que sale de
      su cifrado, en negro. **Armonización de soprano**: la melodía, en color; el bajo
      deducido y las voces de en medio, en negro.
    - **Análisis y audición, en negro entero.** El color solo dice algo cuando en la misma
      partitura hay también algo del alumno; ahí no escribe ninguna nota —se le dan el bajo
      y la realización y solo los nombra—, así que todo iría en color y el color dejaría de
      distinguir nada.
    - En el configurador, las dos voces del profesor en color y el tenor y la contralto del
      motor en negro, como en la 167.

170. **El candado, solo cuando está cerrado** (29/9/2026, Diego). La chapa junto a la
    partitura llevaba un candado abierto cuando el fragmento no estaba firmado, y confundía:
    un candado dibujado se lee como «aquí hay cerradura», esté o no echada. Ahora, sin
    cerrar, no hay candado; cerrado, 🔒 con su fecha.

171. **La sensible sube a la tónica salvo que el acorde se quede sin quinta** (29/9/2026,
    Diego, sobre `A3-1-22`: «aquí no resuelves la sensible pero podrías hacerlo»). En ese
    fragmento, en Fa M y con su melodía en la tercera (la), la séptima si♭ del V7 baja a la
    y la sensible mi se va al do en vez de subir al fa. Reconstruido el caso, resolverla
    dejaría la tónica en fa – la – fa – la: **sin quinta y con la tercera doblada**, una
    disposición que el motor no genera nunca.
    - **La regla queda así**: la sensible sube siempre en la soprano; en las voces
      interiores sube también, salvo cuando es la única voz que sostiene la quinta del
      acorde, y entonces puede bajar a ella para que la tríada quede completa (la excepción
      clásica que admiten Aldwell y Schachter). En el bajo no se mira: la Regla de la octava
      lo hace descender del 7.º al 6.º en la escala descendente, que ahí es lo correcto.
    - **El auditor pasa a avisar también en el tenor y la contralto**, pero solo cuando
      subir era posible. Antes callaba siempre fuera de la soprano, y por eso la línea de la
      vista previa decía «sin problemas de conducción» en el caso que Diego señaló.
    - **El motor NO cambia**, y está medido: subir el peso de la sensible en las voces
      interiores de 6 a 30 quita **un** aviso de sensible y añade **dos** de quinta u octava
      por movimiento directo (aparece `A4-10-07`). Cambiar una falta por dos peores no es un
      arreglo, así que se deja como está y se escribe la regla.
    - **Lo que el cambio destapa**, con las dos voces forzadas: cuatro sensibles sin
      resolver en las realizaciones modelo —`A3-2-01` (acorde 6), `A4-11-01` (13) y
      `A4-11-06` (7 y 16)—, de las que dos se ven también en la pantalla del alumno. No son
      faltas nuevas: son faltas que hasta ahora nadie decía.

172. **El unísono entre el bajo y el tenor** (29/9/2026, Diego, sobre `A3-2-01`: «podrías
    hacer en la mano derecha, penúltimo acorde, sol2 si2 re3; el unísono está justificado y
    sería correcto»). El tenor tenía que estar **estrictamente por encima del bajo**
    (`desde(v[0], mb, true)`), así que la disposición que él propone —el tenor doblando el
    bajo en la misma nota— no se generaba nunca. Sin ella, en el V de `A3-2-01` el motor no
    tenía más salida que juntar contralto y soprano en re4, y de ahí salían **octavas
    seguidas** al resolver en el I.
    - Ahora el tenor puede ir al unísono con el bajo. Lleva coste propio (20; 60 en el acorde
      final, donde cerrar juntando dos voces no vale), de modo que aparece solo cuando evita
      algo peor.
    - `A3-2-01` pasa a ser exactamente lo que él escribió: sol3 (bajo) · sol3 · si3 · re4, y
      el fragmento se queda **sin ningún aviso**: desaparecen a la vez las octavas seguidas y
      la sensible sin resolver, porque ahora el si está en la contralto y sube al do.
    - **Medido sobre los 140 fragmentos** antes de aplicarlo, con las dos voces forzadas: los
      avisos bajan de 38 a 33 y los fragmentos con algún aviso de 24 a 20. **Ninguno empeora**
      —8as 2→1, sensible 4→3, directa 9→8, séptima 10→8, el resto igual—. Es el primer cambio
      del motor de esta tanda que mejora sin contrapartida.
    - No hace falta tocar el banco: la realización no es dato guardado, se recalcula. Las
      cifras que Diego tenía asignadas en `A3-2-01` eran correctas; lo que estaba mal era la
      realización.

173. **El cambio de posición del mismo acorde, reconocido de verdad** (29/9/2026, Diego,
    sobre `A3-4-11` y `A3-4-12`: «señalas error por movimiento directo, pero es la excepción
    por cambio de posición del acorde»). La excepción estaba escrita en el auditor —los
    directos no se señalan cuando el acorde no cambia— pero **no llegaba a aplicarse casi
    nunca**: comparaba las cuatro voces CON SUS DUPLICACIONES. En `A3-4-11`, el II6 da
    `2,5,5,9` y el II en estado fundamental `2,5,9,9`; mismo acorde, distinto multiconjunto,
    así que el programa los tomaba por acordes distintos y señalaba la quinta directa.
    - Ahora se compara el **conjunto** de notas, sin duplicaciones: `2,5,9` contra `2,5,9`.
    - Vale para todo lo que colgaba de esa condición, no solo para los directos: tampoco se
      le pide a la séptima que resuelva ni a la sensible que suba mientras la armonía no
      cambie, que es lo correcto.
    - **Medido**: `A3-4-11` y `A3-4-12` se quedan **sin ningún aviso**, los directos bajan de
      8 a 6 y **no aparece ninguno nuevo**. Con el banco en 139 fragmentos, el total queda en
      30 avisos repartidos por 17 fragmentos.

174. **Cada voz tiene su propia lista de admisibles, y ahora se ve** (29/9/2026, Diego,
    sobre `A3-5-02`: «si se armoniza la soprano sola solo se podrá armonizar ese acorde con
    II6, pero si se armoniza el bajo solo también se podría usar el IV… ¿qué se puede
    hacer?»).
    - **No había nada que arreglar en el modelo de datos**: el banco guarda `bajo.respuestas`
      y `soprano.respuestas` por separado desde siempre, y en ese mismo fragmento ya decían
      lo que él quiere. Nota 3: el bajo admite **II6 y IV**, la melodía solo **II 5/3 y II6**.
      Nota 4: el bajo admite **I6/4, V y V7**, la melodía solo **I6/4 y IV**. En análisis y
      audición, donde se ven las dos voces y suena un solo acorde, la corrección exige el
      acorde modelo exacto (`exigeAcordeExacto`), así que tampoco hay ambigüedad.
    - Lo que faltaba era **verlo**: el configurador enseña solo la lista de la voz que se
      revisa —la del tipo de ejercicio elegido arriba— y por eso parecía haber una sola.
    - Nueva columna en la tabla de revisión, **«El bajo admite» / «La melodía admite»**: los
      admisibles de la otra voz en esa misma nota, con su cifrado, el modelo destacado, en
      gris y solo de lectura. Aparece únicamente cuando el fragmento tiene las dos voces y
      comparten ritmo; si no, las notas no se corresponden una a una y comparar no
      significaría nada.
    - **Medido de paso**, sobre los 103 fragmentos con las dos voces alineadas (461 notas):
      **303** tienen el mismo modelo en las dos voces; **116** difieren solo en el cifrado con
      el mismo fundamental —casi todas V contra V7, el mismo acorde con la séptima o sin
      ella—; y **42** tienen **acordes distintos**, es decir, el fragmento dice una cosa al
      armonizar el bajo y otra al armonizar la melodía. No es necesariamente un error —son
      dos ejercicios distintos y en cada uno falta la otra voz—, pero conviene saber si es a
      propósito. Ejemplos: `A3-4-03` nota 4 (bajo II6 · soprano IV), `A3-6-01` nota 3 (bajo IV
      · soprano I6/4), `A4-11-06` nota 15 (bajo V · soprano II).

175. **«Revisando: el bajo · la melodía», junto al editor de fragmentos** (29/9/2026,
    Diego: «¿dónde está ese desplegable que permite cambiar de lista?… no quiero que decida
    el de A, está muy lejos del editor del banco»). No existía tal desplegable: la voz la
    decidía el de «A · Preparar una ficha» y **solo en el instante de pulsar «Cargar»**,
    porque `cargarDelBanco(e, modo)` recibe el modo una vez. Con el fragmento ya abierto,
    cambiar aquel desplegable no hacía nada, y además metía dos tareas distintas —preparar
    una ficha y revisar el banco— en el mismo control.
    - Mando propio bajo el título «El fragmento en curso», encima del cuadro de texto:
      dos botones que recargan **el mismo fragmento en la otra voz**, sin tocar el filtro de
      arriba. El botón de la voz que el fragmento no tiene escrita sale desactivado.
    - Conserva el tipo de ejercicio elegido si ya corresponde a esa voz —análisis, audición
      y armonización de bajo van todos con el bajo—, para no cambiar las opciones del paso 3
      sin motivo.
    - Avisa antes de cambiar si hay cambios sin guardar, como las flechas de recorrido.

274. **La práctica se guarda sola: el registro sustituye al envío** (Diego, 21 y 22/12/2026).
    Deroga lo que las decisiones 61, 64 y 264 dicen del envío por formulario, y lo que la 234 y
    la 245 dicen de `envio.json`, que deja de existir.
    - **Quién habla con el registro**: solo `js/puente.js`. La pieza común vive en otro
      repositorio, `djvgon/puente-de-mando`, y no sabe nada de armonía. Si no carga o falla, se
      practica igual, sin guardar y diciéndolo.
    - **Entrar.** Una ficha (`#f=`) o un ejercicio (`#e=`) repartidos piden haber entrado; la
      práctica libre y `#ej=`, no. `await Puente.preparar()` va antes de leer la dirección,
      porque al volver de Google es la pieza la que repone la ficha.
    - **Qué se guarda.** La pasada, al abrir la ficha: título, lecciones como dato, filtro y
      fragmentos. Una foto en cada «Comprobar». Las ayudas, las escuchas, los controles y «Ver la
      solución», por la pulsación. Al terminar, los valores de `Envio.valores`, los mismos que
      rellenaban el formulario, con el nombre vacío. Nunca un nombre ni un correo.
    - **El formato de cada dato está declarado** en `puente-de-mando`,
      `base-de-datos/` (`002-armonizar.sql` y `006-contrapunto.sql`): un campo de más y la base de datos lo rechaza.
    - **Ya no hay puerta.** Se guarda toda ficha terminada. El mínimo lo da la hoja de Diego a
      través de `Puente.liston()` y solo informa; sin mínimo no hay dragón.
    - **Retomar.** `armonizar.ficha` lleva también el identificador de la pasada. El ejercicio a
      medias conserva su primer intento, y una ficha de otra persona no se retoma ni se enseña.

272. **El bajo deducido en el acorde pivote: cada acorde se construye en SU tono**
    (28/10/2026, Diego, revisando A-14-01: «el acorde 15 está mal. El bajo no debería ser fa,
    pues el acorde seleccionado por defecto es tónica de la menor, así que debería ser la» y
    «el acorde 8, por ejemplo: solo tiene asignado, en Do Mayor, el VI en estado fundamental
    y, sin embargo, añade do - mi - sol - la. Ese sol no debería aparecer en ningún caso».)
    - **Qué pasaba.** En la melodía de soprano el acorde se guarda como pareja «grado|cifra»
      YA ESCRITA en la tonalidad que rige en esa nota, y el bajo se deduce de las dos cosas
      (`Ejercicios.bajosDe`). En el **acorde pivote** la casilla se parte en dos (decisión 95)
      y la mitad de arriba lleva el grado leído en la tonalidad que **termina**: eso es lo que
      hay que enseñar, y es lo que el revisor del configurador —y la pantalla del alumno— le
      estaban pasando a `bajosDe`, que lo resuelve en la tonalidad que **rige**. Un grado sin
      su tonalidad no nombra un acorde: con la lectura cambiada no salía otro rótulo, salía
      **otro acorde**.
    - **Es la decisión 188 otra vez.** Aquella lo arregló para las parejas admisibles —«el VI
      de Do M, la–do–mi, salía fa–la–do al leerlo en la menor»— y dejó sin arreglar el camino
      del bajo deducido. Los dos acordes que señaló Diego son los dos sentidos del mismo
      error:

      | | Asignado | Qué salía | Qué sale ahora |
      |---|---|---|---|
      | nota 8 | VI 5/3 en Do M (la–do–mi) | bajo **do**, y sonaba do–mi–sol–la | bajo **la**, la–do–mi |
      | nota 15 | I 6 en la menor (la–do–mi) | bajo la, y sonaba **fa–la–do** | bajo **do**, la–do–mi |

    - **Dónde se arregla.** El rótulo del pivote se queda como está; lo que cambia es que el
      bajo se deduce de la lectura **en el tono que rige**: `romanosBajo` en la vista previa
      del configurador, y `romanoDelBajo` en `app.js`, que en un pivote toma la mitad de abajo
      de la casilla (`romanos2`), que es la que se juzga en la tonalidad que rige. Mientras esa
      mitad no esté puesta no hay grado con el que deducir el bajo, y es mejor no dibujar
      acorde que dibujar otro. El contrato queda escrito en `bajosDe`.
    - **Medido sobre el banco entero**: 135 fragmentos de melodía de soprano, 10 con acorde
      pivote, 736 notas. En todas, el bajo es ahora el del acorde construido en su tono y
      **ninguna voz canta una nota ajena al acorde**. Los avisos de paralelas de la realización
      modelo pasan de 8 a 7 y cambian de sitio: no es efecto del arreglo, son los acordes
      asignados.
    - **Comprobación nueva**: `herramientas-interfaz/probar-bajo-en-pivote.js`, sin navegador
      —los cuatro módulos del motor son JavaScript puro—. Barre el banco, comprueba las dos
      cosas de arriba y deja a la vista, en cada pasada, los fragmentos cuya realización modelo
      tiene paralelas.
    - **Lo que NO se toca: los acordes que asigna Diego.** Con I 6 como primera pareja de la
      nota 15 de A-14-01 el bajo es do —la tercera del acorde— y, contra la soprano, que
      también hace do → re, salen octavas entre el bajo y la soprano (15→16). Con I 5/3
      delante, el bajo es la y la paralela desaparece. Eso lo decide él.

270. **Cada fragmento se presenta en SU posición melódica, no todos en la fundamental**
    (23/10/2026, Diego: «en los fragmentos de análisis, especialmente en la lección 5, donde
    todos los fragmentos son idénticos o muy similares (I - V - I), si todos se muestran en
    posición melódica de fundamental, todos resultan idénticos en la realización armónica y
    el alumno no practica reconocer los acordes. Entonces, lo bueno sería que, de manera no
    predecible, la realización de cada fragmento se presente en una de las tres posibilidades
    de disposición melódica: Fund., 3ª o 5ª».)
    - **El atajo que se rompe.** No era que el alumno acertara sin saber: era que no le hacía
      falta mirar los acordes. Medido: los fragmentos A-5-01 a A-5-07 daban **la misma
      soprano, nota por nota** (do4 · si3 · do4). Reconocido el dibujo, el ejercicio se
      resolvía de memoria.
    - **Las tres posiciones ya existían** —el mando «Posición melódica», Fund. · 3.ª · 5.ª, de
      la decisión 146, y el parámetro `rotacion` de `Realizacion.realizar`—. Lo que pasaba es
      que `estado.rotacion` nacía en 0 y nadie la elegía nunca.
    - **La posición es una propiedad del fragmento, no un sorteo** (Diego eligió entre las dos
      maneras): sale del número de su identificador, en rueda, de modo que en cada lección hay
      un tercio en cada posición. Así dos alumnos con el mismo fragmento ven lo mismo —se
      puede hablar de él en clase— y, al volver sobre él, lo reconoce. La variedad la da la
      ficha, que toma varios fragmentos y por fuerza los mezcla: en el tema 5, los seis
      primeros salen 3.ª · 5.ª · Fund. · 3.ª · 5.ª · Fund.
    - **Solo entre las posiciones limpias.** Realizar en una posición puede sacar paralelas o
      un aviso de la auditoría, y en análisis la realización es el **modelo** que el alumno
      mira: enseñarle unas octavas seguidas sería enseñarle el error. Se prueban las tres
      empezando por la que le toca y se toma la primera sin un solo aviso.
    - **Medido sobre el banco entero**, las tres posiciones de los 139 fragmentos que dan
      ejercicio de análisis: **131 están impecables en las tres** y los **33 del tema 5**,
      también. En total, los avisos del banco son 6 con la fundamental (lo publicado hasta
      hoy), 2 con la 3.ª y 7 con la 5.ª: el cambio no empeora. Los cinco fragmentos en que
      alguna posición distinta de la fundamental añade un aviso son A-11-08, A-13-03, A-13-06,
      A-14-01 y A-14-08, y la rueda se los salta.
    - **Si ninguna está limpia, la menos mala, no la de turno.** Hoy el único caso es
      **A-14-08**, que ya trae un aviso de séptima por salto en la fundamental; ahí la
      fundamental es la que menos avisos da y es la que se sirve. Quedarse con la de turno
      habría empeorado a propósito un fragmento que nadie pidió empeorar. Las paralelas pesan
      diez veces más que un aviso: son lo que no se puede enseñar.
    - **Dónde se decide**: en `Banco.ejercicio`, al servir el ejercicio, en el campo
      `ej.posicion`. **No se guarda en `banco.json`**: se recalcula, así que no hay dato que
      se quede desfasado, no se mueve ninguna huella y no hay que volver a publicar el banco.
      `app.js` lo lee al cargar (`estado.rotacion`) y el configurador lo usa en la vista
      previa, para que no prometa una cosa y el alumno vea otra.
    - **Solo en análisis y audición** (Diego). En las dos armonizaciones la realización la
      escribe el alumno, y con la melodía dada no hay posición que elegir —«la realización
      lleva la melodía fija en la soprano, sin posición inicial»—. Tampoco en los tres
      fragmentos que traen las cuatro voces escritas por Diego (A-8-15, A-8-17, A-14-09): ahí
      manda su escritura y la realización ni se calcula.
    - **El mando se queda** (Diego: «si quiere cambiarlo, que pueda cambiarlo; no creo que lo
      hagan, porque hay varios fragmentos en cada ficha»). Lo que cambia es con qué se
      encuentra al abrir, no lo que puede hacer.
    - **Ninguna respuesta correcta cambia**: el cifrado y el grado salen del bajo, no de qué
      nota va arriba. Nada de lo ya calificado queda mal.
    - Comprobación nueva, `herramientas-interfaz/probar-posicion-melodica.js`.

269. **La etiqueta del enlace en Classroom: primero el modo**
    (23/10/2026, Diego: «cuando copio la URL de la tarea y la pego en el enlace adjunto a una
    tarea de Google Classroom, el título que le pone Google Classroom al enlace es "Práctica
    armónica - Análisis armónico". Esto hace difícil, cuando hay varios enlaces y solo se
    muestra el principio de la cadena, identificar de qué tipo de tarea se trata —porque en
    todos los enlaces se muestra "Práctica armón...". Quiero que aparezca solo el modo de la
    tarea».)
    - **Las portadas existen justamente para esto** (decisión 58): el `#f=…` del enlace no
      viaja al servidor, así que la etiqueta no puede salir de él y hace falta una dirección
      por tipo de ejercicio. Lo que se arregla ahora es que esa etiqueta **empiece por lo que
      distingue**, no por lo que comparten.
    - Los cinco rótulos, en el `<title>` y en el **`og:title`** —que es el que lee Classroom
      cuando está—, con las palabras de Diego donde las dio:

      | Página | Antes | Ahora |
      |---|---|---|
      | `analisis.html` | Práctica armónica · Análisis armónico | **Análisis armónico** |
      | `audicion.html` | Práctica armónica · Reconocimiento auditivo | **Reconocimiento auditivo** |
      | `armonizacion-bajo.html` | Práctica armónica · Armonización de melodía de bajo | **Bajo - Armonización** |
      | `armonizacion-soprano.html` | Práctica armónica · Armonización de melodía de soprano | **Soprano - Armonización** |
      | `contrapunto.html` | Práctica armónica · Contrapunto | **Contrapunto** |

    - **La voz va delante en las dos armonizaciones** («Bajo - Armonización», no
      «Armonización de bajo»), que es lo que pidió Diego y es lo que hace falta: cortadas a
      ocho caracteres, las cinco se distinguen —`Análisis` · `Reconoci` · `Bajo - A` ·
      `Soprano ` · `Contrapu`—, y con el nombre de la aplicación delante no se distinguía
      ninguna.
    - **La `description` y la `og:description` se quedan como estaban**: son la línea que
      Classroom pone debajo del rótulo y ahí sí cabe la frase entera.
    - **No se toca el reenvío** (`location.replace('index.html' + location.hash)`) ni el
      título que escribe `app.js` una vez dentro, que sigue diciendo «Práctica armónica ·
      …»: el nombre de la aplicación lo ve el alumno cuando ya ha entrado, que es donde
      estorba menos.
    - Comprobación nueva, `herramientas-interfaz/probar-titulos-portadas.js`: mira el HTML
      **tal cual, sin navegador**, porque eso es lo que lee Classroom; que los cinco se
      distingan por el principio; que el reenvío siga ahí; y que las diez páginas lleven la
      **misma** marca de versión.

268. **Fuera el «paso 3» de lo que se lee en el configurador**
    (17/10/2026, Diego, al no entender una instrucción mía que usaba ese nombre: «¿qué es el
    paso 3?».)
    - El configurador dejó de tener apartados numerados al reorganizarse en **A · Preparar
      una ficha**, **B · El banco de fragmentos** y **C · Recogida de resultados**, pero tres
      textos del bloque «Repertorio de la lección» seguían llamándolo «el paso 3». Uno de
      ellos era el **rótulo del botón**, que `js/configurador.js` escribía por encima del que
      trae el HTML.
    - Ahora el botón dice **«Dar al tema 5 el repertorio de arriba»** y la ayuda nombra el
      bloque y dice dónde se elige la lección («Qué fragmentos entran»). El nombre viejo se
      queda solo en los comentarios del código y en este documento, como abreviatura.
    - Comprobación nueva, `herramientas-interfaz/probar-rotulo-repertorio.js` (11
      comprobaciones), que además mira que no quede ningún «paso 3» a la vista en la página.

267. **El apunte del retardo: dos renglones, debajo de su rótulo y centrado con él**
    (16/10/2026, Diego, mejorando lo que enseña «Ver la solución»: «el texto *se vuelve
    disonante con respecto a la nota real* ha de estar en dos renglones y centrado con
    “nota retardada”, y debajo de “nota retardada”, tanto si esta va en la voz superior
    como si va en la inferior».)
    - **«Debajo» es debajo en la pantalla, no «hacia fuera»**, y ahí estaba el fallo. El
      apunte se ponía siempre en el renglón de dentro —el más cercano a las notas—, de modo
      que con la retardada en la voz de arriba quedaba debajo de su rótulo, como debe, pero
      con la retardada en la voz de abajo quedaba **encima**. Ahora se mira el lado: arriba
      del pentagrama son los NOMBRES los que se apartan hacia fuera y el apunte ocupa los
      renglones de en medio; debajo del pentagrama el rótulo se queda donde estaba y el
      apunte crece hacia abajo.
    - **El apunte puede traer varias líneas**: `etiquetas[].apunte` admite ahora una lista
      además de un texto suelto, y cada línea es un renglón. El del retardo va en dos,
      «(se vuelve disonante» · «con respecto a la nota real)», y las dos van centradas en la
      misma vertical que el rótulo.
    - El alto del dibujo se mide con las líneas que haya (`AIRE` crece un renglón por cada
      una de más), así que el apunte nunca se sale del recuadro ni pisa el ▶ de arriba.
    - Comprobado en los dos sentidos —retardada en la voz alta (6–7–6) y en la baja
      (3–2–3)—: `probar-pagina-contrapunto.js` sube a **154** comprobaciones, con tres
      nuevas que miran que el apunte esté debajo, centrado y en orden.

266. **El título de la `Co-1`, el enunciado de la cadena y qué voz se le da**
    (16/10/2026, Diego, al ir a repartir los ejercicios a Co5, con su cuaderno delante.)
    - **La lección se llama «Retardos (a 2 voces)»**, y se numera **«Unidad 2»**, no
      «Tema 1». Sale de otro cuaderno suyo —*Esquemas a dos y tres voces para elaborar un
      preludio barroco*—, donde los retardos son la Unidad 2; llamarla «Tema 1» sería
      mentirle al alumno, que tiene ese cuaderno delante. De ahí la tabla `CUADERNOS` de
      `js/banco.js`, que dice con qué palabra se numera una lección y de qué cuaderno viene,
      y que `rotuloLeccion` consulta antes de escribir «Tema». Las lecciones `A-` no se
      enteran: siguen diciendo «Tema 5 · I, V y V7».
    - **El nombre del cuaderno, entre paréntesis en la franja de arriba** (Diego: «de manera
      similar a cómo se indica en las tareas de práctica armónica el tema del libro»). Va
      también en el título emergente, por si la pantalla lo recorta.
    - **El «(a 2 voces)» no es un adorno**: esa Unidad 2 tiene cuatro apartados y la
      aplicación hace hoy solo los dos de dos voces —el 7–6 (nuestros 6–7–6 y 3–7–3) y el
      bajo ligado (3–2–3)—. El Fabordón 7–6 y el bajo ligado a tres voces, no. El título lo
      dice para no prometer de más; cuando entren, se quita.
    - **El enunciado de la cadena**, en el registro del Workbook de IJzerman —imperativo,
      corto, con la cuenta delante— y con palabras propias: de ese Workbook no se copian ni
      enunciados ni realizaciones. Queda: «Realiza la voz superior sobre este bajo: {n}
      retardos 7–6 encadenados y una cadencia compuesta al final.»
    - **Y LA VOZ QUE SE DA PUEDE SER CUALQUIERA DE LAS DOS** (Diego: «me gustaría que la
      melodía propuesta no fuera solo la inferior —a la manera que lo plantea también
      IJzerman en su Workbook—, que pueda ser tanto la inferior como la superior»). Con la
      superior dada, el enunciado pasa a «Realiza la voz inferior bajo esta melodía: …».
      - La cadena generada **es exactamente la misma**: lo único que cambia es qué mitad ve
        escrita el alumno, qué mitad escribe y, con ella, qué ligaduras se le piden. Vive en
        `cadena.voz` —la voz DADA—, que se marca al repartir (`Cadenas.elegir`) y no al
        generar; sin decir nada es `'baja'`, que es como nació, de modo que los enlaces de
        ficha repartidos antes siguen valiendo.
      - La corrección pide las ligaduras **de la voz que escribe**, sea cual sea: mensaje
        nuevo `ligadurasBaja` junto al `ligadurasAlta` de siempre.
      - **Mando en el configurador**, solo con «Cadena de retardos» elegida: «Qué voz se da»
        — una de las dos al azar (por defecto), la inferior, o la superior—. En el enlace
        viaja solo cuando no es la inferior.
    - **Lo que NO cambia, por decisión suya del mismo día**: el nivel difícil **no dice en
      qué voz va la nota dada** —y la barra divisoria tampoco la delata, como él mismo se
      corrigió: una nota en parte fuerte puede ser la retardada si viene ligada—; **la
      cadena no lleva niveles de dificultad**, porque con una voz entera dada la respuesta
      es única; y en contrapunto **las dos voces suenan sin doblar**, que ya era así. En
      armonización, en cambio, **el bajo se sigue doblando a la octava grave** (Diego: «ayuda
      en los ejercicios de audición y en subrayar la importancia del bajo»), con lo que
      queda cerrada la pregunta que dejó abierta la decisión 256.
    - Comprobado: `herramientas-contrapunto/probar-cadena-voz.js`, nuevo, **28
      comprobaciones** en un navegador; y al día `probar-pagina-contrapunto.js` y
      `probar-modo-contrapunto.js`.

265. **La variante «5a» del tema 5: primeros pasos con I y V**
    (16/10/2026, Diego: «necesito una lección 5a, previa a la que hay, en la que solo
    aparezcan fragmentos con acordes I o V, pero no V7, para los alumnos que acaban de
    comenzar esa lección»; y, preguntado por su forma: «no sería un nuevo tema del libro,
    sino un subconjunto que solo aparecería en el configurador o en la app».)
    - **NO ES UNA LECCIÓN.** No entra en `LECCIONES`, no tiene código propio, no cambia
      ningún identificador y **no toca `banco.json`**: ni un sello, ni una huella. Es una
      marca del FILTRO de la ficha (`sinSeptima`), que viaja en el `#f=` como cualquier
      otra y que hace dos cosas: deja fuera los fragmentos cuyo modelo usa el V7 e impone
      el repertorio de la variante al servir el ejercicio.
    - **Dónde vive**: la tabla `VARIANTES` de `js/banco.js`, hoy con una sola entrada —la
      del tema 5: repertorio `['53']`, acordes `I|53` y `V|53`, rótulo «primeros pasos:
      I y V»—. Añadir la variante de otra lección es una línea.
    - **Qué decide qué fragmentos entran**: que el MODELO quepa en la variante, mirando
      **las dos voces**. Mirar solo el bajo no basta: `etiquetas.cifras` sale de la voz
      principal, y **A-5-29** tiene el bajo cifrado 5/3 y la melodía armonizada con V7, de
      modo que en armonización de soprano le enseñaría al alumno una solución que su propia
      paleta no le deja escribir. De los **33** fragmentos del tema 5 quedan **16** —11 en
      mayor y 5 en menor, 8 sin alteraciones, 14 de nivel 1—, los mismos en los cuatro
      tipos de ejercicio.
    - **Se impone el repertorio, no se resta el V7.** El repertorio está guardado fragmento
      a fragmento, y en el tema 5 hay uno —**A-5-33**, la Séptima de Beethoven— que entró
      con el repertorio de otra lección: todas las inversiones, el II7, el VII6,
      el V/V. Quitarle el 7+ a esa lista lo dejaría casi entero; imponerle la de la variante
      lo deja donde debe. (**Resuelto el 17/10/2026**: A-5-33 lleva ya el repertorio de su
      tema —`53`, `7+`, y los acordes `I|53`, `V|53`, `V|7+`—, como los otros 32. Ninguno de
      esos dos campos entra en la huella, así que el sello del fragmento no se movió.)
    - **Lo que ve el alumno**: la cabecera y la banda dicen **«Tema 5 · primeros pasos:
      I y V»**, la paleta de cifrados trae solo la tríada y el inventario de la ficha, solo
      **I** y **V**. El V7 no aparece en ninguna parte de la pantalla. El inventario se
      recorta también en `app.js`: se construye de las entradas del banco y no del ejercicio
      servido, así que sin eso la ficha anunciaría un acorde que el alumno no puede escribir.
    - **Lo que ve el cuaderno**: el tema 5 de siempre. `ej.leccion` no se toca —es lo que
      `registro.js` manda— y el rótulo de la variante viaja aparte, en `ej.leccionVista`
      (Diego, 16/10: «la distinción sólo en el configurador»). Para distinguirlas en los
      resultados basta con darle a esa ficha un título propio, que esa columna sí viaja.
    - **El mando**: una casilla bajo «Lección», que sale **solo** cuando la lección elegida
      tiene variante y nunca con contrapunto; al cambiar de lección se desmarca sola. El
      párrafo del repertorio avisa de lo que se le quita. La casilla se guarda en el
      borrador aparte de las demás, porque el reponedor de los filtros escribe `.value` y
      esto es un `checked`.
    - Comprobado en un navegador de verdad: `3 PROYECTO/herramientas-musica-real/probar-leccion-5a.js`,
      **36 comprobaciones**, incluida la de A-5-29 y la de que lo registrado sigue siendo el
      tema 5.

264. **La ficha de contrapunto se puntúa, se envía y se puede repetir**
    (16/10/2026, Diego: «discriminar en la puntuación final entre aciertos en su primer
    intento y tras corregir; y que, al finalizar la ficha, tenga la oportunidad de ver su
    puntuación total y el porcentaje de aciertos en el primer intento y tras corregir, y de
    decidir si me lo envía —formulario de Google, como en los cuestionarios de práctica
    armónica— o repetir la tarea para mejorar la puntuación».) **Con esto el piloto está
    entero.**
    - **LA UNIDAD ES EL EJERCICIO, Y LA NOTA VA SOBRE 10** (Diego: «la puntuación del
      retardo, mejor una cifra sobre 10; si son 8, todo bien sería 10»). En la armonización
      se cuenta casilla por casilla —un fragmento de doce acordes da doce oportunidades—;
      un retardo, no: es un gesto de seis notas que o está o no está, y medio aprobado a un
      retardo que no suena como un retardo no mide nada. De modo que **cada retardo vale
      uno** y la nota sale de los acertados AL PRIMER INTENTO, llevados a 10. `registro.js`
      gana `iniciarUnidad` y `anotarUnidad`; lo demás —el reloj, el resumen, el informe, el
      envío— es el mismo de siempre.
    - **Comprobar con el ejercicio a medias no gasta el intento**: la corrección se para
      antes de contar nada y solo dice qué falta.
    - **El final de la ficha**: la caja de resultado trae la **puntuación sobre 10**, el
      desglose —«bien al primer intento: 2 de 4 (50 %) · tras corregir: 3 de 4 (75 %)»—, el
      tiempo de trabajo y **el detalle retardo a retardo** («bien a la primera», «bien en 2
      intentos», «sin acertar», «sin hacer»). En el último ejercicio el botón pasa a decir
      **«Terminar y ver mi puntuación»**.
    - **Las dos salidas**: **«Enviar al profesor»**, que abre el formulario del centro ya
      relleno —el mismo `envio.json`, el mismo formulario y la misma hoja que la práctica
      armónica, con la columna «Modo» en «Contrapunto»—, y **«Repetir la ficha»**, que
      sortea otros retardos del mismo filtro para mejorar la nota. Enviar exige la ficha
      entera (decisión 64); sin terminarla queda «Copiar el informe».
    - **Los contenidos que viajan al cuaderno** son los TIPOS de retardo:
      «Retardo 6–7–6=1/3 | Retardo 3–2–3=0/2», de modo que el profesor recibe los fallos
      repartidos por tipo sin contarlos a mano.
    - **En el cuaderno de resultados, una línea** (`MontarCuadernoPractica.gs`): la tabla
      `MODOS` gana `{ rotulo: 'Media · Contrapunto', nombre: 'Contrapunto', busca:
      ['contrapunto', 'retardo'] }`, que añade su columna de media. Hay que **volver a
      implementar** la aplicación web del cuaderno para que tome el código nuevo; la
      dirección no cambia y el acceso sigue «Solo yo».
    - La práctica libre no se registra: no tiene final ni nota que mandar.
    - Comprobado: `probar-pagina-contrapunto.js` sube a **150** comprobaciones, con una
      ficha de dos hecha entera —una bien a la primera y otra al segundo intento— que acaba
      en 5 sobre 10 y en una dirección de formulario con el nombre, el modo, el título y los
      contenidos dentro.

263. **La pantalla del alumno, con la ficha delante: seis arreglos de Diego**
    (16/10/2026, probando la ficha publicada. Van juntos porque son todos de la misma
    pantalla y de la misma sesión.)
    - **LA LIGADURA DE LA NOTA QUE SE DA ERA IMPOSIBLE, y era un error de verdad** (Diego:
      «no permite ligar la nota real que da el ejercicio… y dice que está mal, pero no es
      verdad, está bien el ejercicio, lo que pasa es que se ha bloqueado»). En el 6–7–6 de
      la **dirección B** la nota real que se da es justamente la que **se queda ligada** en
      la resolución, de modo que esa ligadura es parte de lo que hay que escribir. El botón
      la daba por intocable junto con la altura de la nota. Ahora: **la altura de una nota
      dada no se mueve; su ligadura es del alumno.** Lo único que se sigue impidiendo es
      ligar dos notas dadas que son distintas y las ligaduras que vienen dadas (el bajo de
      la cadena).
    - **Y UNA NOTA DADA NO SE SOBRESCRIBE NUNCA**, ni siquiera a través de una ligadura. El
      código copiaba la nota de delante sobre la de detrás al ligar, de modo que ligar hacia
      la nota del enunciado la machacaba con la del alumno y el ejercicio se corregía contra
      una nota que ya no era la que se había dado. Ahora manda la dada, y en `ponNota` las
      dadas quedan fuera del reparto.
    - **La nota del enunciado nunca se pinta en rojo** (Diego: «la nota, o notas, que da el
      ejercicio siempre debería aparecer en morado, para que no haya confusión»). La
      corrección marcaba la columna entera, la nota dada incluida, que por definición no
      puede estar mal.
    - **El comentario nombra la nota real y la retardada** (Diego: «ayudaría que, al indicar
      "la nota real", dijera específicamente el nombre de la nota real —si es que la ha
      escrito bien— y, si no la ha escrito bien, que lo diga»). Debajo de la reja:
      «La **nota retardada** es fa3 y la **nota real**, sol2», o «La **nota real** es sol2;
      la que has escrito como **nota retardada** no es la que pide este retardo». **Se
      nombra solo lo que está bien**, así que orienta sin chivar la solución; y se mide
      contra el modelo con el que se acaba de corregir, que en el nivel difícil no tiene por
      qué ser el que se sorteó.
    - **LOS CUATRO PAPELES DEL RETARDO, ROTULADOS SOBRE SUS NOTAS** (Diego: «sería bueno
      que, al ver la solución, aparecieran indicadas la nota real y la nota retardada», y
      después: «además de nota retardada, indica la preparación del retardo —la nota ligada
      de antes que suena formando parte de un intervalo consonante— y la resolución —la nota
      que realiza un movimiento descendente de segunda—; incluso, si pudieras generar una
      flechita que muestre visualmente el movimiento desde la nota retardada hasta la
      resolución, sería ideal»).
      - Cuatro rótulos: **preparación · nota retardada · resolución** en la voz que se
        retarda, y **nota real** enfrente. Van encima o debajo de su cabeza según hacia
        dónde salga la plica, y el dibujo crece para que no se salgan: comprobado en los
        **193** retardos que puede sacar una ficha, con holgura de sobra con el ▶.
      - Y **la flecha del movimiento**, un arco fino con punta de la nota retardada a su
        resolución, en tinta suave para que se lea como una anotación y no como una
        ligadura. No se dibuja si no cabe entre las dos cabezas; en las 193 cabe.
      - **Salen en dos sitios: al ver la solución y AL ACERTAR** (Diego: «si la solución del
        alumno es correcta, que se le muestre, no solo la leyenda en verde, sino la
        interpretación de lo que ha hecho»). Al acertar se rotula **lo suyo**: cuando valen
        varios retardos —el nivel difícil, donde el enunciado no dice el tipo— se interpreta
        el modelo con el que se le acaba de dar por bueno, no el que se sorteó. Con los
        rótulos sale también la explicación en palabras, que antes solo estaba en la
        solución.
      - `Reja.dibujar` acepta `etiquetas: [{momento, voz, texto}]` y
        `flechas: [{voz, desde, hasta}]`.
    - **El contador de la ficha, debajo de los botones** (Diego: «preferiría que apareciera
      debajo de los botones de Comprobar, junto a la leyenda»): «Al terminar esta célula,
      pulsa «Siguiente célula» para pasar a la siguiente. **Estás en la 3 de 8.**» En la
      penúltima añade «La siguiente es la última». Sale del subtítulo, donde iba como
      «· 3 de 8» y no se veía.
    - **El botón dice lo que hace**: en una ficha, **«Siguiente célula»** / «Siguiente
      cadena»; en la práctica libre, «Otra célula»; y en la última de la ficha, **«Volver a
      la primera»**, porque no hay siguiente y lo que hace es volver a empezar. La leyenda
      lo nombra igual —antes hablaba de un botón «Otro» que no existe—. **No lleva el
      número** («Siguiente célula de 8»): está justo debajo, y un rótulo que cambia de largo
      en cada ejercicio se busca peor.
    - **«Volver a lo mío» pasa a «Volver a mi realización»** (Diego).
    - **Y «célula» desaparece de lo que lee el alumno: es «retardo»** (Diego, 16/10: «en vez
      de célula, que puede llevar a confusión con célula melódica —lo que vemos en
      análisis—, mejor retardo, porque retardo es lo que está trabajando»). Cambian el
      desplegable («Retardo suelto»), el botón («Siguiente retardo», «Otro retardo», «Volver
      al primero»), la leyenda («Estás en el 3 de 8»), los mensajes de la corrección y la
      cuenta del configurador. **Por dentro se sigue llamando célula**, que es como la
      nombran el motor y el documento de Schemata: lo que cambia es lo que se lee, y las
      frases con género van en una tabla —retardo es masculino y cadena femenina— en vez de
      cosidas a mano.
    - Comprobado: `probar-pagina-contrapunto.js` sube a **119** comprobaciones, con una
      sección nueva que escribe entera por la interfaz la célula de la dirección B —la que
      no se podía terminar— y mira los rótulos, el morado y el comentario.

262. **La ficha de contrapunto, desde el configurador**
    (15/10/2026. Punto 5 del piloto: el profesor prepara una ficha de células o de cadenas y
    reparte el enlace, como con las demás.)
    - **«Contrapunto» entra en el desplegable «Tipo de ejercicio»** de «Preparar una ficha»,
      detrás de los cuatro que salen del banco. Al elegirlo, el formulario **cambia de
      mitad**: se esconde todo lo que habla de fragmentos —lecciones, nivel, procedencia,
      armonía diatónica y cromática, compases, transporte y «cómo se le presenta al
      alumno»— y sale el bloque propio. El título de la ficha, que es común, se queda.
    - **Lo que se elige**: el ejercicio (célula suelta o cadena de retardos), cuántos, qué
      nota se da, la dificultad, los tipos de retardo y las tonalidades. En la cadena no se
      ofrecen tipo, nota dada ni dificultad —son todas 7–6 y con el bajo dado la respuesta
      es una—: queda el largo, de dos a cuatro retardos.
    - **Sin marcar nada entra todo.** Lo que está marcado entero no viaja en el enlace, de
      modo que una ficha repartida hoy no envejece si algún día entra un tipo nuevo.
    - **La cuenta, delante**: «20 células cumplen este filtro; la ficha sacará 8». Se cuenta
      de verdad, generando el repertorio entero, porque es el dato que dice si una ficha de
      ocho va a salir de ocho; si no llegan, lo avisa al generar.
    - **El enlace es el mismo mecanismo que el de las demás fichas** —`contrapunto.html#f=`
      con el filtro dentro—, que es lo que `contrapunto.js` ya sabía leer desde la decisión
      258. Cabe en unos 300 caracteres, así que el QR sale fino. Las tonalidades viajan por
      su nombre corto («Do M», «la m»).
    - **Esta ficha no necesita `banco.json`**: los ejercicios los genera la propia página del
      alumno. A diferencia de las del banco, se puede generar desde el disco.
    - **El banco no se entera**: con «Contrapunto» elegido, la tabla de fragmentos se pinta
      sin el filtro de tipo de ejercicio, para no quedarse en blanco sin motivo.
    - De paso, un arreglo pequeño que sacó la prueba: **«Valores por defecto» dejaba el tipo
      de ejercicio en «cifrar»**, el primero de la lista, y no en «armonizar», que es el que
      sale al abrir el configurador. Ahora los dos coinciden.
    - Comprobado: `probar-ficha-contrapunto.js`, **56 comprobaciones** en un navegador de
      verdad —el desplegable, las dos mitades del formulario, la cuenta, el filtro que viaja
      en el enlace, la ficha que recibe el alumno con él (células y cadenas), el borrador al
      recargar y el botón de valores por defecto—.
    - **Queda del piloto**: el envío al cuaderno, que pide una línea en la tabla `MODOS` del
      `.gs` y volver a implementar la aplicación web.

261. **El índice de octavas: el español, el que usa Diego (do central = do3)**
    (15/10/2026. Pregunta mía —la aplicación numeraba las octavas al modo científico y él
    había dicho «la nota más grave del chelo la denomina do1»— y respuesta suya: «**El
    español: do central = do3**».)
    - **Por dentro no cambia nada, y ninguna nota se mueve.** La aplicación sigue guardando
      las notas en índice científico —`'C4'` es el do central y `'C3'` el do del segundo
      espacio de la clave de fa—, que es la forma que viaja en el banco, en los códigos de
      ejercicio (`#e=`), en el MusicXML y en los comentarios del código. Cambia el nombre,
      no la música.
    - **Lo que se ESCRIBE para una persona lleva un número menos**: el do central se escribe
      do3; el do del segundo espacio de la clave de fa, do2; el la del diapasón, la3. El
      desfase vive en dos sitios y en ninguno más: `Teoria.nombreEs(n, true)` al escribir y
      `Teoria.bajoDesdeTexto` al leer lo que se teclea. Son inversos, y se comprueba: lo que
      la aplicación vuelca en el editor del bajo del configurador, pegado otra vez, cae en la
      misma nota. `Teoria.DESFASE_OCTAVA` es la única constante.
    - **El editor del bajo del configurador también escribe y lee así**: el ejemplo pasa a
      `do2 re2 | mi2 do2 | sol2r | do2r` y, sin octava, se toma la del bajo. **Aviso**: un
      bajo escrito a mano con la numeración anterior se lee ahora una octava más alta; hay
      que restarle 1 a cada número, o quitarlos y dejar que la aplicación ponga la octava.
    - **El registro de la célula, corregido de paso**: lo que Diego fijó —«por encima de fa1
      y por debajo de do5», el ámbito de las cuatro voces— es, en su índice, `'F2'`–`'C6'`,
      el fa grave del bajo y el do agudo de la soprano. Estaba escrito `'F1'`–`'C5'`, una
      octava por debajo, y de ahí venía que las cadenas salieran graves. Con el registro en
      su sitio las células que valen pasan de 460 a **404** y **ninguna pide más de dos
      líneas adicionales** (antes, 108 pedían tres o cuatro). **El registro de la ficha no
      cambia**: sigue siendo `'C3'`–`'C5'` —el do2 que pidió Diego y el do4 de arriba—, con
      sus 193 células y sus 54 cadenas.
    - La voz hablada no dice nunca el número de octava, así que no la toca esto.
    - **Para el chat «Schemata app»**: su ejemplo del 2.1, «si tengo un sol3», hay que
      releerlo como **sol2** —la misma nota, el cuarto espacio de la clave de fa— y
      corregirlo en su documento. Va en el asunto 22 de la coordinación.
    - Comprobado: nueve comprobaciones nuevas en `probar-modo-contrapunto.js` (el do central,
      el registro, la ida y la vuelta del editor) y las 140 de los tres probadores sin
      navegador, más las 97 de la pantalla en un navegador de verdad.

260. **La cadena de retardos y la cadencia compuesta; y la sonoridad de tónica**
    (15/10/2026, Diego: «pongamos también una cadena de retardos. Recuerda que sobre la
    tónica solo se ha de poner tónica (octava) o tercera (a dos voces) para que se haga sonar
    la sonoridad de tónica. La cadencia compuesta (a dos voces) es cuando la nota retardada
    cae sobre sensible y luego esta, en el siguiente tiempo fuerte, va a tónica (las dos voces
    finalizan en tónica es cadencia compuesta perfecta; si una voz a tónica y otra a tercera
    es cadencia compuesta imperfecta)».)
    - **`js/cadenas.js`, nuevo.** Una cadena es varias células 6–7–6 encadenadas: la
      resolución de una es la preparación de la siguiente, de modo que la voz de arriba baja
      por grados ligada sobre cada barra y la de abajo baja por grados también. Los intervalos
      van 6 · 7 · 6 · 7 · 6 … Un ejemplo de tres retardos en Do mayor:
      `mi4/sol3 · mi4/fa3 · re4/fa3 · re4/mi3 · do4/mi3 · do4/re3 · si3/re3 · do4/do3`.
    - **La cadencia la hace el último retardo, que es el de la TÓNICA**: la tónica retardada
      resuelve en la sensible y la sensible sube a la tónica en el tiempo fuerte siguiente.
      Abajo, la tónica (**perfecta**) o la mediante (**imperfecta**). En la menor la sensible
      se escribe elevada, como en la célula suelta: `sol♯3/si2 → la3/la2`.
    - **De dos a cuatro retardos, al azar** (Diego, 15/10), y siempre con cadencia. Salen
      **114** cadenas en las diez tonalidades del curso (40 de dos, 38 de tres y 36 de cuatro),
      y en ninguna choca una regla con el modelo.
    - **Lo que escribe el alumno** (Diego, 15/10): se le da **el bajo entero**, con sus
      ligaduras, y escribe **la voz superior** —las notas, sus ligaduras y todas las barras—.
      Es, en pequeño, el ejercicio de partimento al que lleva el apartado 3.
    - **La sonoridad de tónica, en `celulas.js` y para TODO**: si una de las dos voces está en
      la tónica, la otra ha de estar en la tónica o en la mediante. **Rige en las
      consonancias** —la preparación y la resolución— y no en la percusión. Esto último lo
      decidió Diego con las cuentas delante, y la cuenta era que al pie de la letra la regla
      **prohíbe su propia cadencia**: la percusión del último retardo es tónica contra 2.º
      grado. Las células que puede sacar una ficha pasan de **460 a 328**.
    - **La reja aguanta las dos cosas**: `barras` es ahora una lista —una en la célula, una
      por compás en la cadena—, el ancho de columna se estrecha cuando hay muchos momentos, y
      a partir de cierto largo la caja se desplaza en vez de encoger las notas hasta no verse.
      Las alteraciones se siguen escribiendo con memoria de compás, y ahora el compás lo
      parten todas las barras.
    - **La pantalla sirve para los dos ejercicios** con un solo juego de mandos: lo único que
      cambia entre la célula y la cadena está en una tabla de ocho funciones
      (`MODELOS` en `contrapunto.js`), de modo que escribir, dibujar, corregir y oír se
      escriben una sola vez. Es también lo que hará falta cuando lleguen los esquemas.
    - Comprobado: `probar-cadenas.js` (30 comprobaciones, sin navegador) y
      `probar-pagina-contrapunto.js`, que sube a **97** y escribe una cadena entera pulsando
      los mandos de verdad.
    - **El suelo del registro sube a do3** (Diego, 15/10, al ver las cadenas: «resultan
      demasiado graves… mejor que no desciendan de do2 (es la nota en el segundo espacio
      empezando por abajo en clave de fa)»). **La nota que describe es `'C3'`**: el segundo
      espacio de la clave de fa, MIDI 48. Mandaba la posición en el pentagrama, no el nombre.
      La duda que quedaba —si él lee las octavas una más baja que la aplicación— se la
      pregunté y la contestó: sí, y de ahí la **decisión 261**. Con ese suelo quedan **193
      células** y **54 cadenas** (20 de dos retardos, 18 de tres y 16 de cuatro), y la nota
      más grave de las 54 es exactamente esa, la que ahora se escribe do2.
    - **Pendiente de Diego**: el enunciado de la cadena es propuesta mía —«Sobre este bajo,
      escribe la voz superior: una cadena de N retardos 7–6 que acabe en cadencia compuesta»—.

259. **La reja de escritura y la corrección: el ejercicio ya se hace**
    (15/10/2026. Puntos 2 y 3 del piloto, los que convierten la pantalla del 258 en un
    ejercicio de verdad.)
    - **El alumno escribe.** Recibe una nota —la retardada o la real, según la dirección— y
      pone las otras cinco, las dos ligaduras y la barra. Pulsa una casilla del pentagrama (o
      llega a ella con ← →) y entonces: **↑ y ↓ mueven UN GRADO DE LA ESCALA**, no un
      semitono, que es como se piensa en estos ejercicios (2.6); **♯/♮** eleva o devuelve a
      natural el 6.º y el 7.º del menor, y solo ahí, porque es donde la escala cambia al subir
      y al bajar, y es cosa del alumno; **Ligar** une la nota con la siguiente de su voz; y la
      **barra** se pone pulsando el hueco entre dos notas (2.5). Todo va también por teclado.
    - **Una nota ligada es LA MISMA nota**: al mover una se mueve la otra. No es un adorno del
      dibujo: es lo que hace que un retardo sea un retardo, y si se pudieran mover por
      separado el alumno escribiría dos notas distintas unidas por un arco.
    - **La casilla vacía arranca en la nota que se da**, un grado por encima o por debajo según
      la flecha que se pulse. Es un punto de partida neutro —esa nota la tiene delante— y no
      le adelanta nada de la solución.
    - **La nota dada no se toca**: sus mandos se apagan y lo dice.
    - **La corrección es la del 2.7**: deciden las reglas **y** la realización modelo.
      `Celulas.comprobar` da las dos cosas —qué regla se incumple y en qué se diferencia del
      modelo— y la pantalla escribe **un mensaje por regla rota**, sin repetir, y marca en rojo
      las casillas implicadas. Si no hay ninguna regla rota pero no es la célula que se pide,
      se dice en qué momento y en qué voz está la diferencia. Reintentos, los que quiera; al
      acertar, la célula suena.
    - **El nivel difícil acepta más de una respuesta**, que es lo que arrastraba la decisión de
      Diego: se prueba contra **todos** los retardos que caben sobre la nota dada
      (`Celulas.posibles`) y se le corrige contra el que mejor le salga.
    - **Y esos «posibles» se limitan a la voz en la que se ve la nota.** Lo encontró la
      comprobación: con la retardada dada en la voz de arriba, el 3–2–3 la pondría abajo, de
      modo que no es una respuesta posible por mucho que el enunciado no diga el tipo. Saber en
      qué voz va no es una pista sobre el tipo: es lo que el alumno está viendo. Quedan dos
      respuestas en vez de tres.
    - **La casilla elegida se marca con un fondo que va DEBAJO de la música**, y desde el
      15/10 es **lo primero que se dibuja** (Diego: «no se ven las líneas del pentagrama… no
      queda fino»): iba detrás de las líneas y las borraba dentro del recuadro. Dicho de otro
      modo: las zonas pulsables, que van por encima de todo, son transparentes. Y con una
      razón de peso, que costó un rato encontrar: `fill: none` **deja de recibir el ratón**, de
      modo que pintar la casilla al pasar por encima la volvía imposible de pulsar. Al pasar
      por encima cambia el contorno, no el relleno.
    - **La nota dada va en `--voz-dada`**, el morado de la partitura para lo que no escribe el
      alumno, y no en `--acento`, que es casi negro y no se distinguía de su propia tinta.
    - Comprobado: `probar-pagina-contrapunto.js` sube a **78 comprobaciones**, y entre ellas
      una que escribe la célula entera **pulsando los mandos de verdad** —la casilla, las
      flechas, ♯/♮, Ligar y el hueco de la barra— y comprueba que la corrección la da por
      buena; otra que quita la ligadura y otra que mueve la barra, para ver que lo dicen; y una
      que escribe, en el nivel difícil, un retardo distinto del que sorteó la aplicación.
      Probado también a 390 px de ancho: no desborda.
    - **Lo que falta del piloto**: la ficha desde el configurador y el envío al cuaderno.

258. **El modo «Contrapunto» y la lección `Co-1`: el piloto ya tiene sitio**
    (15/10/2026, Diego: «el piloto va dentro de armonizar, como modo nuevo, con `Co-1` y su
    pestaña en el mismo cuaderno»; y «Se queda contrapunto» como nombre del modo.)
    - **Un quinto tipo de ejercicio**, `contrapunto`, en `Banco.MODOS` y en
      `Ejercicios.MODOS`. Es el tipo de los retardos a dos voces y, más adelante, de las
      cadenas y los esquemas: **uno solo para los tres**, para que el cuaderno de resultados
      gane una columna y no tres.
    - Dos cosas lo separan de los otros cuatro y están escritas en su propia línea:
      `banco: false` —no sale de `banco.json`, sus ejercicios se **generan**, de modo que no
      aparece en el desplegable de tipos del configurador, que es el del banco— y
      `voz: null`, que deja en nada los caminos del banco que preguntan por la voz del modo:
      ningún fragmento puede colarse como ejercicio de contrapunto.
    - **Su página es la del alumno**, `contrapunto.html`, no una portada que reenvíe a
      `index.html` como las otras cuatro: la reja de escritura no tiene nada que ver con las
      casillas de cifrado, y la razón de la 58 —que Classroom etiquete el enlace— se cumple
      igual. `index.html` y `app.js` no se tocan.
    - **Lección `Co-1`, «El retardo a dos voces»**, en la tabla `LECCIONES`. El título lo
      propongo yo y está a falta del visto bueno de Diego: es lo que ven los alumnos. El
      prefijo `Co-` ya estaba previsto desde la 117 y se ordena detrás de las de armonía.
    - **Los dos enunciados**, en `celulas.js` y en palabras de Diego: «Haz descender sol3 con
      un retardo 6–7–6» (se da la nota retardada) y «Siendo esta la nota real, ¿cómo haces un
      retardo con ella?» (se da la nota real). En las **dos** direcciones la nota que se da
      está en el momento del medio —la percusión, «siempre en parte fuerte»—, y lo único que
      cambia es la voz.
    - **El tipo se nombra con sus tres cifras** («un retardo 6–7–6»), no con dos. Con el
      3–7–3 en juego, «7–6» se ha vuelto ambiguo: los dos retardos tienen la misma disonancia
      y resuelven en intervalos distintos.
    - **Dos niveles de dificultad** (Diego, 15/10: «en el más fácil se dice el tipo en el
      enunciado. En el más difícil (realmente solo un poco más difícil) no se indica en el
      enunciado —con lo que no se le da ninguna pista al alumno»). No es solo la frase: en el
      nivel difícil el tipo **no se escribe en ninguna parte de la pantalla**, y, sobre todo,
      **cambia cuántas respuestas valen**. Sin decir el tipo, la misma nota admite todos los
      retardos que caben sobre ella —con sol3 como retardada, los tres: el 6–7–6 y el 3–7–3 la
      ponen en la voz de arriba y el 3–2–3 en la de abajo—. De ahí `Celulas.posibles()`, que
      los da todos: la corrección del nivel difícil tendrá que aceptar cualquiera de ellos, y
      la del fácil conserva la respuesta única que pide el 2.7.
    - **La ficha** (`Celulas.elegir`): N células al azar **repartidas por tipos a vueltas** y
      luego barajadas, que es lo que pidió Diego —«en una ficha salen mezclados al azar»— sin
      que el azar deje fuera un tipo entero. Comprobado en cien fichas de ocho: no falta
      ninguno ni una sola vez. No toca `banco.json`, ni la huella, ni el importador.
    - **Una célula no puede estar cerca de la anterior** (Diego, 15/10: «que no esté la
      siguiente propuesta a una distancia cercana —para que no puedan simplemente transportar
      la solución anterior— sino que esté lejos, por ejemplo a una cuarta o una quinta o,
      menos deseable pero también posible, a una tercera»). Se mide entre las notas que el
      alumno ve escritas y **reducida a la octava**, porque el unísono y la octava son el mismo
      caso y la 2.ª y la 7.ª también. Se escoge por orden: 4.ª o 5.ª; si no las hay, 3.ª o 6.ª;
      y solo si no queda otra, la que toque. Medido en 200 fichas de ocho (1.400 células
      seguidas): **ninguna** a distancia corta, y el 76 % a 4.ª o 5.ª.
    - **Una célula se recupera de su identificador** (`6-7-6·DoM·G3`), así que una ficha no
      guarda células: le basta la lista de identificadores, y se puede reanudar sin banco y
      sin servidor. Comprobadas las 568, nota por nota.
    - **`js/reja.js`, el pentagrama de la célula**: dos voces, tres momentos, claves y
      armadura, ligaduras, la barra de compás, las alteraciones escritas con memoria de
      compás y el intervalo debajo de cada columna (2.6).
    - **Uno o dos pentagramas, según quepa** (Diego, 15/10). Si las dos voces entran en una
      misma clave con dos líneas adicionales a lo sumo, se escriben **juntas en un
      pentagrama**, con las plicas contrarias —arriba la voz superior, abajo la inferior— y la
      segunda corrida a la derecha, como se escribe el contrapunto a dos voces: así el
      intervalo se VE. Cuando no caben, cada voz coge su pentagrama y **su clave**, que sale de
      sus propias notas (el registro va de fa1 a do5, y la voz de arriba de una célula grave
      puede estar entera en la clave de fa). De las 460 células de una ficha, **442 van en
      uno** y 18 —las que quedan a caballo entre las dos claves— en dos. Las ligaduras siguen
      la regla que toca en cada caso: con dos pentagramas, del lado contrario a la plica, como
      manda la notación; con uno, la voz de arriba por encima y la de abajo por debajo, que es
      lo que separa las voces.
    - El **alto del dibujo se mide, y se mide sobre la TINTA**, no sobre el pentagrama
      (Diego, 15/10: «el símbolo de play se superpone y tapa las notas»). Dos cosas se
      arreglan con lo mismo: con un alto fijo, una voz que baja a fa1 se salía del recuadro
      y no se veía; y el ▶, que se colgaba de la línea superior del pentagrama, caía encima
      de las notas en cuanto la célula subía hasta ahí. Una cabeza no acaba en sí misma —la
      plica sube o baja 3,5 espacios y la ligadura se aparta casi uno—, de modo que ahora se
      calcula primero cuánto OCUPA el sistema, arriba y abajo, y después dónde empieza,
      reservando por encima la banda del ▶. Comprobado en las 460 células de una ficha: el
      botón no toca ni una nota, ni una ligadura, ni el pentagrama, y nada se sale del
      recuadro. Las casillas pulsables y la casilla activa ya están,
      sin usar todavía: son las de la reja de escritura, que es el paso siguiente. Con un solo
      pentagrama, la columna se parte por la mitad entre las dos notas: se pulsa arriba para la
      voz superior y abajo para la inferior.
    - **El registro de la FICHA no es el de la REGLA.** `REGISTRO` es el ámbito que fijó
      Diego —fa1–do5, el de las cuatro voces— y como regla está bien: dice qué célula es
      posible. Pero de las 568 células, **108 piden tres o cuatro líneas adicionales**, que no
      se leen de un vistazo. `REGISTRO_FICHA` deja fuera las que no se leen: **Diego lo
      decidió así** el 15/10, con las cuentas delante, y el suelo lo ha ido subiendo al mirar
      la pantalla —primero do2 y después **do3** (decisión 260)—. Está en una sola constante.
    - **Lo que esta pantalla todavía NO hace**: escribir. Hoy enseña el enunciado, la nota
      que se da, la realización modelo y el sonido, y lo dice en la propia página. Detrás van
      la reja de escritura, la corrección con los mensajes, la ficha desde el configurador y
      el envío al cuaderno.
    - El mensaje `registro` decía «se sale del pentagrama de la clave de fa», que dejó de ser
      verdad cuando Diego fijó fa1–do5: ahora nombra el registro y sale **una vez por
      célula**, no una por nota fuera.
    - Comprobado: `3 PROYECTO/herramientas-contrapunto/probar-modo-contrapunto.js` (68
      comprobaciones, sin navegador) y `probar-pagina-contrapunto.js` (59, en un navegador de
      verdad sirviendo la carpeta tal como se publica).

257. **Un «tiempo» es el del compás, también en los compuestos**
    (15/10/2026, Diego: «en 3/8 el tiempo es una corchea. En un compás compuesto, por ejemplo
    6/8, el tiempo es negra con puntillo». Acordado con el chat auditivo el 10/10 —su 10.1— y
    aprobado entonces; esto es la parte de `armonizar`, que faltaba.)
    - **El agujero.** `escucha.js` medía el `compás.tiempo` del banco auditivo en **negras**,
      que es la unidad del ejercicio y no la del banco. Coinciden en 2/4, 3/4 y 4/4 —de ahí
      que los tres usos de Beethoven cuadraran al milisegundo— y **no coinciden** en 2/2 ni en
      ningún compás de corchea: en un 3/8, el `14.3` caía fuera de su compás.
    - **Ahora son dos ejes distintos y se dicen así en el código**: las **negras**, que es como
      el ejercicio mide la duración de sus notas, y los **tiempos del compás**, que es lo que
      dice el banco auditivo. Los dos se pasan a **fracción de compás**, que es lo que la
      rejilla sabe interpolar. Tiempos por compás: el numerador en los simples, el numerador
      entre 3 en los compuestos (múltiplo de 3 y mayor que 3).
    - Alcanza a todo lo que lee `compás.tiempo`: el `desde`/`hasta` de los usos, las unidades
      formales, el recuadro sobre la partitura real y las marcas de `notasEnLaImagen`.
    - Comprobado con `3 PROYECTO/herramientas-musica-real/probar-tiempo-compuesto.js` (20
      comprobaciones): los tres usos de Beethoven **no se han movido**, y en `BEE-SYM-C52`
      —el primero en 3/8— el `14.3` cae en 36,87 s, dentro de su compás, que acaba en 37,75.

256. **Lo que suena se ciñe a las voces que se muestran**
    (15/10/2026, Diego: «si lo que se muestra tiene bajo y soprano, la instrumentación que se
    oye debería ceñirse a esas voces, porque de otra manera queda extraño, como algo distinto,
    como un error»).
    - **Qué pasaba.** Varias instrumentaciones refuerzan las voces a la octava: la flauta
      dobla la soprano arriba, el contrabajo el bajo abajo, el órgano pleno dobla soprano y
      contralto como un 4 pies. Con las cuatro voces escritas eso es la plenitud aprobada;
      pero con **bajo y soprano** a la vista, la «Orquesta clásica» sonaba en **seis líneas y
      cuatro octavas** —flauta 8.ª alta, oboe y violines al unísono, violonchelos y fagot,
      contrabajo 8.ª baja—, y hasta una melodía sola sonaba doblada por la flauta.
    - **Ahora los refuerzos de octava (S8, A8, T8, B8) suenan solo cuando el fragmento trae
      las cuatro voces.** Cada voz escrita sigue sonando con sus instrumentos **a su altura**:
      con bajo y soprano, la orquesta toca violines y oboe arriba, violonchelos y fagot abajo.
    - **Se mira la pieza entera, no acorde a acorde**: un fragmento que adelgaza a tres voces
      en un sitio —la sonata de Beethoven— no debe perder la flauta en ese acorde y
      recuperarla en el siguiente.
    - **Efecto colateral que Diego ha de confirmar**: con el **bajo solo** (Armonización de
      bajo) desaparece también su doblado a la octava grave, que estaba ahí para que el bajo
      destacara y se oyeran las inversiones. Es coherente con lo que ha pedido —se oye lo que
      se ve—, pero es un cambio que no pidió: devolverlo es una línea.
    - Comprobado en el navegador: la orquesta pasa de 10 notas con cuatro voces a 4 con bajo y
      soprano y 2 con la melodía sola; la cuerda, de 5 a 2 y a 1.

255. **Las voces escritas también se miran: paralelas en la armonización del banco**
    (15/10/2026, Diego, al ver el A-8-17 en la pantalla del alumno: «en este fragmento se te
    ha colado una octava paralela flagrante. Se ha de corregir y que no aparezca más»).
    - **Dónde estaba el agujero.** El motor veta las paralelas en la realización que ÉL
      calcula, pero los fragmentos que traen **las cuatro voces escritas** (decisión 200)
      entraban sin que nadie las mirara —y son justo las que el alumno ve como MODELO en
      Análisis—. De 153 fragmentos solo 3 traen las cuatro voces, y **dos de los tres llevan
      octavas paralelas** entre el bajo y el tenor:
      - **A-8-17** (Mendelssohn, *Lieder ohne Worte* op. 62 n.º 6), **dos**: acordes 2→3
        (do♯3/do♯4 → re3/re4) y 3→4 (re3/re4 → si2/si3). El tenor dobla al bajo a la octava
        y se mueve con él.
      - **A-14-09** (*Schindler's List*), **una**: acordes 17→18 (re3/re4 → do3/do4).
    - **Lo que se ha programado**, que es la parte de «que no aparezca más»:
      - `Realizacion.paralelasEnVoces(notas, voces)`: barre unas voces ya escritas y dice
        dónde y entre qué voces. Los acordes en los que el compositor escribió menos de
        cuatro voces se saltan: ahí no hay cuatro que comparar.
      - `banco.js` las guarda en la entrada como **`paralelas`** cuando las hay. Como
        `fueraDeParte`, es **informativo y queda fuera de la huella del sello**, y **no** va a
        `avisos`: apartar el fragmento de las fichas es una decisión de Diego, no mía.
      - El **configurador** lo dice al importar —«⚠ n CON PARALELAS en las voces escritas»— y
        marca la fila con un ‖ rojo, con el detalle en el globo.
      - `3 PROYECTO/herramientas-interfaz/probar-banco-paralelas.js` barre el banco entero y
        **falla a propósito** si encuentra alguna: se pasa antes de cada entrega.
    - **Lo que NO he hecho: tocar el banco.** Los dos fragmentos están **cerrados** y las voces
      van dentro de la huella del sello; además son la armonización que Diego escribió. La
      corrección la hace él en el configurador. Comprobadas con el motor, **basta cambiar una
      nota en cada uno**:
      - **A-8-17**, acorde 3: el tenor, **si3** en vez de re4 (el acorde queda si3–fa♯4–si4
        sobre el bajo re3). Quita las dos paralelas de una vez, y el tenor repite el si3 que ya
        tiene el acorde 4. **HECHO el 15/10, a petición de Diego** («he abierto el fragmento
        A-8-17, ¿le arreglas las octavas seguidas?»): cambiada esa nota en `banco.json` y
        **vuelta a firmar la entrada**, porque las voces escritas entran en la huella del sello
        (`71a1d55c65cdb9bf` → `9a8130e1adf5805e`). Es el único cambio en todo el archivo. Lo
        normal sería hacerlo en el configurador, pero **el configurador lee las voces escritas
        y no las edita**: vienen del archivo de MuseScore, y el fragmento está cerrado, así que
        una reimportación se rechazaría.
      - **A-14-09**, acorde 18: el tenor, **si♭3** en vez de do4 (si♭3–mi♭4–si♭4 sobre do3).
        Probadas las demás notas del acorde: mi♭3 cambia las octavas por quintas tenor–soprano.

254. **La célula del retardo, con las decisiones de Diego: tres tipos, el ámbito de las
    cuatro voces y la sensible del menor** (15/10/2026). Contesta a los seis puntos que la
    página de revisión le planteaba.
    - **Tres tipos**: **6–7–6** y **3–7–3** con la retardada en la voz superior, y **3–2–3**
      con la retardada en la inferior. **Fuera el 6–2–6** («no tiene mucho sentido»): era la
      inversión del 3–7–3, y al invertirla el salto de 5.ª descendente y la 4.ª ascendente —el
      camino por cuartas y quintas, que es de bajo— le tocaban a la voz de arriba. Y el 2–3 no
      es «del bajo»: vale entre cualquier par de voces (Diego: «y en cualquier voz»); en una
      célula a dos voces, la ligada es la inferior de las dos.
    - **Registro fa1–do5** («por encima de fa1 y por debajo de do5»), tomados como límites
      inclusivos: no es el pentagrama de la clave de fa del ejemplo del 2.1, sino el ámbito
      entero de las cuatro voces, porque el retardo vale entre cualquier par de ellas. Con él,
      **568 células** en las diez tonalidades del curso.
    - **Sin distancia máxima** entre las voces: «aquí no rige lo de la octava como máximo entre
      soprano y tenor». Lo que limita es el registro. El parámetro se queda en la página por si
      al oírlas alguna canta demasiado.
    - **LA SENSIBLE DEL MENOR** («en menor la célula debe llevar sensible… en la menor será
      la–do / la–si / sol♯–si / la–la. En do Mayor no llevaría sostenido el mismo pasaje»).
      Su ejemplo es el 6–7–6 sobre la tónica: la retardada **resuelve en el 7.º grado**, y ese
      7.º es la sensible, porque la línea vuelve a la tónica. Es el único sitio de la célula
      cerrada donde el menor melódico se pronuncia. El motor lo hace: en la menor,
      `A3/C3 → A3/B2 → G#3/B2`; en Do mayor, el mismo pasaje sin sostenido.
      - **Los grados se cuentan en la escala natural y la alteración se pone al final**: sol♯
        sigue siendo el 7.º grado, los intervalos siguen siendo 6·7·6 por grados, y «bajar un
        grado» se mide por el índice diatónico, que no se entera de la alteración.
      - **Hace falta comprobar la CALIDAD de los intervalos**, que mientras todo era diatónico
        sobraba: con la sensible, una 6.ª por grados puede salir aumentada (fa–re♯) y una 7.ª
        disminuida (sol♯–fa). Añadida la tabla de calidades.
      - **Lo que NO se altera**, y está a la vista en la página para que Diego lo mire: un 7.º
        grado que **desciende** (se queda natural, como manda la escala descendente) y el 6.º,
        que solo se eleva al subir hacia la sensible —un movimiento que en la célula de tres
        momentos no ocurre: llega con la ampliada (2.4)—.
    - **El modo se llamará «Contrapunto»**, salvo que Diego diga otra cosa. Se planteó
      «Partimento»: nombra algo más estrecho —un bajo que se realiza al teclado— y el modo
      llevará también las células y los ejercicios a dos voces, que no son partimenti; las
      lecciones sí pueden llamarse así.
    - Comprobado: **47** comprobaciones del motor y **21** de la página, en
      `3 PROYECTO/herramientas-contrapunto/`.

253. **El ⓘ: qué instrumentos suenan y qué voz lleva cada uno**
    (15/10/2026, Diego: «¿cómo se podría hacer explícito al estudiante qué instrumentos están
    sonando?»; eligió el botón ⓘ entre tres maneras). Junto al selector de
    «Instrumentación» hay un **ⓘ** que abre un cuadro con la instrumentación elegida —cada
    instrumento y la voz que lleva— y un enlace para ver las trece de un vistazo.
    - **El texto se genera de las propias capas con las que suena** cada instrumentación
      (`Sonido.describir`), no de una lista escrita a mano: el cuadro no puede decir una cosa y
      sonar otra, y si algún día cambia qué voz lleva el oboe, el texto cambia solo. Las dos
      instrumentaciones que no se reparten por voces —el coro y las cuatro marimbas— llevan
      una frase propia, escrita al lado del código que las toca.
    - «Piano — las cuatro voces, con el bajo doblado a la octava grave»; «flauta — soprano,
      a la octava aguda · oboe — soprano · clarinete — contralto — · trompa — tenor, a la
      octava grave · fagot — bajo»…
    - **Por qué un botón y no una línea fija**: lo eligió Diego. No ocupa sitio en la barra,
      que ya va llena, y el cuadro cuelga por fuera del flujo, así que al abrirse no mueve
      nada. En el globo del selector no valía: en el móvil no hay globos.
    - Se cierra al pulsar fuera, con Esc y al cambiar de instrumentación. En una pantalla de
      390 px se estira de lado a lado por abajo y ocupa 114 px.
    - Comprobado con `3 PROYECTO/herramientas-interfaz/probar-info-instrumentos.js`: **22
      comprobaciones**, en pantalla grande y en móvil.

252. **Las tonalidades que se le ofrecen al alumno van por el círculo de quintas**
    (15/10/2026, Diego: «la tonalidad del fragmento siempre aparece la primera. Esto hace que
    resulte irrelevante decidir el tono del fragmento»). En la fila «Tonalidad» con las
    tonalidades a «pedir» (194), la paleta ponía el tono del propio fragmento **delante de
    todos**, de modo que la respuesta era siempre la tecla 1. Ahora las teclas se ordenan por
    **armadura** —de los bemoles a los sostenidos— y, dentro de cada armadura, el mayor antes
    que su relativo menor: **Fa M · re m · Do M · la m · Sol M · mi m**.
    - El mismo orden se aplica a las demás notas, donde se ofrecen las modulaciones vecinas:
      ahí no había nada que arreglar, pero se lee mejor.
    - **Lo que queda por decidir**: el CONJUNTO de teclas sigue centrado en el tono del
      fragmento —se ofrecen su armadura y las dos vecinas—, así que la respuesta es siempre la
      3.ª tecla si el fragmento está en mayor y la 4.ª si está en menor. Comprobado en seis
      tonos. Para que no se pueda adivinar habría que mover la ventana de armaduras, y eso
      cambia qué tonos se ofrecen: lo decide Diego.
    - Comprobado con `3 PROYECTO/herramientas-interfaz/probar-tonalidades.js`.

251. **El ▶ del acorde se enciende cuando el acorde se oye**
    (15/10/2026, Diego: «la nueva instrumentación no va sincronizada con el desplazamiento del
    cursor sobre la partitura del fragmento»). Las instrumentaciones nuevas de ataque lento
    entran con una rampa —la orquesta de cuerda, 0,2 s, mientras el acorde anterior sigue
    sonando 0,18 s más—, así que el acorde **se oye después** del instante en que se programa, y
    la marca del ▶ se encendía ese tanto antes. Con el piano de antes, de ataque instantáneo,
    el problema no existía.
    - Cada estilo de `sonido.js` dice ahora **cuánto tarda en oírse** (`aviso`): el ataque en
      los instrumentos de línea, la mitad del cruce en el coro, cero en los picados y en los
      rítmicos. `secuencia` espera ese tanto antes de llamar a `alEmpezar`.
    - **Nunca pasa del 40 % del acorde**, para que en un acorde corto la luz no llegue cuando
      el acorde ya se ha ido.
    - Medido en el navegador: la cuerda espera 199 ms; la orquesta y el coro, unos 70; el
      quinteto, 48; los órganos, 19 y 30; el piano, el clave, la marimba y los tres rítmicos,
      por debajo de 25. Son los números del ataque de cada una, y **están para que Diego los
      juzgue de oído**: viven en un solo sitio por instrumentación.
    - Lo que **no** se ha tocado: el sonido. Diego lo aprobó como está.
    - Comprobado con `3 PROYECTO/herramientas-musica-real/probar-instrumentacion.js`, que mide
      el desfase de cada instrumentación con un acorde largo y con uno corto.

250. **La célula del retardo: el motor y la página de revisión**
    (15/10/2026, Diego: «el piloto va dentro de armonizar, como modo nuevo, con `Co-1` y su
    pestaña en el mismo cuaderno; lo programas tú»). Primer paso del piloto de Schemata
    **dentro de `armonizar`**: no hay repositorio `schemata`. El diseño y las reglas los fija
    el chat «Schemata app» en `claude/App-armonizacion-contrapunto-y-esquemas.md`, apartado 2;
    aquí está el motor. **De momento no hay nada para el alumno**: ningún modo nuevo, ninguna
    ficha, ninguna pestaña en el cuaderno. Solo `js/celulas.js` y `celulas.html`.
    - **Una célula son tres momentos en dos voces**: preparación (parte débil) · percusión
      (parte fuerte) · resolución. La **nota retardada** se liga de la preparación a la
      percusión; la **nota real** la vuelve disonante al moverse; en la resolución la
      retardada baja un grado. Los nombres son de Diego (15/10).
    - **Todo sale de la nota retardada.** Fijados el tipo y la tonalidad, el resto se cuenta en
      grados de la escala, de modo que **la variante cerrada tiene una sola respuesta**, que es
      lo que pide el 2.7 del documento de Schemata.
    - **Cuatro tipos**: **6–7–6** y **3–7–3** con la retardada en la voz superior (los de
      IJzerman), y en el bajo sus inversiones **3–2–3** y **6–2–6**, que Diego todavía tiene
      que confirmar. Ni 4–3 ni 9–8.
    - **Los intervalos se cuentan por grados, no por semitonos**: la 6.ª de resolución es menor
      en la célula de sol3 y mayor en la de do3.
    - **Hace falta un filtro contra el tritono melódico** que no estaba en la lista de reglas:
      en el 3–7–3 y el 6–2–6 la otra voz llega a la nota real por salto de 5.ª, y en la escala
      diatónica ese salto cae a veces en si–fa. Descarta 72 células de las 504 posibles.
    - **En el menor, la célula cerrada es toda natural**: como todo desciende, el 6.º y el 7.º
      no se elevan nunca y la sensible no aparece. El menor melódico entra con la célula
      ampliada (2.4). Es una consecuencia, no una decisión tomada: pendiente de Diego.
    - **El registro es un parámetro, y su valor por defecto es una propuesta mía**: el
      pentagrama de la clave de fa más una línea adicional a cada lado (mi2–do4). El
      pentagrama pelado dejaría fuera el propio ejemplo del 2.3. En `celulas.html` se cambia y
      se ve cuántas células deja cada uno: 13, 27 o 37 en Do mayor.
    - **`celulas.html`, la página de revisión**: todas las células con su realización modelo,
      su esquema con la barra y las ligaduras, sus intervalos y sus grados, un ▶ para **oírlas
      con la orquesta de cuerda** —con un sonido sostenido se oye nacer la disonancia—, las
      descartadas con su motivo, la lista de lo que falta por decidir **con el número de
      células que deja cada opción**, y todos los textos de los mensajes en un solo sitio para
      que Diego los reescriba (punto 7.4). No la enlaza nada y no la ve ningún alumno.
    - **La comprobación que pide el 2.7 está montada**: `revisar()` pasa las reglas por la
      realización modelo, y si alguna chocara saldría en rojo. **No choca ninguna** en las 256
      células de las diez tonalidades del curso.
    - Comprobado con `3 PROYECTO/herramientas-contrapunto/probar-celulas.js` (44
      comprobaciones, se ejecuta con solo `node`) y `probar-pagina.js` (18 en un navegador de
      verdad).

249. **La instrumentación: trece maneras de oír lo mismo**
    (15/10/2026, Diego: «desde ahora, la instrumentación es tuya»). El desplegable
    «Instrumento» pasa a llamarse **«Instrumentación»** y ofrece **trece**, agrupadas en el
    menú: *Teclados* —Piano (cola Salamander), Clave (francés), Órgano pleno, Órgano suave,
    Marimba—; *Voces* —Coro, ahora **cantado**: cada voz una línea, legato, sin doblar el
    bajo—; *Orquesta y conjuntos* —Orquesta de cuerda, Orquesta clásica, Quinteto de viento—;
    *Con ritmo* —Quinteto «a la italiana», Metales por bulerías, Marimbas «a lo Zimmer»—; y
    *Sin descarga* —Sintético—.
    - **Las muestras y el diseño de cada instrumentación los preparó y los oyó con Diego el
      chat «Schemata app»** (sus decisiones, en
      `claude/App-armonizacion-contrapunto-y-esquemas.md`, 2.9 y 2.10). Lo de aquí es la
      integración en la aplicación, que **desde el 15/10 es de este chat**: cualquier cambio
      futuro de la instrumentación se hace aquí.
    - **El mismo trato que antes para quien llama**: `sonido.js` conserva la interfaz entera
      (`acorde`, `secuencia`, `parar`, `enCurso`, `anotarAlSonar`, `alCargar`,
      `alCambiarEstado`, `desbloquear`, `estado`, `elegirInstrumento`…) y añade `GRUPOS`,
      `negra`, `ajustes` y `registrarBanco`. `app.js` y `escucha.js` lo llaman igual, y el
      instrumento guardado en el navegador (`armonizar.instrumento`) sigue valiendo: los
      identificadores `piano`, `clave`, `organo`, `coro` y `sintetico` no cambian.
    - **Nada se descarga hasta que hace falta.** Abrir un ejercicio no baja ninguna muestra;
      al pedir sonido por primera vez baja solo el banco de esa instrumentación (entre 0,3 y
      5,1 MB), y los bancos se comparten —la cuerda de la orquesta de cuerda es la de la
      clásica—. Comprobado en el navegador. Si un banco no carga, esa instrumentación suena
      con osciladores en vez de fallar.
    - **Las tres «con ritmo» cambian la duración**: cada negra del ejercicio se convierte en
      su compás. Los avisos `alEmpezar`/`alTerminar` siguen el tiempo real, de modo que la
      marca del acorde y el botón «Parar» van bien; comprobado en los trece.
    - **`Sonido.negra` (0,6) y `SEG_POR_NEGRA` de `app.js` han de valer lo mismo**: si una
      cambia, la otra también.
    - **Renombrada** (Diego, 15/10): «Quinteto de viento «a la italiana»» pasa a llamarse
      **«Maderas «a la italiana»»** en el menú. (Nota: ese conjunto lleva también la trompa,
      que no es madera, y el pizzicato de la cuerda al empezar cada acorde.)
    - **El cajón y las palmas por bulerías quedan, apagados** (Diego: «queda bien, pero no se
      parece en nada al ritmo del flamenco; mejor no ponerlo de momento»). Se encienden con
      `Sonido.ajustes.percusionBulerias = true`, y esperan a que Diego fije las fórmulas
      rítmicas.
    - `sonidos/piano.js` y `sonidos/clave.js` (FluidR3) **ya no se usan y se quedan**: no se
      borra nada del disco de Diego sin su permiso.
    - Comprobado con `3 PROYECTO/herramientas-musica-real/probar-instrumentacion.js`: **97
      comprobaciones** en un navegador de verdad, con el `app.js` de verdad, sobre la carpeta
      tal como se publica. **Falta el teléfono**, Safari incluido.

248. **El camino al cuaderno y a la hoja de respuestas no desaparece nunca**
    (13/10/2026, Diego: «¿puedes asegurarte que hay un botón en el Configurador que lleve a
    ella en todo momento?»). Los dos botones de la cabecera —«Ver el cuaderno →» y «Ver los
    resultados →»— **están siempre a la vista**. Hasta ahora se escondían cuando este
    navegador no tenía guardada la dirección (234, 245), y entonces no quedaba ni rastro de
    por dónde se llegaba al cuaderno: al limpiar la caché de Safari, o al abrir el
    configurador en otro ordenador, el camino se borraba.
    - **Con la dirección puesta**: el botón abre el cuaderno (o la hoja) en otra pestaña,
      como antes.
    - **Sin la dirección**: el botón sale **atenuado** y lleva a «Recogida de resultados»,
      justo a la casilla donde se pega; el globo lo dice con palabras.
    - **La dirección sigue sin viajar en `envio.json`** (234, 245): vive en el
      almacenamiento de ese navegador, porque `envio.json` se publica en GitHub y la del
      cuaderno es de acceso «Solo yo».
    - La dirección del cuaderno **no cambia** al volver a implementar la misma
      implementación de Apps Script; solo una implementación *nueva* daría otra.

247. **Aviso: este fragmento quizá cambia de acorde por corcheas**
    (10/10/2026, Diego: «un 2/4 en tempo lento funciona como un 4/4 en tempo medio: las negras
    del 4/4, que pueden llevar cada una un acorde, suelen ser corcheas en el 2/4 lento»).
    La rejilla automática (238) solo acepta los momentos que caen **en parte** —`pulso()`: la
    negra en 2/4 y 4/4, la negra con puntillo en 6/8, la blanca en 2/2—, de modo que un
    fragmento de ritmo armónico más rápido entraría con la mitad de los acordes y sin decir
    nada. Ahora la entrada guarda **`fueraDeParte`**: cuántos momentos con las dos voces
    sonando ha descartado la rejilla por caer fuera de parte.
    - **No es un error y no va a `avisos`.** Los avisos apartan el fragmento de las fichas
      (ver `cumple`), y aquí no hay nada malo: en la música de verdad las notas de paso se
      filtran a propósito, que es para lo que está el filtro. Es una señal para mirar.
    - **Se cuenta solo cuando la rejilla la pone el programa.** Si el profesor ya la marcó a
      mano, no hay nada que avisar y el campo desaparece.
    - **Dónde se ve**: al importar, un aviso aparte y bien visible con los identificadores —que
      es el momento de arreglarlo—, y en el globo de la fila de la tabla del banco.
    - Fuera de la huella del sello, como la procedencia: comprobado.
    - El ritmo armónico **no afecta a `compás.tiempo`**, que es una regla de medir y no una
      afirmación sobre la armonía; dónde cambian los acordes es la rejilla. Lo que sí decide
      el tempo es que la regla no puede seguir al pulso *sentido* —un 2/4 lento se siente en
      cuatro—, sino a la notación: el tiempo es el que da `pulso()` a partir de la cifra de
      compás.

246. **Oír la música de verdad desde el ejercicio**
    (8/10/2026, Diego: «¿Cómo haremos para que los alumnos puedan abrir desde la interfaz de
    práctica de los fragmentos la partitura de Beethoven y la puedan escuchar en sonido
    sinfónico? Que esto es lo más emocionante»).
    Un fragmento de música real puede decir **de qué pasaje del banco auditivo viene**, y
    entonces el alumno abre su partitura y oye la grabación sin salir del ejercicio. El
    reparto con el chat del banco auditivo está en el proyecto
    (`Banco-armonico-y-auditivo-conexion.md`, apartados 4 y 6): él pone la música y los datos;
    aquí se pone el formato y la pantalla.
    - **El dato**: `e.auditivo = {fragmento, desde, hasta}`, con los compases **de la obra** en
      `compás.tiempo` e intervalo medio abierto. Viene escrito en el archivo del ejercicio, en
      `<miscellaneous-field name="auditivo">BEE-SYM-C51 15.1-19.1</miscellaneous-field>`, que no
      se dibuja en la partitura; se admite también un texto de pauta que empiece por `~`, para
      marcarlo a mano. **No entra en la huella del sello**, como la procedencia (166, 198): se
      le puede poner a un fragmento ya cerrado sin reabrirlo.
    - **Los datos del pasaje** se leen del repositorio del banco auditivo, que está al lado de
      este (`../auditivo/auditivo.json`): la **rejilla** —el segundo en que empieza cada
      compás—, las **unidades formales**, el audio, la imagen de la partitura y los créditos.
      Nada se copia aquí. Si cambia la grabación, solo se vuelve a medir la rejilla: las
      referencias en compás.tiempo siguen valiendo.
    - **La pantalla** (`js/escucha.js`, nuevo): el crédito de la obra, bajo la partitura, es un
      botón; al pulsarlo se despliega un panel **debajo del ejercicio** —no una ventana aparte—
      con la partitura del pasaje, el audio, los créditos de la grabación y de la partitura, y
      tres botones: **«El fragmento»** (los compases del ejercicio), **«En su contexto»** (la
      unidad formal inmediatamente superior; si el fragmento coincide con una unidad, se sube un
      nivel) y **«El fragmento completo»**. El del medio se oculta cuando coincidiría con otro
      o cuando el pasaje cruza dos unidades y no hay ninguna que lo contenga.
    - **Nada suena por su cuenta**, y la grabación y el sonido de la aplicación **se paran el
      uno al otro**: el que empieza para al otro (`Sonido.anotarAlSonar`). El panel se cierra y
      se calla al cambiar de ejercicio y al enviar.
    - **La grabación se da también en los fragmentos TRANSPORTADOS** (Diego, 9/10/2026: «sí,
      muestra la grabación aunque se trate de un fragmento transportado»), y el panel lo dice:
      «La grabación suena en la tonalidad original, la m, y tú lo estás armonizando en re m».
      `transportadoDe` viaja hasta el ejercicio para poder escribirlo.
    - **La referencia a la obra va ARRIBA A LA IZQUIERDA del recuadro de la partitura**, no
      abajo a la derecha (Diego, 9/10/2026: «para que sea lo primero que lee el estudiante y
      —quizá, ojalá— se anime a leerla y consultarla»). Misma letra y mismo color que tenía;
      cambia el sitio, y en el documento va antes que el lienzo, de modo que también es lo
      primero para quien lee con un lector de pantalla. Revisa la colocación de la decisión 208.
    - **LA LUZ QUE SIGUE A LA GRABACIÓN** (Diego, 9/10/2026: «que se vaya iluminando la
      reducción armónica que trabaja el estudiante a medida que suena el fragmento grabado»).
      Mientras suena, se enciende sobre la partitura DEL EJERCICIO el acorde por el que va la
      música, con la misma marca que usa la aplicación al tocar la realización
      (`marcarSonando`): una sola manera de encender lo mismo. El segundo de cada acorde sale
      de encadenar tres datos que ya existen y no de medir nada a ojo: `tiempos` —en qué negra
      entra cada acorde, contando desde la primera nota del fragmento—, el `desde` del uso —en
      qué compás y parte de la obra empieza— y la rejilla del banco auditivo —en qué segundo
      empieza cada compás—. Funciona con los tres botones: oyendo «En su contexto» o el
      fragmento completo, la luz entra cuando la música llega a los compases del ejercicio y se
      apaga al salir de ellos. Comprobado con los seis acordes del uso de A-6 y con la anacrusa
      del de A-5.
    - **«▶ La grabación», en la barra del alumno** (Diego, 9/10/2026: «como sucede en
      los fragmentos de HookTheory, escuchar el fragmento en reproducción de piano o en
      reproducción original»). Va **justo debajo de «Escuchar propuesta»**,
      alineado con él y a 5 px, pero **sin costar altura**: sale del flujo
      (`position: absolute` dentro de una columna `position: relative`) y cae en el hueco
      libre que ya tiene a su izquierda el renglón de «Grados del bajo» y «Posición
      melódica». `left: 0; right: 0` le da el ancho exacto del botón de arriba. Comprobado
      sobre la página publicada: la barra sigue midiendo 98 px, la partitura no se mueve y
      los dos botones comparten x y ancho. Dos intentos anteriores se quedaron por el camino:
      apilarlos de verdad añadía un renglón entero, y ponerlo al principio del segundo
      renglón lo dejaba desalineado, bajo «Escuchar tono».
    - **EN PANTALLA PEQUEÑA, LOS DOS EN FILA Y EN ICONOS** (Diego, 9/10/2026): un **piano**
      —lo que toca la aplicación, con el instrumento elegido— y unos **auriculares** —la
      grabación de la obra—. Juntos miden 85 px, menos que los 150 del botón de texto que
      había, así que la barra del móvil no crece ni un píxel. El texto completo sigue ahí para
      el lector de pantalla, en `aria-label`, y en el globo. Los iconos salen **solo cuando
      hay grabación**: si el fragmento no la tiene, el botón está solo y conserva su texto de
      siempre, que dice más que un icono suelto. Lo decide la clase `con-grabacion`, que pone
      la página del alumno al cargar el ejercicio. Solo cuando el fragmento trae conexión: suenan los mismos compases que «El fragmento» del panel, sin abrirlo, con la
      misma luz sobre la partitura. Los datos del pasaje se piden al montar el ejercicio —unos
      kilobytes— para que suene en el mismo clic, que es lo que el navegador exige. Mientras
      suena se ve «■ Parar», que con el panel cerrado es el único sitio desde donde detenerla.
    - **Los tres botones del panel van ENCIMA de la imagen** (Diego, 9/10/2026): son lo que se
      usa, y así están a mano sin pasar por delante toda la partitura, que en el móvil es alta.
      **«El fragmento» va en morado lleno**, como «Comprobar»: es la acción principal del
      panel, y sin ella los ojos se iban al reproductor del sistema, que es lo único con color
      ahí abajo (Diego, 9/10/2026). Los otros dos se quedan en blanco: si gritan los tres, no
      grita ninguno.
    - **EL CURSOR SOBRE LA PARTITURA REAL** (Diego, 9/10/2026: «una flecha indicando por dónde
      va la reproducción… el cursor sería una pasada»). Sobre la imagen se dibujan tres cosas:
      el **recuadro** de los compases del ejercicio —en el **morado de la casa**, no en el
      naranja de las técnicas: «naranja sería para las explicaciones y esto es interfaz de
      usuario» (Diego, 9/10/2026), de modo que el recuadro lleva `--marca-apagada`, el
      sombreado el morado al 13 % y la línea el `--marca` entero—, el
      **compás que suena**, sombreado, y una **línea que avanza** dentro de él. El dato que
      faltaba lo entregó el chat auditivo el 9/10 en `auditivo.json`:
      `compasesEnLaImagen: { ancho, alto, compases: [[nº, x0, x1, y0, y1], …] }`, en píxeles
      de la imagen, con el alto del sistema. Todo se coloca en **tanto por ciento** de ese
      tamaño, de modo que vale igual en el ordenador y en el teléfono y no hay que recalcular
      nada al cambiar el ancho. El recuadro se parte en uno por sistema cuando el pasaje cruza
      de uno a otro, y sus extremos se ajustan dentro del compás (el uso de A-5 empieza en el
      2.º tiempo del c. 16). Comprobado contra la medida del chat auditivo: a los 30,76 s la
      línea cae en x = 861,3 px, y él midió 861. Si un fragmento no trae estas medidas, no se
      dibuja nada y lo demás sigue igual.
    - **LAS NOTAS QUE LA REDUCCIÓN QUITA** (asunto 10 con el chat auditivo; Diego, 10/10/2026).
      Una nota de paso cromática, un 6/4 que es solo arpegio, una bordadura: salen de la
      reducción —criterios 2 y 3 del acuerdo— y el alumno no las cifra, pero conviene que las
      vea. En la partitura real se marcan con un **asterisco** sobre la nota y un **globo** con
      la explicación. El dato es un campo opcional de `auditivo.json`:
      `notasEnLaImagen: [{ compas, tiempo, x, y, texto }, …]`, en píxeles de la imagen como
      `compasesEnLaImagen`; los textos los escribe el chat auditivo y los aprueba Diego.
      El globo se abre de dos maneras: **solo**, cuando la grabación llega a esa nota, y se
      queda tres segundos o hasta la marca siguiente; y **a mano**, pulsando la marca (se
      cierra al volver a pulsarla o al tocar la partitura). La marca es un **botón** con el
      texto como nombre accesible, con un blanco de 26 px para el dedo. Se dibujan **todas**
      las del fragmento, porque el alumno puede oír el fragmento entero, pero las de fuera
      del pasaje del ejercicio van más tenues. Sin el campo, no se dibuja nada.
    - **La conexión se le pega a un fragmento que ya estaba en el banco** volviendo a arrastrar
      su archivo, aunque el fragmento esté **cerrado**: está fuera de la huella del sello, como
      la procedencia (198), así que no reescribe nada de lo firmado. Hacía falta porque los
      fragmentos de música real entraron antes de que la conexión existiera. El aviso de la
      importación dice cuántos la han ganado y con qué identificador.
    - Tres cosas que imponen los navegadores: saltar a un segundo exige un servidor con
      peticiones de rango (GitHub Pages las admite); para parar a tiempo no basta
      `requestAnimationFrame`, que se frena con la pestaña detrás, y se vigila también con
      `timeupdate`; y `play()` solo vale desde un clic de verdad del alumno.
    - En el configurador, la fila del banco lleva **unos auriculares** junto a la doble corchea
      de «música real» (204) y el revisor dice «Se puede oír: …». **No hay editor**: la conexión
      viene con el archivo.
    - Los ejercicios de música real los genera `convertir.js` (3 PROYECTO/herramientas-musica-real)
      a partir del original del banco auditivo y su lista de usos; desde el 9/10/2026 lee el
      `original.musicxml` **directamente**, y la transcripción intermedia que había se ha
      retirado. Comprobado: las 80 notas y los tres recortes, idénticos.

245. **El cuaderno, a un toque desde el configurador**
    (7/10/2026, Diego: «quizá el formulario podría contar para llegar a él con un botón antes
    del de resultados en el configurador, de manera que se puedan consultar el formulario y la
    hoja de cálculo con los resultados para ver las entregas»).
    El cuaderno es una **aplicación web de Apps Script** publicada desde la propia hoja de
    respuestas por `MontarCuadernoPractica.gs`, con acceso **«Solo yo»**: se elige la clase o
    el grupo en dos desplegables y salen las calificaciones —media y media por modo de
    ejercicio— y los contenidos —acierto por modo, total, apariciones y fallos—. Su dirección
    acaba en `/exec`.
    - En el configurador hay ahora una casilla **«Dirección del cuaderno»** en la zona C,
      debajo de la de la hoja de respuestas, y **dos** botones nuevos: «Ver el cuaderno →» en
      la cabecera y «Abrir el cuaderno →» en la zona C, los dos **delante** de los de la hoja
      de resultados. El orden es el del uso: el cuaderno es lo que se mira a diario; la hoja de
      respuestas, para comprobar una entrega suelta.
    - **La dirección no viaja en `envio.json`**, igual que la de la hoja de respuestas
      (decisión 234 y la nota de la 61): ese archivo se sube a GitHub, y esta dirección es
      privada —da acceso a las notas de todos—. Se guarda solo en este navegador, bajo
      `armonizar.cuaderno`.
    - Se exige `/exec` y se rechaza `/dev`: la dirección de pruebas de Apps Script solo
      funciona con el editor abierto, y pegarla aquí daría un botón que falla sin decir por
      qué. Se admiten las dos formas de dirección, la de cuenta suelta
      (`script.google.com/macros/s/…/exec`) y la de centro
      (`script.google.com/a/macros/<dominio>/s/…/exec`), que es la de Diego.
    - El mecanismo de «una dirección guardada en este navegador que enciende un botón de la
      cabecera y otro de la zona C» estaba escrito para la hoja de respuestas; ahora está
      escrito **una sola vez** (`conectarEnlaceGuardado`) y se usa dos veces, con su validador
      y sus textos. El comportamiento de la hoja de respuestas no cambia.

244. **La fila «Tonalidad», la primera de todas**
    (6/10/2026, Diego: «en la interfaz del estudiante, en los controles para seleccionar el
    cifrado, la fila de las tonalidades debe ir la primera de todas, no la última, como está
    ahora, pues es lo primero que han de introducir»).
    Desde la decisión 106 el orden de las bandas bajo el pentagrama era **cifrado ·
    fundamental · función · tonalidad**, con un criterio de lectura: arriba la cifra, pegada a
    la música, y debajo lo que se deduce de ella. Pero el alumno no LEE la tonalidad: la
    **escribe**, y la escribe antes que nada, porque sin saber en qué tono está no puede poner
    ni la fundamental ni la función. El orden de la página tiene que ser el del trabajo, no el
    de la deducción. Ahora es **tonalidad · cifrado · fundamental · función**.
    - En `js/partitura.js` la banda de la tonalidad tenía su `Y` calculado al final de todo
      (`Y_FIN_RENGLONES + 0,8 SP`). Ahora hay un `Y_PRIMERA` —el borde de arriba del bloque de
      análisis, justo debajo de la música—, la tonalidad se dibuja ahí y el cifrado baja lo que
      ella ocupa. `Y_FIN_CASILLAS` deja de contarla, así que el dibujo **no crece**: lo que
      antes sobresalía por abajo ahora sobresale por arriba.
    - **Sin fila «Tonalidad» no cambia ni un píxel**: `Y_CASILLA` vale entonces `Y_PRIMERA`,
      que es exactamente la fórmula de antes. Comprobado dibujando: la primera casilla sigue
      en la misma `y`, y el alto total es el mismo.
    - Los cuadros de las técnicas, que llegaban hasta el borde de arriba de las casillas,
      pasan a medirse desde `Y_PRIMERA`, para que sigan abarcando el bloque entero.
    - El rótulo del renglón —«Tonalidad:», decisión 237— se mueve con su banda. El nombre de
      la tonalidad pegado al primer acorde («Re M:») sigue donde estaba, en el renglón de la
      fundamental, que es el suyo.
    - **El recorrido con el teclado no cambia**: la fila «Tonalidad» sigue fuera de él, como
      desde la decisión 188; el cambio de tono se marca aparte.

243. **El 6.º – 4.º – 5.º del bajo también pide el conjunto completo**
    (5/10/2026, Diego: «cuando el bajo hace 6.º – 4.º – 5.º la armonía típica sobre el 4.º
    puede ser II6/5, aunque se admitirán igualmente II6 y IV»).
    Quedaba un caso suelto después de la decisión 240. Esa decisión arregló la regla de la
    octava (R7), pero el 4.º grado al que se **llega por salto descendente desde el 6.º**
    camino del 5.º no lo atiende R7: lo atiende antes **R5 funcional**, que es una regla
    distinta, con su propio orden, escrito mucho antes. Allí el modelo seguía siendo el
    **II6**, con el II6/5 en último lugar. Es decir: el mismo 4.º grado, con la misma
    función y hacia la misma dominante, decía una cosa si el bajo llegaba por grados y otra
    si llegaba saltando desde el 6.º.
    Ahora R5 dice lo mismo que R7: **`II6/5 · II6 · IV`**. El 6/5 delante porque es el
    conjunto completo (4̂ 6̂ 1̂ 2̂) y la formulación llena de la regla; detrás, el II6 antes
    que el IV (decisión 76), porque IV → V con los dos acordes en estado fundamental son las
    quintas paralelas de siempre.
    - **Los tres admitidos no cambian**: eran los mismos antes y después. Lo único que cambia
      es **cuál es el modelo**, que es lo que el alumno ve como respuesta y lo que arrastra
      el modelo de la melodía (decisión 239).
    - **El 6.º grado que precede** sigue teniendo el **VI** como modelo, que no se ha tocado
      y es además el que enlaza con el II6/5: en Do mayor, la–do–mi → fa–la–do–re. La lectura
      alternativa IV6 → IV queda detrás, como estaba.
    - **A quién afecta, medido sobre los 145 fragmentos del banco publicado**: a **cinco**,
      todos de **práctica** —`A4-10-02`, `A4-10-04`, `A4-11-03`, `A4-11-04`, `A4-11-05`—, y
      en una o dos notas de cada uno. **Ningún fragmento de música real cambia.** Como el
      conjunto de admitidos es idéntico, ninguna respuesta ya guardada se vuelve incorrecta:
      los cinco solo cambian si se reimportan.
    - Discrepancias del corpus: **11 de 273**, las mismas. `REGLA-DE-LA-OCTAVA-ENTERA.md`
      regenerado con el guion de la decisión 242; cambian **exactamente dos filas**, la de
      R5 sobre el 4.º grado en cada modo, de `6 · — · 6/5` a `6/5 · 6 · —`.

242. **El documento de la regla de la octava vuelve a salir del motor, y su guion se guarda**
    (5/10/2026, Diego: «actualiza el documento sobre la regla de la octava para que no esté
    desfasado»).
    `REGLA-DE-LA-OCTAVA-ENTERA.md` promete que está generado desde `js/reglas.js` y que, si
    cambia una regla, cambian los dos a la vez. La primera versión se generó con un guion
    que **no se guardó en ninguna parte**, así que el documento se fue quedando desfasado
    sin que nadie pudiera notarlo: le faltaba el II6 sobre el 4.º grado ascendente —justo lo
    de la decisión 240— y daba `+4` solo donde el motor da `+4 · —`.
    - **El guion vive ahora en `herramientas/generar-regla-octava.js`** y se vuelve a pasar
      cada vez que se toca una regla. No lee el código: lo **ejecuta**. Para cada modo, cada
      grado del bajo y cada nota anterior y siguiente posibles —en las tres octavas que
      convierten un mismo par de grados en paso o en salto— construye un bajo de verdad y le
      pregunta al motor qué propone sobre la nota del medio. **6279 contextos**, que se
      agrupan en **73 respuestas distintas**.
    - Usa `Reglas.proponerEn`, no `Reglas.proponer`: el segundo aplica encima la sintaxis de
      la cadencia, que reescribe cifras mirando el fragmento entero, y lo que el documento
      describe son **las reglas**.
    - Detrás de la nota del medio se pone una de relleno, para que no caiga en la posición
      de penúltima, que la regla de la cadencia mira y falsearía el resultado.
    - La fila que motivó todo esto dice ya, en los dos modos: 4.º grado, sale 2.ª ascendente
      → **`6/5 · 6 · —`**, es decir II6/5, II6 y IV.

241. **El 4.º grado del bajo no se puede ordenar sin saber adónde va**
    (5/10/2026, Diego: «corrige esto también, de acuerdo a lo que introdujimos»).
    Continuación de la decisión 240, esta vez en el ejercicio de **solo melodía**. Allí el
    bajo no está escrito: lo elige el motor, y para ordenar los candidatos usa `RO_PREF`,
    una tabla que ordena los acordes **por el grado del bajo y sin mirar el contexto**. Para
    el 4.º grado decía `IV · II6/5 · V4/2 · II6`, con el IV delante **en los tres casos**:
    subiendo al 5.º, bajando al 3.º y sin hacer ninguna de las dos cosas. Es justo el grado
    que no se puede ordenar así.
    Ahora el orden lo decide `costeCuarto`, en el ENLACE, que es el único sitio donde se
    sabe adónde va el bajo: subiendo al 5.º, `6/5 · II6 · IV` (decisión 240); bajando al
    3.º, el V4/2 delante; y si no hace ninguna de las dos cosas, el IV, que es lo que dice
    R7.
    - **El límite, escrito para que no se vuelva a intentar a ciegas.** Con una tabla plana
      no se puede cambiar el orden DENTRO de un grado sin cambiar a la vez lo atractivo que
      ese grado resulta para el bajo. Probadas las dos salidas y medidas sobre los 128
      fragmentos con melodía: **premiando** al 6/5 y al II6, el bajo se va **al** 4.º grado
      donde antes no estaba —aparece el V4/2 donde había V4/3— y se mueven **9** modelos;
      **castigando** al IV, el bajo se va **del** 4.º grado al 2.º y se mueven **5**. Se ha
      elegido lo segundo: son menos y van en la dirección que pide la decisión 76, porque
      delante de la dominante sale el II en vez del IV, y IV → V en estado fundamental son
      las quintas paralelas de siempre.
    - **Lo correcto de verdad** sería separar las dos decisiones —qué grado lleva el bajo y
      qué cifra va encima— en el proponedor de melodía. Es un trabajo de fondo y queda
      anotado en la bitácora.
    - **En el banco publicado no cambia nada**: las respuestas guardadas no se recalculan.
      Los cinco modelos que cambian lo hacen al reimportar.
    - Discrepancias del corpus: **11 de 273**, las mismas de antes.

240. **El II6/5 del 4.º grado ascendente pide una función, no un acorde**
    (5/10/2026, Diego: «en la regla de la octava, tal como te la pasé y como aparece también
    en Furno, el 4.º grado de la escala, cuando asciende, se armoniza con II6/5. Esto ha de
    entenderse de la siguiente manera: cualquier combinación que incluya los sonidos
    incluidos en el II6/5, es decir, tanto el II6/5 como el II6 o el IV, entendidos como
    subconjuntos del conjunto de notas completo que es el II6/5… El II6/5 sobre la nota 4.ª
    lo que está pidiendo es usar la función subdominante delante de la dominante que irá en
    el 5.º, cual subdominante puede ser más variado»).
    En Do mayor, con fa en el bajo: **II6/5 = fa–la–do–re**, **II6 = fa–la–re**, **IV =
    fa–la–do**. Los tres comparten el núcleo fa–la, los tres llevan el 4.º grado en el bajo y
    los tres son la misma subdominante camino de la dominante. Escribir II6 —como hace
    Mendelssohn en la partitura que motivó esto— **no incumple la regla de la octava**: la
    realiza con menos notas. Importa de cara a la música real, donde el compositor elige.
    - **El motor ya los admitía los tres.** Medido sobre la escala entera en Do mayor:
      `do 53 | re +6,6 | mi 6 | fa 65,6,53 | sol 53,7+ | la 6,53 | si 65d,6 | do 53`. Un II6
      sobre el 4.º grado ascendente nunca se ha dado por malo.
    - **Lo que estaba mal era cómo se contaba.** El porqué que lee el alumno decía «6/5; si
      la lección no lo tiene, II6 (IV solo si la melodía trae la tónica)», que presenta el II6
      y el IV como el recurso de cuando falta el bueno. Ahora dice: «la subdominante que
      precede a la dominante. El 6/5 es el conjunto completo (4̂ 6̂ 1̂ 2̂); el II6 y el IV son
      subconjuntos suyos y valen igual». R5 funcional se ha redactado igual —y, el mismo día,
      **también reordenada**: decisión 243.
    - **El modelo sigue siendo el II6/5** (Diego, preguntado: «siempre el II6/5»): es la
      formulación llena de la regla, y el II6 y el IV quedan admitidos detrás. El orden entre
      esos dos no cambia (decisión 76): II6 antes que IV, porque IV → V en estado fundamental
      son las quintas paralelas de siempre.
    - En un fragmento de **música real con las dos voces**, el modelo de la melodía sigue al
      del bajo desde la decisión 239, así que sobre el 4.º grado ascendente las dos voces
      dicen II6/5. Comprobado sobre la escala do–re–mi–fa–sol–do con melodía: bajo
      `53 +6 6 65 53 53`, melodía `I53 V+6 I6 II65 V53 I53`.
    - **Quedaba pendiente** el ejercicio de **solo melodía**, donde el orden por grado del
      bajo (`RO_PREF`) ponía el IV delante y el II6 el último sin distinguir si el 4.º grado
      asciende o desciende. **Corregido el mismo día en la decisión 241**, con `costeCuarto`
      en el enlace.
    - De paso, un porqué que mentía: la rama del 4.º grado que baja al 3.º sin venir del 5.º
      decía «llegando por salto», y cubre también el principio de la frase y la 2.ª
      ascendente. Ahora dice «sin venir del grado 5».

239. **La melodía y el bajo de un mismo fragmento hablaban de armonías distintas**
    (4/10/2026, Diego, mirando el modelo de la Marcha en Re: «pues no… la armonía de Bach en
    el primer compás debería ser I V+4 I6 V+6 y seguir así»).
    **Fallo, encontrado y corregido.** `preferir()` es la función que, en cada nota, pone
    delante el acorde que encaja con la otra voz escrita: es lo que hace que el bajo y la
    melodía de un mismo fragmento describan **la misma armonía**. Para decidirlo compara la
    fundamental del acorde con el bajo que suena ahí. Pero `Teoria.bajoDe` devuelve ese bajo
    **sin octava** —solo le hace falta decir qué nota es—, y `Teoria.clase` la calcula desde
    la nota midi, que sin octava sale `NaN`. La comparación daba **siempre falso**, de modo
    que en la melodía esa preferencia **no se ha aplicado nunca**: el modelo acababa siendo
    el primero que proponía el motor, sin mirar el bajo del propio fragmento.
    - Se compara ahora por clase de altura poniéndole una octava cualquiera, que para eso da
      igual cuál sea.
    - Y entre los acordes que cuadran se elige **el del mismo cifrado que la otra voz**:
      sobre un mismo bajo caben el 6 y el 6/5̸ —con séptima y sin ella—, y mirando solo la
      nota del bajo se quedaba el primero de la lista. Para eso `preferir` recibe ahora el
      modelo de la voz ya analizada.
    - Medido: de los 145 fragmentos del banco, **81 darían otro modelo si se volvieran a
      importar**, todos ellos de los 114 que tienen las dos voces escritas. Dos ejemplos:
      en A3-1-08 el bajo dice `53 53 7+ 53` y la melodía decía I·**V7+**·V53·I, cuando ha de
      decir I·**V53**·V7+·I; en A3-2-05 el bajo dice `53 6 53` y la melodía decía
      I·**I53**·V, cuando ha de decir I·**I6**·V. En los dos casos el modelo viejo
      contradecía al bajo del propio fragmento.
    - **En el banco publicado no cambia nada**: las respuestas guardadas no se recalculan
      nunca (decisión 219). Esto actúa al importar, y por tanto en lo que entre de aquí en
      adelante.

238. **Ritmo armónico: una nota puede llevar dos acordes, y una nota puede no llevar ninguno**
    (4/10/2026, Diego, en tres pasos. Primero: «quiero incorporar esta partitura, que incluye
    una blanca en la soprano y dos negras en el bajo… aunque haya una blanca, que pueda haber
    sobre ella dos números de acorde… el la de la soprano sirve tanto para el sol negra como
    para el fa negra». Después: «las corcheas de la soprano no todas implican cambio de
    acorde, sino que las armonías van al ritmo de las notas del bajo… ¿tantos acordes para
    las corcheas como notas negras en el bajo, y allí donde el bajo hace sonar las negras?».
    Y por último: «también puede suceder que sea el bajo el que se mueva en corcheas y la
    soprano en ritmo de acorde: por ejemplo, el do corchea del final, que no le corresponde
    acorde ninguno».)

    Hasta aquí la aplicación daba por supuesto que **cada nota escrita lleva un acorde y solo
    uno**. En un fragmento de práctica es cierto, porque las dos voces se escriben al mismo
    paso. En música de verdad no: la Marcha en Re de C. Ph. E. Bach pedía dos acordes sobre
    su blanca sin manera de decirlo, y pedía ninguno sobre su do corchea.

    - **La regla.** No manda ninguna de las dos voces: manda el **pulso**. Hay acorde en cada
      momento en que ataca alguna de las dos voces y ese momento **cae en parte** del compás;
      lo que ataca a contratiempo es nota de paso, bordadura o escapada, y no lleva acorde.
      Así sale bien en los dos sentidos —la blanca de la soprano recibe los dos acordes de
      las dos negras del bajo, y el do corchea del bajo no recibe ninguno— sin tener que
      decidir quién lleva la voz cantante. Se exige además que **las dos voces estén
      sonando**: donde el bajo calla no hay acorde, que es el caso de la anacrusa («las
      anacrusas usualmente no se armonizan»). El pulso sale del compás: negra en 4/4 y 3/4,
      blanca en 2/2, negra con puntillo en 6/8, 9/8 y 12/8, corchea en 3/8.
    - **Solo en música real con las dos voces.** La marca es tener obra (decisión 210) y que
      haya bajo y soprano: la rejilla nace de compararlos. En los fragmentos de práctica no
      cambia absolutamente nada.
    - **Qué se guarda.** En la entrada, las dos voces **tal como están escritas** y, aparte,
      `rejilla`: los momentos que llevan acorde, en negras desde el principio del fragmento.
      Va en la entrada y no en cada voz porque la armonía es una sola, y por eso **las dos
      voces tienen por fuerza los mismos acordes**. Las respuestas van **por acorde**, no por
      nota.
    - **Cómo se las arregla el resto del programa para no enterarse.** Al construir el
      ejercicio, la voz se **remuestrea** sobre la rejilla: un acontecimiento por acorde, con
      la nota que esté sonando en él. Eso es lo que miran el motor, la corrección, el
      recorrido y el registro, que siguen viendo exactamente un acorde por nota y no han
      tenido que tocarse. La voz escrita viaja aparte, en `compasesEscritos`, y los momentos
      de los acordes en `tiempos`; las usa solo la partitura.
    - **El dibujo, por tiempo.** La partitura ya no coloca las notas una detrás de otra: hace
      una lista de **momentos** —todos los ataques escritos y todos los acordes, mezclados y
      en orden—, le da a cada momento su x, y después dibuja cada cosa en el suyo. Las
      cabezas de nota, con su figura escrita: la blanca sigue siendo una blanca. Las casillas
      y los números, en los momentos de la rejilla. Sin rejilla las dos listas son la misma y
      el dibujo sale **idéntico** al de antes: comprobado sobre los 145 fragmentos en los
      cuatro modos —580 partituras— comparando el SVG elemento por elemento, cero
      diferencias.
    - **La nota real de la melodía.** Una nota de paso puede caer **en parte**, justo donde
      empieza el acorde, y entonces la nota que representa a la melodía en ese acorde no es
      la que ataca con él sino la siguiente (Diego: «ese si corchea no es nota real, sino
      nota de paso en tiempo fuerte, y la nota real es el do… y lo mismo con el fa♯: la nota
      real es el mi de a continuación»). Y no hay que adivinarlo, porque **el bajo lo dice**:
      de las notas de la melodía que atacan dentro del acorde se toma la primera que forme
      acorde con el bajo —la que cabe en alguno de los cifrados que el motor admite ahí—; si
      ninguna cabe, o si la melodía viene ligada y no ataca, se deja la que suena. En la
      Marcha acierta en los quince acordes: sustituye exactamente el si → do♯ de los compases
      2 y 3 y el fa♯ → mi del compás 4, y no toca ninguno de los otros doce. Lo elegido se
      guarda en `reales` y entra en la huella del sello.
    - **El aviso de una voz solo tapa a esa voz.** Un fragmento con avisos no sale en las
      fichas; pero en música de verdad la melodía puede traer apoyaturas que se queden sin
      acorde posible mientras el bajo está impecable, y entonces el fragmento sirve
      perfectamente para cifrar el bajo. Antes de este cambio, la Marcha estaba en el banco y
      **no llegaba a ningún alumno, ni siquiera para el bajo**. Medido sobre el banco
      publicado: los modos de bajo —análisis, armonización de bajo y audición— pasan de 129 a
      131 fragmentos (entran A3-3-25 y A3-3-26); la armonización de soprano se queda en 126.
      No sale ninguno de ninguna lista.
    - **Retoque a mano.** La regla no lo ve todo: una armonía sincopada de verdad cambia a
      contratiempo. En el configurador, al revisar un fragmento con rejilla, aparece el cuadro
      **«Ritmo armónico»**: un botón por cada momento en que ataca alguna de las dos voces
      —«2·1» es compás 2, tiempo 1; «5·2,5» es a contratiempo—, marcado cuando lleva acorde.
      Se toca lo que haga falta y «Rehacer con esta rejilla» vuelve a analizar las dos voces;
      «Volver a la automática» deshace. Lo que el profesor marque manda. Un fragmento cerrado
      no se toca sin reabrirlo, como siempre.
    - **El editor del configurador, con rejilla.** Trabaja con la voz vista desde la rejilla
      —un acontecimiento por acorde, que es lo que tiene la tabla de revisión y lo que casa
      con las respuestas—; la música escrita se queda en la entrada y se le devuelve al
      guardar. Quien quiera cambiar la música tiene el cuadro de texto, y al tocarlo el
      fragmento se suelta del banco y vuelve a ser uno normal, como hasta ahora.
    - **La Marcha en Re, de punta a punta.** 15 acordes donde la melodía escrita tiene 19
      notas y el bajo 16. Bajo: `53 +4 6 +6 | 53 +4 6 +6 | 6 53 6 53 | 53 53 53`. Melodía:
      `I53 V+4 I6 V+6 | I53 V+4 I6 V+6 | I6 I53 V6 V53 | I53 I53 I53`. Los quince coinciden
      uno a uno entre las dos voces, y sin ningún aviso.

237. **Cada renglón dice lo que es**
    (3/10/2026, Diego: «junto al cifrado se muestra la etiqueta Función:. Sería conveniente
    que también apareciera, de forma similar, Cifrado interválico:, Sonido fundamental: y
    Tonalidad:, de manera que supiera a qué se refiere cada renglón»).
    Las cuatro filas se rotulan ahora igual, a la izquierda de la suya y una sola vez. Antes
    solo lo hacía «Función:», que era el rótulo menos necesario de los cuatro: la fila de las
    funciones es la única con un contenido —T, S, D— que no se confunde con nada.
    - **De dónde sale el sitio.** A la altura de los renglones, a la izquierda del primer
      acorde, no se dibuja nada: la clave, la armadura y el compás van arriba, en el
      pentagrama. Lo que pasaba es que el viewBox empieza en 0 y lo que se saliera por la
      izquierda se recortaba. Ahora el margen izquierdo se agranda **lo justo** para que quepa
      el rótulo más largo de los que ese ejercicio vaya a escribir, y nada más: un ejercicio
      sin fila de funciones no paga por «Función:».
    - **El nombre de la tonalidad no estorba.** La caja de «Do M:» ocupa el hueco pegado al
      primer acorde en el renglón de las fundamentales (o en el de las funciones, si no se
      piden las fundamentales). El rótulo de ese renglón se pone **a su izquierda** y se
      cuenta con su ancho, medido con el nombre de este fragmento. Con eso se arregla de paso
      un solapamiento que ya existía: con `pedirRomano: false`, «Función:» y «Do M:» caían en
      el mismo sitio.
    - **Lo que cuesta.** El hueco reservado son unas 75 unidades de las ~450 del dibujo, así
      que la música se dibuja alrededor de un 15 % más pequeña. Comprobado en móvil (390 px):
      se sigue leyendo bien. Si algún día estorba, los rótulos cortos —«Cifrado:»,
      «Fundamental:»— cuestan la mitad y es cambiar dos cadenas.
    - Comprobado en los cuatro modos, con la tonalidad dada y por pedir, sin fila de
      funciones y con un enlace sin fundamentales: ningún rótulo se recorta por la izquierda,
      ninguno pisa el nombre de la tonalidad, y cada fila escribe el suyo solo si existe.

236. **Si hay que marcar la tonalidad, tiene que haber con qué marcarla**
    (2/10/2026, Diego: «no aparecen los controles para seleccionar la tonalidad, con lo que es
    imposible resolver el ejercicio satisfactoriamente»).
    **Fallo, reproducido y corregido.** La paleta de tonos se pintaba solo si además se pedía
    el sonido fundamental: `if (!hayFilaTonalidad() || !estado.pedirRomano) …`. Son dos cosas
    que no tienen nada que ver, y al atarlas aparecía un ejercicio **sin salida**: con un
    enlace de los repartidos antes de la decisión 233 —los que llevan `pedirRomano: false`, que
    la aplicación sigue entendiendo a propósito— la fila «Tonalidad» salía **editable**, con
    sus casillas enfocables, y no había **ninguna** manera de rellenarlas: ni paleta ni atajos
    de teclado, porque las teclas no se construían siquiera. Medido antes de tocar nada: tres
    casillas editables, cero teclas.
    Ahora la paleta depende de una sola cosa, la que corresponde: **que la fila se pueda
    editar** (`tonalidadEditable()`, es decir, tonalidad por pedir, no bloqueada y sin
    corregir). Comprobado en los cuatro modos y en enlace viejo y nuevo: con la tonalidad por
    pedir la paleta aparece y la casilla se rellena **con el ratón y con el atajo de teclado**;
    con la tonalidad dada —y en audición, que la da siempre por la decisión 232— sigue sin
    aparecer, que es lo correcto, porque no hay nada que elegir.
    · De paso se cierra un agujero pequeño: al salir sin construir las teclas, un número
    pulsado con el foco en una casilla de tonalidad ya no rellena nada cuando la fila viene
    dada. Antes las teclas se creaban igual, escondidas, y seguían respondiendo al atajo.

235. **El cuaderno de calificaciones, en dos hojas; y el modo de la práctica, dato y no conjetura**
    (2/10/2026, Diego).
    - **Dos hojas en lugar de una.** La hoja única «Cuaderno» mezclaba dos lecturas que se
      hacen en momentos distintos, y Diego las separó por lo que cada una responde:
      **«Contenidos»** —«me serviría para saber cómo lleva la materia»— con el resumen de toda
      la clase arriba y el semáforo por alumno debajo; y **«Calificaciones»** —«para saber lo
      aplicado que ha sido»— con un alumno por fila, una columna por práctica, la mejor nota de
      primer intento, la media y las prácticas enviadas. «Cuaderno» se elimina al ejecutar, y
      se elimina **al final**: si algo falla antes, queda la hoja vieja y no ninguna.
      · En «Calificaciones» se congelan las dos primeras columnas: la tabla crece a lo ancho
      con cada práctica nueva y sin eso se pierde de vista de quién es la fila.
      · Corregido de paso un fallo latente: la hoja de respuestas se localizaba cogiendo *la
      primera que no se llamara «Cuaderno»*, lo que con dos hojas nuevas y una «Hoja 1» suelta
      podía acabar leyendo la equivocada. Ahora se reconoce **por su cabecera**.
    - **La media por modo.** Cuatro columnas más en «Calificaciones», a la derecha de la media
      general y antes de «Prácticas enviadas»: análisis, audición, armonización de bajo y de
      soprano. Se calculan sobre **las mismas notas que la media general** —la mejor de cada
      práctica, no cada envío—, así que repetir una ficha no pesa doble. «Prácticas enviadas»
      no se colorea: es una cuenta, no una nota, y en verde engañaría.
    - **El modo, exacto y no deducido.** La primera versión reconocía el modo leyendo el
      **título** de la práctica, que es lo único que llegaba. Funcionaba con los títulos que
      genera la aplicación sola —los de los códigos QR del libro y el automático del
      configurador—, pero no con los que escribe Diego a mano, que no siempre lo nombran, y
      podía equivocarse con un «El bajo de Corelli» que en realidad es análisis. Diego pidió
      que fuera exacto, así que **el modo viaja ahora como un campo propio del formulario**:
      `Registro.resumen()` lo expone (`modo`, el que fijó quien abrió la práctica) y
      `envio.js` lo manda con el nombre que entiende un humano —«Análisis», «Audición»,
      «Armonización de bajo», «Armonización de soprano»—, porque acaba en una columna que se
      lee. El cuaderno usa ese campo siempre que está.
      · **La deducción por el título se queda como plan B**, para las entregas anteriores al
      campo, que lo tienen en blanco. Un título es siempre de un solo modo, así que basta con
      que **un** alumno envíe con la aplicación nueva para que la columna entera quede bien
      clasificada, incluidas las entregas viejas de ese mismo título. Al terminar, el script
      dice cuántos modos ha tenido que deducir y qué títulos se quedan fuera de las cuatro
      medias: si sale 0, son exactas y no hay nada que revisar.
      · Formulario y aplicación **pueden actualizarse por separado**, sin coordinar el momento:
      una marca `ZZ…ZZ` sin valor se queda en blanco, y un valor sin marca no se manda.

234. **Las ventanas de ayuda, sin salidas falsas; y la hoja de resultados, a un botón**
    (2/10/2026, Diego).
    - **Fuera los enlaces de la banda oscura en `cifrados.html` y `estructuras.html`** («para
      que los estudiantes no pulsen allí esperando regresar al fragmento en el que estaban
      trabajando»). Es la decisión 225 llevada a su sitio natural: allí se ocultaron en la
      pantalla del alumno cuando el enlace trae trabajo; aquí se quitan del todo, porque estas
      dos páginas **son** la ventana de ayuda —se abren desde el ejercicio y se vuelve con
      «Cerrar», que le devuelve el foco—. Un enlace ahí no lleva de vuelta: abre la aplicación
      de cero en esa misma ventana. Queda el logotipo, que identifica el sitio y no hace nada.
    - **El botón de la hoja de resultados, en la zona C** («necesito un botón que me abra la
      hoja de cálculo o donde sea que se está recibiendo la información»). Existía —en la
      cabecera, `#btn-resultados`— pero **solo aparecía con la dirección ya puesta**: quien
      nunca la hubiera pegado no tenía manera de enterarse de que existía. Ahora hay otro al
      lado de la casilla que lo enciende, y **apagado dice qué le falta**: «pega aquí arriba la
      dirección de la hoja de respuestas», o «esa dirección no parece una hoja de cálculo de
      Google» si lo pegado no vale. La dirección sigue viviendo solo en este navegador y **no
      viaja en `envio.json`**: es suya y no tiene por qué publicarse en GitHub.

233. **El revisor del banco cabe en una pantalla, y la voz no se pierde al pasar de fragmento**
    (2/10/2026, Diego, tres peticiones de la misma sesión de revisión).
    - **Escribir el fragmento se pliega.** El cuadro de texto con las notas y los datos del
      ejercicio —tónica, modo, compás, título y colección— pasan a un desplegable interior
      (`#det-escribir`), con lo que **«Revisando el bajo / la melodía», el botón de analizar,
      el recorrido y la partitura revisada caben juntos**. Al revisar el banco nada de eso se
      toca: el texto de las notas y los datos vienen puestos del fragmento. Sale plegado y,
      una vez abierto, **sigue abierto** mientras se pasa de un fragmento a otro, porque el
      elemento no se vuelve a crear.
      · El aviso de error de lectura del fragmento vive dentro de ese plegable, así que
      cuando hay algo que decir **se abre solo**: un error escondido detrás de un triángulo no
      es un error, es una trampa.
    - **La voz se conserva al cambiar de fragmento** (Diego: «si estoy revisando melodías, al
      pasar de un fragmento al siguiente lo primero que se me muestre sea la melodía, y
      viceversa»). El recorrido cargaba siempre con el modo del FILTRO, de modo que una sesión
      entera repasando melodías obligaba a pulsar «la melodía» en cada fragmento. Ahora la voz
      que se está revisando manda, en los tres caminos: las flechas, el salto automático al
      cerrar un fragmento y el botón «Cargar» de la tabla. Si el fragmento al que se va **no
      tiene esa voz escrita**, se abre con la otra **y se dice por qué**: callarlo dejaría al
      profesor creyendo que sigue en melodías. (`modoParaVoz` y `modoAlCambiarDe`; el enlace
      `#id=…` conserva su regla propia, porque es una intención nueva, no un recorrido.)
    - **Los mandos del banco, en la sección del banco.** Descargar, cargar y vaciar el banco, y
      el semáforo que dice si coincide con lo publicado, estaban debajo de «A · Preparar una
      ficha» —que es lo que se hace cada semana— y son del banco. Pasan a «B · El banco de
      fragmentos», que es donde uno los busca.

232. **Todo fragmento lleva su tonalidad indicada, y los QR del libro piden las funciones**
    (2/10/2026, Diego: «creo que es buena cosa que los alumnos sepan la tonalidad del
    fragmento, bien porque se les pregunte o porque se les muestre, porque eso les ayudará a
    decidir qué acordes han de emplear»).
    - **La regla, una para todo** —configurador, enlaces sueltos y QR—. La fila «Tonalidad»
      **está siempre**, module o no module el fragmento, y lo único que se gradúa es quién la
      rellena: `dadas` (se le muestra) o `pedir` (la marca él, incluido el tono de partida, y
      decidir que NO cambia de tono es parte del ejercicio). **Desaparece el modo
      automático** —fila solo si modulaba—, que dejaba sin tonalidad indicada justo a los
      fragmentos que no modulan, la mayor parte del banco. Con él cae la **decisión 112**
      («pedir lo que no hay que pedir no es pedir»): en un fragmento que no modula sí hay algo
      que pedir, que es el tono de partida.
    - **Lo repartido gana la fila sin tocar nada.** Los enlaces de los alumnos y los
      ejercicios del corpus no llevan el dato `tonalidades`; ausente pasa a significar
      `dadas`. El valor viejo `'no'` también: era «sin fila», y sin fila ya no hay.
    - **En audición nunca se pide** (Diego: «se le da siempre la tonalidad marcada, porque lo
      que me interesa es el reconocimiento funcional, no el oído absoluto»): allí `pedir` se
      convierte en `dadas`. El configurador lo dice en su propia ayuda cuando el tipo es
      audición, para no prometer algo que no va a pasar.
    - **El nivel avanzado queda preparado y guardado: `'oculta'`.** Sin fila y sin aviso: si
      el fragmento modula, se cifra igualmente en sus tonalidades verdaderas pero no se le
      dice ni dónde cambia ni a qué tono. Es lo que antes hacía `'no'`, con valor propio para
      que la regla de audición pueda respetarlo —es una decisión deliberada del profesor, no
      un descuido— y para no confundirlo con los enlaces viejos. **No se ofrece todavía en el
      configurador**; cuando Diego lo quiera, es una opción más en el desplegable.
    - **Las cuarenta tareas del libro, sin reimprimir nada.** El QR impreso lleva un código
      corto que traduce `f.html`, así que cambiar lo que significa es cambiar un archivo del
      servidor (decisión 128). En `COMUN` se añade lo que faltaba en los cuestionarios:
      `funciones: 'pedir'` —el alumno indica también la función tonal de cada acorde—,
      `tonalidades: 'dadas'` y `estructurasTon: 'fragmento'` —el cuadro de estructuras, en el
      tono del fragmento—. Ni un código cambia.
    - **Y el revisor enseña la fila.** (Diego: «muestra en el configurador también la fila de
      tonalidad, para que al revisar los fragmentos pueda comprobar si es correcta toda la
      información que se le presentará al estudiante».) Antes se dibujaba solo si el fragmento
      modulaba. Va rellena nota a nota —más de lo que ve el alumno, que la ve en la primera y
      en cada cambio—, para que cada renglón del sistema lleve su tono escrito a la izquierda.
    - **Medido**: los **40 códigos** impresos, uno a uno. **35 funcionan** con funciones,
      tonalidad y cuadro de estructuras en su tema. **5 no dan ejercicio, y no por esto**:
      los cuatro de `a38` (lección A3-8, tema 12, que **no tiene ni un fragmento en el banco**)
      y `a410-soprano` (el tema 13 solo tiene fragmentos de bajo, sin melodía). Comprobado que
      fallaban igual antes del cambio. Probado además el camino nuevo —`pedir` sobre un
      fragmento que no modula—: la fila sale vacía, el alumno marca el tono y la corrección
      responde «Tonalidad de partida: bien marcada (Do M)» o «has marcado Sol M (no es esa)».

231. **Las dos filas de análisis ya no se pueden quitar: solo se dan o se piden** (2/10/2026,
    Diego: «en los controles “fila de funciones tonales” y “fila de tonalidad”, eliminar las
    opciones “Sin fila…”; lo que decidiremos será si se muestran automáticamente —más fácil y
    rápido— o si el alumno ha de marcarlas —algo más difícil—»).
    - **Qué desaparece.** De *Fila de funciones tonales*, «Sin fila de funciones»; de *Fila
      tonalidad*, «Sin fila de tonalidades» **y también «Automático»**, que Diego quitó en la
      misma frase. Los dos controles quedan con dos valores, **Dadas automáticamente** y
      **Pedirlas**, y el primero es el de partida. Es un cambio pedagógico, no de interfaz:
      **toda ficha nueva lleva las dos filas**, y lo único que se gradúa es si el alumno las
      lee o las escribe.
    - **Lo viejo sigue abriéndose.** El motor entiende igual que antes `funciones` ausente y
      `tonalidades: 'no'`, de modo que las fichas repartidas no cambian. Lo que cambia es lo
      que el configurador genera. Al cargar en el configurador un ejercicio o un borrador sin
      fila, el control se coloca en «dadas», que es el nuevo punto de partida.
    - **El nombre corto en el desplegable y el matiz debajo.** Las opciones eran frases —«Dadas:
      el alumno ve la función de cada acorde»— y eso hacía el control tan ancho que no cabían
      tres en un renglón; además, un matiz leído dentro de un desplegable cerrado no se lee,
      se adivina. Ahora el desplegable dice **qué** y la explicación de debajo dice **qué
      significa**, en texto normal.
    - **Tres columnas iguales** (`fila-tres`): un control en cada una, del mismo ancho y
      alineadas por arriba —lo que ha de cuadrar es el rótulo, no el pie de una explicación
      más larga que otra—. La *ayuda con los sonidos fundamentales* se acorta igual
      («Mostrar la lista», «Limitar la paleta», «Ninguna») con su explicación debajo.

230. **Los dos bloques de la ficha, por grupos con rótulo** (2/10/2026, Diego dictando los
    grupos de los dos: «primero, los controles sobre formato o características no musicales…
    después controles sobre Armonía diatónica… después controles sobre Armonía cromática»).
    - **«Qué fragmentos entran»**, en cuatro grupos: lo que NO es música —tipo de ejercicio,
      lección, **nivel (dificultad)** y procedencia—; **Armonía diatónica** —modo y
      alteraciones de la armadura—; **Armonía cromática** —modulación y el 6.º descendente—;
      y el tamaño y el título de la ficha.
    - **El 6.º descendente cambia de bloque.** Estaba en «Cómo se le presenta al alumno» y no
      es una manera de presentar nada: dice **qué armonía se da por buena** sobre esa nota, que
      es exactamente lo que hace el resto del filtro. Y junto a «Modulación» tiene sentido:
      las dos son cromatismo. El código no se entera —los dos controles se leen por su
      identificador—, de modo que el cambio es solo del HTML; lo único que gana es que el
      botón «Valores por defecto» del bloque ahora también lo devuelve a su sitio.
    - **«Cómo se le presenta al alumno»**, en tres: *Controles que se le presentan* —la ayuda
      con los sonidos fundamentales, la **fila de funciones tonales** y la **fila
      tonalidad**—; *Obtener feedback y evaluación* —la casilla de los reintentos, con el
      texto que Diego dictó: «El estudiante tiene oportunidad de mejorar su respuesta antes de
      conocer la solución definitiva»—; e *Información de apoyo* —los grados del bajo y las
      dos ventanas que el alumno puede abrir—.
    - **Rótulos con un término destacado.** «Ayuda con los **sonidos fundamentales**»,
      «**Cuadro de estructuras armónicas**, el botón del alumno», «**Cuadro de cifrados**, el
      otro botón»: el ojo cae en lo que nombra el control y no en la frase entera.
      (`span.rotulo-mixto`: el rótulo en tinta normal y el `b` de dentro con el estilo de
      siempre.)
    - **Y apretado**: `fila-apretada` baja el aire entre renglones de 12/14 px a 8/6 y quita
      el margen de los campos. El bloque del filtro, con once controles, pasa de ocupar media
      pantalla a 514 px. De paso, los campos numéricos —los compases— reciben por fin el mismo
      estilo que los demás: estaban sin tocar, con el borde y el alto que les pone el
      navegador, y desalineaban su renglón.
    - **Segunda vuelta, el mismo día.** Los rótulos de los dos grupos de armonía van **en el
      mismo renglón que sus controles**, a su izquierda (`grupo-en-linea`): dos renglones para
      un grupo de dos controles era medio bloque gastado en decir de qué van. Se alinean por
      abajo y se levantan 10 px, para quedar a la altura del texto del desplegable y no de su
      borde. Los otros dos grupos del bloque conservan su rótulo en renglón propio: el primero
      no lo necesita —lo encabeza el título del bloque— y el último lleva tres controles, uno
      de ellos ancho. Y «Obtener feedback y evaluación» se queda en **«Feedback y
      evaluación»**.

229. **«Cómo se le presenta al alumno», reordenado y con dos casillas menos** (2/10/2026,
    Diego, dictando el orden campo a campo y pidiendo quitar dos).
    - **El orden** es ahora el del trabajo: lo que toca la respuesta —la ayuda con los sonidos
      fundamentales y el modelo del 6.º descendente—, lo que toca las filas de análisis
      —funciones y tonalidades—, lo que toca la lectura del bajo —los grados de la escala—, y
      por último cómo se corrige.
    - **Un grupo propio para las dos ventanas de ayuda**, bajo el rótulo *Información
      adicional de apoyo* y en dos columnas: a la izquierda el desplegable de las estructuras,
      a la derecha el cuadro de cifrados, que no tiene nada que elegir y por eso es solo
      explicación. Juntos porque la pregunta que se hace uno al prepararlos es la misma —¿en
      qué tono los verá?— y la respuesta es distinta.
    - **El cuadro de estructuras pasa a transportarse POR DEFECTO.** La opción sigue estando
      —el cuadro en Do mayor y la menor es el del libro—, pero ya no es lo que sale sin tocar
      nada. Un borrador guardado antes, que no llevaba esta opción, hereda el nuevo defecto.
    - **Fuera «En una ficha, dar los grados solo en el primer fragmento»** y **fuera «Pedir
      también el sonido fundamental del acorde»**. Las dos salen del configurador, no del
      motor: `gradosPrimero` y `pedirRomano: false` siguen entendiéndose al abrir una ficha,
      porque hay enlaces repartidos que los llevan y han de seguir funcionando; lo que ya no
      se hace es generarlos. Desde aquí, el sonido fundamental se pide siempre.
    - **Y la explicación de un campo deja de vestirse de rótulo.** La regla de estilo pintaba
      de morado y en negrita cualquier `span` hijo de `.campo`, y eso se llevaba por delante
      los `span.ayuda`, que salían como si fueran títulos (Diego: «el resto de la explicación
      en texto normal del resto de explicaciones, no resaltado en morado»). Arreglado para
      todos los campos, no solo para los nuevos.

228. **La marca de versión viaja también a las ventanas de ayuda** (1/10/2026, Diego: «los
    cifrados y las estructuras de ejemplo no se muestran en la tonalidad del fragmento cuando
    se pulsan los botones correspondientes desde la ventana práctica del estudiante»).
    - **Qué pasaba.** Las páginas de ayuda piden sus `.js` con `?v=…`, de modo que el guion
      nuevo llega siempre. Lo que NO llevaba marca era **el HTML**, y ese es justamente el que
      el navegador se guarda. La ventana de ayuda es además de las que se quedan abiertas o
      se reabren por su nombre, así que se abría una copia vieja de `cifrados.html`, que pedía
      el guion viejo —el que no sabe de `?ton=`— y el cuadro salía en Do mayor por mucho que
      la dirección dijera otra cosa. Comprobado en el sitio publicado: la dirección que genera
      el botón era la correcta (`cifrados.html?ton=G-m`) y la página respondía bien al
      pedírsela a mano; el fallo estaba en la copia guardada.
    - **Qué se hace.** La marca va también en la dirección: `cifrados.html?ton=G-m&v=20261003-2200`.
      Cada versión es así una dirección distinta y no hay copia vieja que pueda servirse. La
      marca se lee del pie de la propia página, de modo que no hay un segundo sitio que
      actualizar en cada entrega.
    - **Y el cuadro de estructuras dice siempre en qué par de tonalidades está**, lo
      transporte o no: «en Do mayor y la menor», «en Si♭ mayor y sol menor». Diciéndolo solo
      al transportar, no había manera de distinguir *esta ficha no pide transportarlas* de
      *esto no funciona*, y esa distinción hay que poder hacerla de un vistazo. (Recordatorio:
      el transporte de las estructuras es una opción de la ficha —decisión 226—, así que los
      enlaces generados antes de existir no lo piden y no lo harán.)

227. **El semáforo del banco dice QUIÉN VA DELANTE, no solo que no coinciden** (1/10/2026,
    Diego: «el configurador me avisa cuando los fragmentos en el banco y en la página son
    distintos, pero lo que de verdad necesito saber es cuáles son más recientes, si los de la
    web —para descargarlos y publicarlos— o los publicados —para importarlos a la web—»).
    - **Faltaba una fecha, y `cerrado` no servía.** `cerrado` dice cuándo se FIRMÓ el
      fragmento, no cuándo se tocó por última vez: uno retocado después de firmarlo conserva
      la fecha vieja (por eso existe el aviso de la huella rota). Así que cada fragmento lleva
      ahora **`tocado`**, un sello con la hora.
    - **El sello no se pone a mano.** Hay trece sitios que cambian el banco y olvidarse de uno
      sería envenenar el dato justo cuando más se mira. Se pone en `guardarBanco()`, el único
      embudo por el que pasan los trece: se compara la firma de cada fragmento con la de la
      vez anterior —guardada en `armonizar.banco.sellos`— y se sella el que haya cambiado.
    - **Con dos excepciones, que son las que hacen que el dato valga algo.** La primera: un
      guardado que **adopta** un banco de fuera —el publicado, o un `banco.json` cargado a
      mano— no sella nada (`guardarBancoAdoptado`). Esos fragmentos traen su propia fecha, y
      ponerles la de hoy los haría pasar por recientes justo cuando lo que se pregunta es si
      lo son. La segunda: **la primera vez**, sin foto anterior, tampoco se sella: si no, los
      143 fragmentos del banco aparecerían todos tocados hoy.
    - **Comparar fechas con el grano que tienen.** Dos sellos con hora se comparan con la
      hora; en cuanto uno de los dos es solo un día —`cerrado`, o un banco anterior a esto—,
      se comparan los días, y **el mismo día se declara empate** en vez de inventarse un
      orden. Los 142 fragmentos que ya están cerrados dan respuesta desde el primer momento,
      con grano de día; el sello la afina a partir de ahora.
    - **Lo que dice el semáforo** deja de ser «no coinciden» y pasa a ser quién va delante:
      *Lo de AQUÍ va por delante* (ámbar, botón de descargar), *Lo PUBLICADO va por delante*
      (rojo, botón de traer), y, cuando las fechas no empatan en el mismo sentido,
      **CADA UNO VA POR DELANTE EN ALGO** (rojo, **y ningún botón**: cualquiera de los dos
      pisaría trabajo bueno). Si las fechas no resuelven nada, lo dice con esas palabras.
    - **Y las fechas deciden también la dirección**: antes, dos bancos con el mismo número de
      fragmentos y contenido distinto caían siempre en «incierto». Ahora, si todos los que no
      coinciden son más recientes del mismo lado, el semáforo se moja y ofrece el botón.
    - **El detalle, fragmento a fragmento y con las dos fechas**: «MÁS RECIENTES AQUÍ —
      descárgalos y súbelos: A3-1-02 (aquí 1/10 a las 21:00, publicado 28/9)». De los que
      están en un solo sitio se dice si se tocaron antes o después de generarse el banco
      publicado: posterior es un fragmento por subir; anterior, o se borró allí, o esta copia
      viene de otra rama.
    - **`tocado` no entra en la firma** (`firmaFragmento` mira notas, cifras, tonalidad y
      repertorio), de modo que sellar no hace que un fragmento parezca cambiado. Comprobado:
      adoptar el publicado deja 0 sellados y el semáforo verde; recargar sin tocar nada, lo
      mismo; cambiar el repertorio de una lección sella sus 13 fragmentos y el semáforo pasa a
      «Lo de AQUÍ va por delante» nombrándolos.

226. **Las dos ventanas de ayuda hablan en el tono del alumno** (1/10/2026, Diego: «cuando el
    alumno pulsa el botón cifrados, sería muy útil que se le mostraran los acordes de ejemplo
    de los cifrados en la tonalidad de inicio del fragmento que está analizando o armonizando
    el estudiante —si la tonalidad le viene dada por el ejercicio— o en la tonalidad que haya
    señalado el estudiante —si la tonalidad se le pide al estudiante que la indique—. Y lo
    mismo para la información sobre las estructuras armónicas… aunque en este caso, que haya
    una opción en el configurador para decidir sobre ello»).
    - **Qué tonalidad viaja.** El ejercicio se la pasa a la ventana en la dirección,
      `?ton=Bb-M` o `?ton=E-m`, y son tres casos: con la tonalidad **dada** (o sin fila de
      tonalidades), la del fragmento; con la tonalidad **por pedir**, la que el alumno haya
      marcado en la primera nota, **aunque se haya equivocado** —la ayuda está para que
      compruebe su hipótesis, no para desmentírsela por la espalda—; y por pedir **sin marcar
      todavía**, ninguna: la ventana sale en Do mayor, como siempre, porque decir en qué tono
      empieza el fragmento es la primera parte del ejercicio y abrir la ayuda no puede ser la
      manera de saltársela.
    - **El cuadro de cifrados se transporta siempre**, sin opción. Lo que enseña no es el
      dibujo de la cifra —eso se aprende una vez— sino **qué acorde manda escribir**, y en un
      tono que no es el suyo no le sirve de nada.
    - **Cómo.** El cuadro deja de estar escrito en notas y pasa a estarlo en **grados**: la
      tríada de tónica desde los grados 1, 3 y 5; la dominante con séptima desde 5, 7, 2 y 4;
      la séptima del II desde 2, 4, 6 y 1. La escala es la de las **voces** —la menor
      armónica en el modo menor—, que es la que sube la sensible: el bajo del 6/5̸ es
      precisamente ella. Así una sola tabla vale para los dos modos y para cualquier tónica,
      sin una segunda tabla para el menor. La **octava** de cada bajo se elige por la nota que
      llevaba el cuadro en Do mayor: el bajo transportado va a la octava que lo deja más
      cerca, de modo que el cuadro conserva su hechura en todos los tonos.
    - **Y la frase de cada familia dice la verdad**: «el acorde de tónica, si♭ – re – fa,
      desde sus tres bajos» se construye preguntándole al motor las notas del acorde en
      estado fundamental, no está escrita a mano.
    - **El cuadro de estructuras se transporta solo si la ficha lo pide**: opción nueva en la
      zona A del configurador, *Cuadro de estructuras armónicas*, con dos valores —en Do mayor
      y la menor, como en el libro (lo de siempre), o en la tonalidad del fragmento—. Viaja en
      el enlace de la ficha (`estructurasTon`) y también en el de un fragmento suelto.
    - **LA REGLA DEL TRANSPORTE ES LA ARMADURA, NO LA TÓNICA.** Los prototipos vienen en Do
      mayor y en la menor, que son el mismo papel —cero alteraciones— visto en los dos modos.
      Al llevarlos al tono del fragmento se conserva eso: cada prototipo **mantiene su modo**
      y se va a la tonalidad de ese modo que tiene la **armadura del fragmento**. Con un
      fragmento en re menor, las menores salen en re menor y las mayores en Fa mayor, y el
      cuadro entero se lee con un bemol. Llevar las mayores a Re mayor habría puesto dos
      armaduras en el mismo cuadro y habría cambiado de tono las estructuras que el alumno ya
      se sabe de memoria.
    - **Los rótulos se transportan con la música.** «la menor → Do mayor → la menor» pasa a
      «sol menor → Si♭ mayor → sol menor»; «el VI de Do, que en Sol es el II», a «el VI de
      Si♭, que en Fa es el II»; y las notas que alguna leyenda nombra —«(fa♯)», «re–fa–la–do
      sobre el ④»— también. Las tonalidades se cambian por sustitución **literal y solo las
      que ese prototipo usa**, de modo que una frase como «la mayor parte» no corre peligro;
      la tónica a secas solo en las **mayores**, que llevan inicial mayúscula. Las notas, con
      dos reglas estrechas que en prosa no se dan por casualidad: una cadena unida por guiones
      y una nota con alteración entre paréntesis. **Una nota suelta sin alteración y sin
      guiones no se traduce**: no hay manera de distinguirla de los artículos «la» y «mi». Si
      algún rótulo nuevo la llevara, habría que escribirlo de otra manera.
    - **Medido**: los 60 prototipos dibujados en los diez tonos del curso (Do, Sol, Fa, Re,
      Si♭ / la, mi, re, si, sol), 600 fragmentos, **ninguno sin dibujar y ningún error**; y el
      cuadro de cifrados comprobado en los dos modos y en siete tónicas, con la sensible, los
      acordes y la armadura correctos en todos.

225. **En la pantalla del alumno no hay salidas accidentales** (1/10/2026, Diego: «cuando se
    trate de ficha del estudiante para práctica, es necesario ocultar los enlaces de la banda
    oscura superior, porque si la pulsan no les lleva a donde ellos piensan. El botón Reinicio
    también sería buena cosa eliminarlo, porque lo pulsan sin querer y les borra todo el
    trabajo realizado»).
    - **Los tres enlaces de la banda oscura se ocultan cuando la dirección trae trabajo**, es
      decir, siempre que el enlace lleve `#f=` (una ficha), `#e=` o `#ej=` (un ejercicio
      concreto). En la práctica libre se quedan: allí son la única manera de moverse por la
      aplicación y no hay nada que perder. Es la condición `estado.libre`, que ya existía.
    - **Por qué engañan.** «Ejercicio» apunta a `index.html` a secas, sin la almohadilla: el
      alumno cree que vuelve a SU ejercicio y aterriza en la práctica libre, con la ficha
      perdida. «Estructuras» y «Cifrados» abandonan la página y se llevan por delante lo
      escrito —y para eso están los dos botones de la pantalla, que abren una ventana aparte
      sin salir de la práctica—.
    - **Se oculta el enlace, no la banda.** Queda el logotipo: la banda oscura sigue
      identificando el sitio, que es lo único que hacía allí para el alumno.
    - **Fuera el botón «Reiniciar».** Recargaba el ejercicio en blanco, estaba al lado de
      «Comprobar» y no se podía deshacer. Para rectificar está Retroceso, que borra una
      casilla. Desaparecen el botón, su `reiniciar()` y su escucha; nada más lo usaba.
    - **De paso**, lo que quedaba de la decisión 223 en la pantalla del alumno: «Estructuras
      armónicas que incluye este tema», «Cifrados de este tema», «el II7 no entra en este
      tema» y, en la ventana de estructuras, «Los ejercicios del tema se resuelven con ellas».

224. **En la hoja no hay dos ejercicios iguales** (1/10/2026, Diego: «en la lección B del
    tema 14 tiene tres fragmentos exactamente iguales. ¡Esto es un desastre! Dijimos que, si
    eran iguales, que al menos se presentaran transportados a otra tonalidad»).
    - **Por qué pasaba.** `A4-11-03`, `-04` y `-05` son **tres armonizaciones distintas del
      mismo bajo**. En la aplicación son tres ejercicios diferentes; en el papel, donde el
      alumno ve solo el bajo y la armonización es justo lo que tiene que escribir, eran tres
      pentagramas idénticos seguidos.
    - **Qué se hace.** No quitarlos —el mismo bajo armonizado de tres maneras es un buen
      ejercicio—, sino **separarlos por la tonalidad**: el primero se queda como está y los
      repetidos salen transportados, cada uno a una armadura distinta. En el tema 14, el 4
      en la menor, el 5 en mi menor y el 6 en re menor.
    - **Cómo.** `separa_repetidos` compara **lo que de verdad se imprime** —la voz o las dos
      voces que se ven, con su tonalidad—, no el fragmento entero. Transporta con la
      ortografía correcta (letra y alteración), dentro de las tonalidades del curso (Do, Sol,
      Fa, Re y Si♭; la, mi, re, si y sol), y descarta un tono si alguna nota no se puede
      escribir con una sola alteración.
    - **La música real no se transporta nunca.** El fragmento de Williams está en sol menor
      porque Williams lo escribió en sol menor, y debajo lleva su crédito.
    - **Medido**: de los nueve temas con hoja, **cero ejercicios repetidos**. Solo el tema 14
      necesita el recurso, y usa dos transportes.

223. **El número del archivo es el del TEMA, y las pantallas hablan de temas** (1/10/2026,
    Diego: «el número del archivo ha de referirse al tema para el que propone fragmentos…
    si no, es un dolor tener que estar traduciendo»).
    - **Los archivos** de `ejemplos/Fragmentos por lecciones` pasan a llamarse por el tema
      del libro: `A3-1. I, V y V7 - Tema 5 - …` → **`A3-5. I, V y V7 - …`**. Se renombraron
      los diecinueve, y desaparece el «- Tema N -» de en medio, que ya sobra.
    - **El código interno de la lección NO cambia.** Sigue siendo `A3-1`, `A4-11`…, porque
      está escrito en los 143 fragmentos del banco, en los códigos cortos de los QR ya
      impresos y en las hojas repartidas. La traducción vive en un solo sitio:
      `TEMA_DE_LECCION` en `banco.js`.
    - **El desfase no es constante** —de la lección 1 a la 8 son cuatro temas, pero la 9 de
      Diego no tiene hoja todavía y las de 2.º caen en los temas 13 y 14—, así que es una
      tabla y no una suma.
    - **La ambigüedad se resuelve por el título.** `A3-5` significa el tema 5 si el archivo
      se llama «I, V y V7», y la lección A3-5 de siempre si se llama «El 64 cadencial». Por
      eso `leccionDeNombre` mira primero el título y solo después el número: un archivo con
      el nombre viejo, si aparece alguno, sigue entrando donde debe. Comprobado con los
      cinco casos que se solapan.
    - **En pantalla ya no aparece el código.** La etiqueta de una lección es ahora
      «Tema 14 · Modulación al relativo mayor», en el desplegable de la ficha, en la tabla
      del banco, en la chapa del sello, en la línea de revisión y en la banda del alumno. El
      ejercicio servido lleva además su `tema`, que es de donde sale el botón de estructuras
      —antes lo deducía leyendo el código del principio de la etiqueta, y eso habría dejado
      de funcionar—.

222. **El orden de la hoja de ejercicios: de lo corto a lo largo** (30/9/2026, Diego:
    «preferiría primero fragmentos cortos y, si es posible, combinar en el mismo renglón
    varios fragmentos cortos o semicortos, de manera que se aproveche el papel. Luego los
    fragmentos más largos y difíciles»). **Sustituye el criterio anterior**, que ordenaba por
    la técnica del tema y dejaba el resto a la maqueta.
    - **El criterio era doble y se contradecía.** `hoja_tema.py` ordenaba cada bloque por la
      clave `(técnica más avanzada del tema que usa, cuántas usa, número de acordes)`, y
      después `pdfhoja.js`, al componer, **barajaba** los ejercicios de igual primera cifra
      —ancho, estrecho, ancho, estrecho— para llenar los renglones, y los renumeraba. En el
      tema 14 las tres técnicas dan la misma cifra a los tres ejercicios del bloque A, de
      modo que el orden didáctico desaparecía entero y salía primero el más largo de todos:
      el de Williams, de diez compases.
    - **Ahora manda la longitud**: compases, y a igualdad el número de acordes. El orden por
      técnica se queda de desempate. La maqueta ya no baraja: respeta el orden y va llenando
      renglones, que es lo que los cortos hacen solos por venir seguidos.
    - **Y sale más barato en papel**: el tema 14 pasa de **3 páginas a 2**, y las otras ocho
      hojas se quedan igual. El libro `0b.`, de 318 páginas a **317**.

221. **Tres saltos fijos y las dos subsecciones de trabajo, delante** (30/9/2026, Diego:
    «pon tres botones al comienzo de la página del configurador que se mantengan visibles y
    que permitan saltar a cada una de las tres secciones»; «la lista de fragmentos va
    aumentando y cada vez me lleva más tiempo llegar a esas subsecciones si he de hacer
    scroll hasta pasar todos los fragmentos almacenados»).
    - **La barra de saltos** va debajo de la instrucción y se queda pegada arriba al bajar:
      A · Preparar una ficha, B · El banco de fragmentos, C · Recogida de resultados. Son
      anclas de toda la vida —funcionan sin JavaScript—; lo único que pone el programa es
      marcar la sección que se está mirando, que es la última cuyo título ya ha pasado por
      debajo de la barra (y la última de todas al llegar al final del documento).
    - **Dentro del banco**, «Añadir fragmentos de un archivo» y «El fragmento en curso»
      pasan **delante** de la tabla, es decir, delante de «Ir a un fragmento por su id».
      Son lo que se usa a diario; la tabla es para consultar y crece cada semana.

220. **El VI7, objetivo de la cadencia rota** (30/9/2026, Diego: «incorpora también el
    acorde nuevo que emplea este fragmento —aunque este ya no está en la Regla de la octava
    de Furno—: VI, en este caso VI7, como objetivo de la cadencia rota: ese acorde tan
    especial en ese punto de la partitura, un acorde de séptima mayor, luminoso y con su
    clara séptima mayor, en medio de la oscuridad del modo menor»).
    - **En el motor.** Cuando la nota anterior es la dominante y esta es el 6.º grado, a los
      acordes admisibles se les añade el `7` si la lista de acordes de la lección lo admite
      como VI: la cadencia rota, pero con el VI llegando con su séptima. La regla que ya
      hubiera se conserva y solo se le añade la frase; no sustituye a nada.
    - **En el catálogo del configurador**, `VI|7` entra como acorde marcable de función T,
      apagado por defecto: solo aparece en las lecciones donde Diego lo encienda.
    - **En la lección del tema 14** (A4-11) va encendido, porque es el acorde que usa el
      fragmento de Williams. Los nueve fragmentos de esa lección llevan ya `VI|7` en su
      lista de acordes.
    - **En el cuadro de estructuras del tema 14**, una estructura nueva: `I – V7 – VI7`,
      «cadencia rota: el VI llega con su séptima mayor». Es, nota por nota, la cadencia rota
      del tema 12 en la menor —mismo bajo, misma soprano—; lo único que cambia es la cifra
      del VI, que pasa de 5/3 a 7, de modo que las dos se comparan de un vistazo. La realiza
      el motor, como todas: el mi de la dominante se queda quieto en el tenor y se convierte
      en la séptima mayor del fa. Sin un solo reparo de la pauta de corrección.
    - **Solo donde esté encendido de verdad.** La regla exige que `VI|7` figure
      EXPRESAMENTE en la lista de acordes de la lección. No basta con que `acordePermitido`
      lo deje pasar: una lección sin lista lo permite todo, y con esa comprobación sola el
      corpus de `ejercicios.js` —que no lleva listas— pasaba de **11 discrepancias de 273
      notas a 15**. Con la lista exigida vuelve a sus **11**, y en el banco el VI7 solo puede
      aparecer en la lección del tema 14.

219. **El modelo de cada nota lo pone la armonización escrita, no el motor** (30/9/2026,
    Diego: «¿quién ha asignado esas armonías a cada nota del bajo? No se corresponden con
    los acordes que aparecen en la armonización que he subido»). Tenía razón: el fragmento
    traía sus cuatro voces escritas por él y, sin embargo, los acordes admisibles los ponía
    el motor por su cuenta. Es el mismo principio de la 163 —su criterio manda— llevado al
    sitio donde faltaba.
    - **`Banco.cifraDeLoEscrito(bajo, arriba, ton)`** lee las notas que suenan encima de cada
      nota del bajo y dice qué cifra es. Primero exige todos los miembros del acorde salvo la
      quinta; si así no sale nada, admite que falten quinta y tercera, pero **solo si queda un
      único candidato**: más vale no decir nada que adivinar. A igualdad, las dominantes
      delante.
    - **`Banco.modeloDeLoEscrito(e)`** recorre el fragmento y, en cada nota, pone delante el
      acorde escrito —que pasa a ser el modelo—; si no estaba entre los admisibles, lo
      añade, y devuelve los números de esas notas.
    - **Se aplica al entrar en el banco** y **al pulsar «Revisar el fragmento»**, y el aviso
      dice con su número las notas donde hubo que añadir el acorde escrito, porque si no el
      ejercicio daría por mala la respuesta de la partitura.
    - **Medido en el banco entero**: de los 143 fragmentos, **el único que cambia es el de
      John Williams**. En todos los demás, el acorde escrito ya era el modelo. En el de
      Williams pasa de **9 de 20** modelos coincidentes con la partitura a **20 de 20**: nueve
      notas cambian de orden —el acorde escrito pasa a delante— y dos lo tenían ausente, la
      15 (el VI7, mi♭–sol–si♭–re) y la 18 (el IV7, do–mi♭–sol–si♭).

218. **Se importa lo que SUENA, no lo que ataca** (30/9/2026, Diego: «en la partitura de
    Williams hay medio compás con soprano blanca, contralto y tenor dos negras, bajo dos
    negras, y en esos dos tiempos hay dos acordes, cada uno en una negra, que tienen en
    común la nota blanca de la soprano. ¿Es posible que aprendas a importar esa polifonía
    bien?»). Sí, y arreglarlo ha destapado dos fallos encadenados. **Rehace la 206.**
    - **Uno: solo se leía la primera voz de cada pentagrama.** Un medio compás así se
      escribe en MuseScore con **dos voces** en la misma pauta —la blanca de la soprano en
      una, las negras de contralto y tenor en otra—, y `musescore.js` hacía
      `querySelector(':scope > voice')`, que devuelve la primera y nada más. Las negras
      desaparecían antes de llegar al importador. En el archivo del tema 14 esto pasa en un
      solo compás de cincuenta, y por eso no había saltado hasta ahora.
      Ahora se recorren todas las voces del compás y cada una se emite detrás de la anterior
      con el `<backup>` que devuelve el cursor al principio, como manda MusicXML; una voz
      que entra a mitad de compás —su `<location><fractions>1/2</fractions></location>`— sale
      con un `<forward>` delante. El importador aprende a leer `<backup>` y `<forward>`.
    - **Dos: los acordes se guardaban por ATAQUE.** Aunque llegaran las dos voces, sobre la
      segunda negra solo atacan contralto y tenor: la soprano viene sonando desde antes. El
      segundo acorde se habría quedado sin ella. Ahora cada nota del pentagrama de arriba se
      guarda con **el trozo de tiempo que dura**, y sobre cada nota del bajo entran todas las
      que lo cubren. Una blanca se reparte entre las dos negras que pasan por debajo, que es
      lo que de verdad se oye: en el papel la soprano sigue siendo una blanca y en la
      realización a cuatro voces se dibuja dos veces, que es lo que Diego aceptó de antemano
      («aunque dividas la blanca de la soprano en dos negras, si no queda más remedio»).
    - **La melodía y el bajo siguen saliendo de la voz principal** —la de número más bajo de
      cada pentagrama—: las voces añadidas son relleno armónico, no la línea del ejercicio.
      Sin esta salvedad, la melodía de ese compás habría pasado de dos notas a cuatro.
    - **Comprobado midiendo el antes y el después** sobre los dos archivos de verdad, con el
      código anterior y con el nuevo: de los 23 fragmentos de los dos archivos, **lo único
      que cambia son los acordes 16 y 17 del tema de John Williams**, que pasan de una nota a
      tres —`mi♭4 sol4 la4` y `re4 fa♯4 la4`, con el la4 de la soprano en los dos—. Bajos,
      melodías y modulaciones, idénticos en todo lo demás. El fragmento entra en el banco con
      sus veinte acordes a tres voces, sin un solo aviso y sin ninguna nota sin cifrar.

217. **El código QR de la ficha, para proyectarlo en clase** (30/9/2026, Diego: «¿es
    posible obtener un enlace QR que pueda proyectar para que mis alumnos practiquen con un
    ejercicio que acabo de configurar y crear a través del configurador?»). Sí: un código QR
    es un dibujo que se calcula, no un servicio que se consulta.
    - **Dónde.** Un botón «Código QR» al lado de «Abrir como alumno», en los dos sitios donde
      hay una dirección que repartir: la ficha (paso A) y el enlace de un fragmento suelto.
      Se enciende cuando la dirección está generada y se apaga al cambiar cualquier opción,
      igual que «Copiar».
    - **Qué enseña.** Una ventana encima de todo con el código lo más grande que quepa en la
      pantalla, el título de la ficha arriba —para que en la proyección se vea de qué es—, la
      dirección debajo en letra pequeña, y dos botones: descargarlo como PNG e ir copiando
      el enlace. Se cierra con «Cerrar» o con Esc.
    - **El generador es nuestro** (`js/qr.js`, unas 250 líneas). Ni librería por CDN ni
      servicio de imágenes: la aplicación son archivos sueltos servidos tal cual, sin
      compilación ni dependencias, y funciona sin conexión una vez cargada. Un generador
      ajeno metería a un tercero en medio, dejaría de funcionar el día que ese tercero
      cambie, y mandaría fuera las direcciones de las fichas de sus alumnos. Modo byte
      (UTF-8), versiones 1 a 40 y los cuatro niveles de corrección, según la norma
      ISO/IEC 18004.
    - **Nivel de corrección según la longitud**: medio (M) mientras la dirección sea corta
      —una ficha ronda los 200–350 caracteres y sale en versión 10–14, holgadísima— y mínimo
      (L) por encima de 800, que es el caso del ejercicio suelto, cuya dirección lleva dentro
      el fragmento entero y puede pasar de 1900 caracteres. Cuando el código sale muy tupido
      (versión 25 o más) la propia ventana lo dice y recomienda usar el enlace de una ficha.
    - **Y avisa de la trampa que más tiempo cuesta**: si la dirección no empieza por «http»
      —porque se ha generado abriendo el configurador desde el disco—, el código llevaría a
      un `file://` que en el móvil de un alumno no existe. Se dice con todas las letras.
    - **Por qué aquí no se pasa por `f.html`** (decisión 128), que es lo que hacen los QR
      impresos: un código proyectado dura lo que dura la clase, así que no hay que
      protegerlo de los cambios futuros. El papel sí, y por eso sigue con sus códigos cortos.
    - **Comprobado con un lector independiente** (`zxing-cpp`, que no comparte una línea con
      este código): 488 códigos generados —longitudes de 47 a 2151 bytes, los cuatro niveles,
      versiones 3 a 34, con acentos y símbolos— y los 488 se leen y devuelven exactamente el
      texto de partida; y 60 de ellos, además, desenfocados a propósito para imitar una
      proyección. Se comprueba también lo que sale en pantalla: se fotografía la ventana del
      configurador y se decodifica la foto, y el PNG que descarga el botón, y los dos dan la
      dirección correcta.
    - Dos fallos que costaron el rato y quedan escritos para quien lea el código: la fila y
      la columna de sincronismo hay que pintarlas ANTES que los ojos, o se los comen; y las
      quince casillas del formato van en `m[fila][columna]`, que es fácil escribir al revés
      y deja un código que no lee nadie.

216. **Si hay un acorde a cuatro voces, la armonización es del compositor y no se toca**
    (30/9/2026, Diego: «no lo reconoce como armonización a cuatro voces dada por mí, sino que
    señala dos voces… y lo que aparece en el editor no es la versión que yo tengo en el
    archivo. Por favor, mejóralo o es inservible»). **Rehace la 206 y la 213.**
    - **El error de fondo era el método.** Para decidir si el pentagrama de arriba trae una
      armonización se ponía un mínimo de notas en CADA acorde: tres en la 206, dos en la 213.
      Cada vez que se bajaba el listón aparecía una partitura que caía justo por debajo —la
      sonata de Beethoven adelgaza a tres voces; el tema de John Williams se queda en dos en
      un par de sitios—, y el fragmento volvía a colarse por el camino del motor. Afinar el
      número era perseguir el problema, no resolverlo.
    - **Ahora la condición es una sola: que en algún sitio haya un acorde a cuatro voces.**
      Con eso ya se sabe que arriba hay una armonización y no una melodía, y entonces manda
      **entera**. Donde el compositor escribió menos voces se dibujan menos; donde no escribió
      nada sobre una nota del bajo va un hueco (`null`) y la partitura no dibuja nada ahí.
      Rellenarlo sería cambiarle la música, que es justo lo que no puede pasar.
    - Se aplica en los dos sitios que hacían la misma cuenta: `traeArmonizacion`
      (`js/configurador.js`) y el bloque que guarda `voces` en `Banco.entrada` (`js/banco.js`).
      Desaparece también el aviso «alguna nota del bajo se queda sin ninguno», que sacaba al
      fragmento de las fichas por algo que ya no es un defecto.
    - **Y se dice a la cara.** Con la armonización escrita, el editor enseña un cartel en
      verde oliva —el color de las licencias— pegado al botón: «Este fragmento trae la
      armonización escrita en la partitura: se muestra tal como está y el motor no toca ni
      una nota». El botón dice «Revisar el fragmento» y los mandos «Revisando el bajo / la
      melodía» salen apagados, **venga el fragmento del banco o de un archivo recién
      importado**; antes esa fila solo existía para los del banco.
    - **Un fallo que iba con esto**: al cargar un fragmento del banco, el nombre del botón y
      el cartel se quedaban con lo del fragmento anterior, porque `pintarOrigenBanco` pintaba
      los mandos de voz por su cuenta y nadie volvía a llamar a `ajustarCampoAudicion`. Ahora
      hay un solo camino: `ajustarCampoAudicion` decide el botón, el cartel y los mandos, y
      es ella quien llama a `pintarVozRevision`.
    - **Al guardar**, si el bajo ha cambiado de número de notas y las voces escritas ya no le
      corresponden, se sueltan y se avisa con todas las letras, en vez de dejar guardado un
      dato que ya no describe esa música.
    - Comprobado con los dos archivos de verdad, haciendo la secuencia entera de Diego:
      arrastrar el archivo, ver el fragmento listado como «armonización escrita», añadirlo al
      banco (entra con sus 20 acordes y sin avisos), abrirlo desde el banco y pulsar «Revisar
      el fragmento»: se dibujan sus veinte acordes —dieciocho a cuatro voces y dos a dos—,
      los mismos antes y después. Los 143 sellos siguen intactos.

215. **El banco tiene su propio botón de valores por defecto** (30/9/2026, Diego: «poner
    también un botón para reiniciar los filtros a su posición por defecto en la zona del
    banco de fragmentos: es el *companion* del de selector de fragmentos para la ficha del
    alumno»). Va al final de la fila de «Repaso» y «Procedencia» y devuelve a su sitio esos
    dos selectores y la búsqueda por id.
    - **Son dos filtros distintos y cada uno tiene su botón.** El de arriba (211) dice qué
      fragmentos entran en la **ficha del alumno**; este dice qué se ve en la **tabla**
      mientras se revisa. Ninguno toca al otro, que es justo lo que se quiere al terminar un
      repaso: dejar la tabla entera sin tocar la ficha que se estaba preparando.
    - Los valores salen del propio documento (`defaultSelected`), como en la 211.

214. **La procedencia y las voces escritas viajan también en la dirección del ejercicio**
    (30/9/2026, Diego: «en la pantalla de práctica del alumno no aparece su información
    adicional, ni el enlace web… ¡y no se respetan las cuatro voces que yo introduje y que el
    visor del fragmento en el configurador muestra!»).
    - **El fallo.** Al alumno se puede llegar por dos puertas: la **ficha** (`#f=…`), que
      arma cada ejercicio con `Banco.ejercicio` a partir del banco, y la **dirección de un
      ejercicio suelto** (`#e=…`), que es lo que generan «Generar dirección» y «Abrir como
      alumno» en el configurador. La primera llevaba el autor, la obra, el enlace (198, 199)
      y las cuatro voces (200); la segunda, no: `construirEjercicio` no los copiaba. Por esa
      puerta el alumno veía la reconstrucción del motor y ningún crédito, aunque el visor
      del configurador —que lee el fragmento directamente— enseñara lo correcto.
    - Ahora `construirEjercicio` añade `autor`, `obra`, `enlace` y `voces`, sacándolos del
      fragmento que haya delante: la entrada del banco que se esté revisando o, si no hay
      ninguna enganchada (212), el fragmento del archivo recién importado. Tres funciones
      nuevas y compartidas —`fuenteActual`, `procedenciaDe`, `armonizacionEscritaDe`—, de
      modo que el visor y la dirección leen lo mismo y no pueden volver a discrepar.
    - **En la armonización de soprano las voces no viajan**: son un acorde por nota del
      bajo, y allí el bajo lo deduce el motor. La procedencia sí, porque la obra es la misma.
    - Comprobado en el navegador: importado el archivo de A4-11, elegido el fragmento de
      John Williams y generada la dirección, el ejercicio lleva autor, obra, enlace y sus 20
      acordes, y al abrirlo como alumno sale el crédito con «Ver la partitura» y la
      partitura dibuja sus voces.

213. **Una armonización sigue siéndolo aunque en algún sitio queden dos voces** (30/9/2026,
    Diego: «al ir a incorporarlo, el configurador no se comporta como en las últimas
    versiones: aparece un botón “Analizar la melodía / el bajo”, y no parece respetar las
    armonizaciones que yo he incluido»). **Corrige la 206.**
    - **El fallo.** Para dar por escrita la armonización del pentagrama de arriba se exigía
      que **todos** los acordes trajeran al menos **dos** notas. El tema de John Williams,
      corregido por Diego, escribe en dos de sus veinte acordes una sola voz sobre el bajo
      —a dos voces reales, que es lo que hay en la partitura—, así que dejaba de contar como
      armonización: el botón volvía a decir «Analizar el bajo» y el motor reconstruía las
      voces.
    - El listón estaba puesto en el sitio equivocado. Lo que descalifica a un fragmento no es
      que la textura **adelgace** —eso lo hace toda la música escrita—, sino que haya notas
      del bajo **sin nada encima**: esas habría que rellenarlas, y entonces la armonización
      ya no sería la del compositor. Ahora se pide que **algún** acorde venga a cuatro voces
      y que **ninguna** nota del bajo se quede sin ninguna: `every(a => a.length >= 1)`.
    - Se arregla en los dos sitios que tenían la misma cuenta: `traeArmonizacion`
      (`js/configurador.js`) y el bloque que guarda `voces` en `Banco.entrada` (`js/banco.js`).
    - Comprobado sobre el archivo de verdad: el fragmento 9 de A4-11 pasa a listarse como
      «armonización escrita», el botón dice «Revisar el fragmento» y la entrada que sale
      guarda sus 20 acordes sin avisos. Los 143 sellos del banco siguen intactos.

212. **Un fragmento del archivo no es el fragmento del banco** (30/9/2026, Diego: «la
    información adicional sobre este fragmento de música real —Beethoven— no es correcta en
    el visor y se ha quedado mantenida la del fragmento de música real anterior»).
    - **El fallo.** Al pulsar un fragmento de la lista del importador se cargaba su música en
      el editor, pero `estado.banco` seguía apuntando a la entrada que se estuviera
      revisando. La partitura era de Beethoven y la chapa del sello, el nombre de la lección
      y la casilla «De qué obra viene» seguían diciendo `A4-11-09` y Schindler.
    - **Y era peligroso, no solo confuso**: «Guardar los cambios en el banco» habría escrito
      la música de Beethoven dentro de la entrada de Schindler. Lo único que lo impedía era
      que Diego la hubiera cerrado (166). Un fragmento sin cerrar se habría perdido.
    - Ahora `cargarFragmento` **suelta la entrada del banco**, y `pintarOrigenBanco` borra
      además la chapa, la lección y la procedencia cuando no hay ninguna: antes solo ocultaba
      el recuadro de abajo y los tres rótulos se quedaban con los datos viejos.
    - Comprobado reproduciendo su secuencia: con `A4-11-09` abierto, importar el archivo y
      pulsar el fragmento 14 deja el editor con el bajo de Beethoven y sin chapa, sin lección
      y sin obra.

211. **Un botón que devuelve el filtro a sus valores por defecto** (30/9/2026, Diego: «un
    botón, arriba a la derecha de los filtros para preparar una ficha, que permita poner
    todos los selectores en su opción por defecto»). Va en el título del bloque «Qué
    fragmentos entran», que es donde se mira antes de empezar una ficha nueva. Toca **solo
    ese bloque**: lo que ve el alumno y el banco no se mueven.
    - Los valores no están escritos en el código: se leen del **propio documento**
      —`defaultSelected` de cada opción, `defaultValue` de cada casilla—, que es lo que el
      navegador guarda del HTML original. Así no hay una segunda lista que se quede
      desfasada en cuanto se toque el HTML, que es justamente el error del pie de versión
      (207).

210. **Música real o fragmento de práctica** (30/9/2026, Diego: «un selector que permita
    elegir entre solo música real, solo fragmentos de práctica, ambos —este último la opción
    por defecto—», y «en el banco de fragmentos, también un filtro»). La marca es tener
    **obra**: un fragmento con procedencia viene de una partitura (198); los demás son los
    esquemas escritos para practicar.
    - En el filtro de la ficha, **«Procedencia»**, junto a «Modulación»: viaja en el enlace
      como `musica: 'real' | 'practica'` y lo aplica `Banco.cumple`. Sin elegir nada entran
      los dos, que es lo de siempre.
    - En la tabla del banco, el mismo corte junto a «Repaso». Como aquel, es de **la tabla y
      las flechas de recorrido**, no del filtro de la ficha: sirve para revisar de corrido un
      grupo u otro. Si los dos están puestos, manda el de la tabla.
    - Comprobado sobre el banco de Diego: 127 fragmentos cumplen el filtro; con «solo música
      real», 1; con «solo fragmentos de práctica», 126.

209. **El enlace, en el morado de la casa** (30/9/2026, Diego: «el enlace web, al aparecer
    sobre el blanco de la partitura, que aparezca en color… por mantenerse dentro de los
    colores de la interfaz de usuario»). Iba en el ciruela de la tinta y no se leía como un
    enlace. Ahora en **`--marca-honda`** (#9412DC), subrayado y algo más grueso; al pasar por
    encima se enciende en el morado vivo de la banda. Se escoge el hondo y no el vivo de la
    banda porque el vivo, en letra pequeña y sobre blanco, se queda corto de contraste.

208. **El crédito, dentro del recuadro de la partitura** (30/9/2026, Diego: «quiero que la
    información adicional sobre la partitura se vea dentro del cuadro blanco donde se
    encuentra la partitura, en la esquina inferior derecha, para que se sienta parte de la
    partitura… no son controles, no son información sobre el funcionamiento de la app:
    pertenece a la partitura»). Estaba debajo del recuadro, en el mismo plano que las
    paletas y los botones, y ahí se leía como un dato de la aplicación; dentro y sobre el
    mismo blanco se lee como el crédito al pie de una lámina, que es lo que es.
    - El recuadro pasa a ser un **marco** —el que lleva el borde y el fondo— y dentro va el
      **lienzo**, que es el que se desplaza cuando el fragmento no cabe a lo ancho. Así el
      crédito no se va de la vista al desplazar la música.
    - De paso se arregla una adyacencia: el párrafo del crédito se colaba entre el recuadro
      y las paletas y rompía el selector `.partitura-caja + .paletas`.

207. **El pie dice la versión de verdad** (30/9/2026, tras una hora perdida). El número de
    versión estaba escrito A MANO en un `<span id="version">` del HTML, mientras el sello
    `?v=…` que se cambia en cada despliegue va en los `<script>` y los `<link>`: dos sitios
    distintos para el mismo dato. El pie se quedó anclado en `20261001-1605` mientras el
    código cambiaba diez veces; Diego lo leyó —con toda la razón— como «la web no se
    actualiza», y estuvimos revisando *commits*, *pushes* y los ajustes de GitHub Pages
    buscando un problema que no existía: la aplicación se estaba publicando bien todo el
    rato, y sus propias capturas del configurador —el visor, el pie con la obra de
    Beethoven— lo demostraban. **El fallo fue mío**: cambiaba el sello con un `sed` sobre
    `?v=` y ese `sed` nunca tocaba el literal del pie.
    - Ahora el pie **se lee del propio sello**: sale del `?v=` con el que el navegador ha
      pedido el archivo. Un solo dato y un solo sitio, así que no puede volver a mentir.
    - El literal del HTML se queda como respaldo por si el navegador no ejecuta el guion.

206. **Los dos pentagramas no tienen por qué ir al mismo ritmo** (30/9/2026, con el Andante
    de la sonata Op. 14 n.º 2 de Beethoven que trajo Diego). La 200 emparejaba los acordes
    de arriba con las notas del bajo **por orden**: el acorde k con la nota k. Eso solo vale
    con textura homorrítmica. En el compás 44 de Beethoven hay arriba negra, negra y blanca
    sobre cuatro notas del bajo: el emparejamiento se desfasaba y el fragmento entero se
    descartaba, con el visor diciendo «dos voces».
    - Ahora se emparejan **por tiempo**: a cada nota del bajo le toca el acorde que está
      sonando en ese instante —el último que empezó en su momento o antes—. Una blanca de
      arriba se reparte entre las dos negras del bajo que pasan por debajo, que es lo que
      suena.
    - **Se admiten los acordes incompletos**: basta con que alguno venga a cuatro voces y
      con que ninguna nota del bajo se quede sin acorde. Los de Beethoven adelgazan a tres
      voces en dos de los quince, que es lo más normal al escribir. La auditoría (202) salta
      los enlaces en que algún acorde no trae sus tres voces de arriba: ahí no hay
      conducción a cuatro voces que juzgar.
    - La etiqueta pasa de «cuatro voces escritas» a **«armonización escrita»**, que es lo que
      de verdad se está diciendo; en la tabla del banco, «· armonización».
    - Comprobado con su archivo: el fragmento 14 entra con sus **15 acordes**.

205. **Con las cuatro voces escritas se revisa, no se analiza** (30/9/2026, Diego: «al darle
    a Analizar el bajo ya no aparecieron en el editor mis voces, sino una reconstrucción del
    motor… si el fragmento tiene cuatro voces debería mostrarlas, y desactivarse los controles
    Revisar el bajo / la melodía»).
    - **El fallo.** `vocesDelFragmento()` (200) las buscaba SOLO en la entrada del banco. Al
      traer un archivo, `estado.banco` es null —`cargarMusicXML` lo pone a null—, así que en
      un fragmento recién importado no había de dónde sacarlas y la vista previa caía en la
      reconstrucción del motor. Ahora se buscan en los dos sitios: la entrada del banco si se
      revisa una guardada, y el fragmento importado si todavía no lo está.
    - **El botón dice lo que pasa**: con la armonización escrita, **«Revisar el fragmento»**;
      sin ella, «Analizar el bajo» o «Analizar la melodía», como siempre. Porque no es lo
      mismo: con las voces escritas la partitura sale tal cual y solo se repasan los cifrados.
    - **Los mandos «Revisando el bajo / la melodía» se apagan** cuando el fragmento trae las
      cuatro voces, con su explicación en el globo. Un fragmento con la armonización escrita
      no son dos ejercicios sobre la misma música —que es lo que dice la 177 de los demás—:
      es UNA armonización, la del compositor.
    - **Lo guardado nunca estuvo en peligro**: `guardarEnBanco` escribe `tonalidad`, `compas`
      y las dos voces del ejercicio, y **no toca `voces`** en ningún caso. Analizar tampoco
      escribe en el banco. Lo que Diego vio era solo el dibujo de la vista previa.

204. **La doble corchea: música real, no esquema** (30/9/2026, Diego: «además del icono del
    candado, sería interesante un icono doble corchea para señalar aquellos fragmentos que se
    corresponden con música real y no son simples esquemas armónicos»). En la tabla del banco,
    junto al candado, un **♫** en los fragmentos que tienen obra (198), con el autor y la obra
    en el globo. Sustituye a la ♪ que la 198 había puesto junto al identificador: las dos
    marcas de estado van juntas en la primera columna, que es donde se mira.

203. **La sensible libre en la cadencia perfecta** (30/9/2026, Diego, sobre el tema de *La
    lista de Schindler*: «las sensibles que no resuelven en este fragmento son resoluciones
    indirectas de la sensible o cadencias perfectas en las que se permite, en algún caso, que
    la sensible no resuelva»). En una cadencia perfecta —el bajo va del 5.º grado al 1.º y
    llega a la tónica en estado fundamental— la sensible de una **voz interior** queda libre:
    la tónica la hace sonar el bajo, con todo su peso. Amplía la excepción de la 171, que solo
    perdonaba cuando resolver dejaba la tríada sin quinta. En la **soprano** sigue sin
    perdonarse: ahí la sensible es la línea que se oye.
    - Medido sobre los 139 fragmentos del banco: **cero avisos cambian**, porque las
      realizaciones del motor ya cumplían la regla estricta. Afecta a lo que escriben los
      alumnos y a las voces escritas por el profesor, que es donde hacía falta.
    - En el fragmento de Williams desaparecen los dos avisos de sensible: V→i con la sensible
      en el tenor (acordes 5-6) y en la contralto (11-12), las dos cadencias perfectas.
    - **Lo que NO he cambiado**: la segunda aumentada mi♭–fa♯ de la contralto entre los
      acordes 18 y 19. Las notas están ahí —compás 9: do3 / si♭3 mi♭4 sol4, y compás 9 2.º
      tiempo: re3 / do4 fa♯4 la4—, y con las voces asignadas por altura sale esa segunda. Lo
      que pasa es que en una textura de piano la «contralto» es una ficción, y eso es
      justamente lo que resuelve la 202b.

202. **Las licencias del compositor** (30/9/2026, Diego: «sí que es bueno señalar las voces
    armónicas que no cumplen las reglas en este fragmento de John Williams. No tanto como
    "errores" del compositor, sino como ejemplos narrativos de saltarse las reglas: una
    historia que se salta todo lo esperado»). **Deroga** el «ni auditoría» de la 200, que era
    mío: yo quité la auditoría por no marcarle errores a Williams, y la respuesta no era
    callarse, era cambiar lo que se dice.
    - Las voces escritas (200) **se auditan igual que cualquier realización** —las reglas son
      las mismas—, pero no se pintan en rojo sino en **verde oliva**, y cada aviso empieza
      «Aquí la música se aparta de la regla». El juicio lo pone el alumno; la aplicación solo
      señala dónde mirar. Lo lleva `estado.licenciasVoces`, que solo se enciende con las
      voces escritas y se apaga en cada repintado.
    - **Solo las séptimas que no resuelven** (Diego, 30/9: «creo que lo único a señalar en
      verde son las séptimas que no resuelven»). Tiene razón, y el motivo es de fondo: estas
      reglas hablan de CUATRO VOCES INDEPENDIENTES, y una partitura de piano no las tiene. El
      mi♭ que «salta» una segunda aumentada al fa♯ es una nota interior de un bloque de
      acordes, no una línea que canta; el salto sin compensar y la quinta por movimiento
      directo entre voces de en medio, lo mismo. Lo que sobrevive al cambio de textura es el
      comportamiento ARMÓNICO: una séptima que no baja no baja toque quien toque. Se deja el
      tipo `septima` y se callan las demás familias. En el tema de Williams quedan **cinco**,
      en los acordes 2-3, 3-4, 11-12, 15-16 y 18-19.
    - Las quintas y octavas del motor (`paralelas`) siguen fuera: esas se dibujan como marca
      de error sobre la propia realización, y aquí la realización no es de quien responde.
    - En el tema de *La lista de Schindler* quedan **cinco licencias**, y las cinco son
      séptimas que **suben en vez de bajar**: exactamente «la cadencia a la que no se deja
      resolver en toda la frase» que describe Diego. La regla y la narración coinciden.

201. **Un visor en el importador, donde estaba el tipo de ejercicio** (30/9/2026, Diego: «la
    elección del tipo de ejercicio que se está importando resulta irrelevante después de los
    cambios de la última semana… mejor aprovechar el espacio para mostrar un visor del
    fragmento seleccionado, de manera que permita visualizar los fragmentos antes de
    importarlos»).
    - **Se quita** el selector de cuatro tipos de la columna derecha del importador. Desde la
      177 cada voz es un ejercicio distinto y la voz se cambia en el revisor, con «Revisando
      el bajo / la melodía» (decisión 177 y su mando propio); aquel selector era un resto del
      principio. Los botones siguen en el documento, ocultos, porque de ellos cuelga
      `modoElegido()`, del que depende media docena de sitios: lo que se ha quitado es
      tenerlos delante, no el mecanismo.
    - **Qué voz se edita, ahora se deduce del archivo**: si ningún fragmento trae bajo —los
      archivos de «Melodías» y «Fragmentos soprano»—, se pasa a la melodía; si ninguno trae
      melodía, al bajo; con las dos escritas manda el bajo, como siempre. Sin esto, quitar el
      selector habría dejado los archivos de melodías sin manera de abrirse en el editor.
    - **El visor**: se pulsa un fragmento de la lista y se dibuja ahí mismo, con su armadura,
      su compás, los rótulos de sus modulaciones y —si las trae— **las cuatro voces escritas**
      (200). Debajo, en una línea: tonalidad, compás, compases, notas, cuántas voces, dónde
      modula y de qué obra viene. A **tamaño natural**, con desplazamiento lateral si no cabe:
      encogerlo para que entrara lo dejaba ilegible, que es lo contrario de lo que pide un
      visor. La columna del visor es el doble de ancha que la de la lista.
    - Va envuelto en `try/catch`: un fragmento que no se pueda dibujar deja su aviso en el
      recuadro y no se lleva por delante la importación.
    - Comprobado con el archivo de A4-11: los nueve fragmentos salen en la lista, el visor
      dibuja el 1 (dos voces, la menor, modula en las notas 7 y 13) y el 9 (cuatro voces, sol
      menor, cuatro modulaciones, con el crédito de Williams), y el selector de tipo ya no se
      ve.

200. **Las cuatro voces, tal como las escribe el profesor** (30/9/2026, Diego: «verás que en
    este sí que he escrito las cuatro voces. Me interesa que se conserven tal como las he
    escrito»). Primer paso del **nivel B**: no solo el esquema, la armonización de verdad.
    - **Cómo se escriben.** Como Diego las tiene: pentagrama de arriba con las **tres voces
      superiores en acorde** —tenor, contralto y soprano— y pentagrama de abajo con el bajo.
      Hasta ahora el importador se quedaba con la más aguda de cada acorde y tiraba las de en
      medio; por eso el configurador decía «sol menor · dos voces».
    - **Qué se guarda.** Un campo `voces` en la entrada: una lista de acordes, uno por nota
      del bajo, con las tres notas de arriba del grave al agudo. Es la misma forma que
      devuelve `Realizacion.realizar`, así que la partitura las dibuja sin enterarse. Va
      aparte de `compases` a propósito: `compases` entra en la huella del sello y cambiarle la
      forma rompería los 26 fragmentos firmados.
    - **Cuándo se guardan.** Solo si **cada** acorde de arriba trae sus tres notas y hay
      tantos acordes como notas tiene el bajo. Si los dos pentagramas no van al mismo ritmo no
      hay manera de saber qué acorde va con qué nota, y entonces se dice en un aviso en vez de
      inventárselo. Comprobado sobre el archivo de A4-11: de sus nueve fragmentos, los ocho
      con melodía sola no ganan voces y el noveno guarda sus 20 acordes.
    - **Dónde se dibujan.** Donde lo que se ve es el MODELO: en Análisis, que da la
      realización hecha, y al destapar la solución en los demás tipos. Mientras el alumno
      cifra, lo que se dibuja sigue saliendo de SUS respuestas. En el revisor del
      configurador se ven siempre, para comprobarlas antes de cerrar el fragmento.
    - **Sin auditoría.** Con las voces escritas no se marcan paralelas ni avisos de
      conducción: no es una realización del motor ni del alumno, es la música tal como está.
      Señalarle «errores» a Williams o a Schumann con las reglas de la lección sería absurdo.
    - **Transporte** (decisión 102): las tres voces viajan con el bajo y la soprano y **con el
      mismo desplazamiento de octava**, o se cruzarían. Si alguna pidiera una alteración
      triple, el fragmento no se da en ese tono. Comprobado de sol menor a si menor.
    - **Sello**: `voces` entra en la huella **solo cuando las hay**, como el 6.º elevado de la
      179. Los 26 firmados siguen intactos, comprobado.
    - **Se dice cuántas voces trae** (Diego, 30/9: «prefería que discriminara que son 4
      voces, quizá ayudaría a identificarlo en el futuro»). En la lista del importador, «·
      cuatro voces escritas» en vez de «· dos voces»; en la tabla del banco, «· 4 voces»
      junto a «bajo y melodía», con su globo. Comprobado sobre el archivo de A4-11: los ocho
      primeros siguen diciendo «dos voces» y el noveno, «cuatro voces escritas».

199. **Un rótulo de modulación escrito a mano no se descarta nunca** (30/9/2026, al importar
    el primer fragmento de repertorio real: el tema de *La lista de Schindler*).
    - **El fallo.** `sinTonicizaciones` borra una modulación que va y vuelve en dos notas o
      menos: nació para las modulaciones DEDUCIDAS de un cambio de armadura, donde una ida y
      vuelta tan corta suele ser una tonicización de paso. Pero se aplicaba también a los
      **rótulos que Diego escribe en la partitura**, y entonces hacía justo lo que él prohibió
      el 28/9 —«si yo asigno una modulación en un punto no puedes modificarlo, mi criterio es
      experto»—. En el fragmento de Schindler sus dos rótulos, «Si♭ M» en la nota 2 y «sol m»
      en la 4, desaparecían **sin decir nada** y el fragmento entraba en el banco sin
      modulación: justo lo contrario de lo que ilustra.
    - **La regla ahora**: lo escrito a mano manda siempre; lo deducido de la armadura se sigue
      filtrando. Los rótulos viajan marcados con `mano: true` desde `porTexto`.
    - **Medido** sobre los 16 archivos de lecciones, las dos voces, 270 fragmentos: **11
      cambian**, y los once ganan modulaciones que Diego había escrito y se estaban tirando
      (A3-8, A4-10 5 y 6, A4-11 2 y 9). En el banco esas modulaciones ya están —las había
      vuelto a poner a mano, una por una, en el configurador—, así que el banco no se mueve:
      lo que se ahorra es tener que repetir ese trabajo con cada fragmento nuevo.
    - **Enlace a la partitura de verdad** (Diego: «¿podría poner un enlace a la partitura de
      la web de MuseScore?»). Un campo `enlace` junto a `autor` y `obra`. Se escribe dentro de
      la misma marca `@…` —una dirección `https://…` en cualquier punto se saca sola del
      título y se guarda aparte— o en su casilla del configurador, que exige `http(s)://`
      para no guardar direcciones a medias. Bajo la partitura, tras el crédito, sale **«Ver la
      partitura»**, que abre otra pestaña con `rel="noopener noreferrer"` y dice en el globo a
      qué dominio lleva. Tampoco entra en la huella: los 26 sellos siguen intactos.
    - **Lo que el enlace NO resuelve**: apunta a una página de fuera, que puede cambiar,
      desaparecer o pedir suscripción, y cuyo arreglo es de un tercero. Es un enlace, no una
      copia, que es justamente lo que lo hace admisible con una obra de derechos vivos.

198. **De qué obra viene cada fragmento** (29/9/2026, Diego: «quiero tomarlos de partituras
    de música… ¿cómo podría hacer para introducir estos fragmentos y que luego pudiera
    identificar de dónde provienen?»). Un fragmento del banco podía venir del tema de *La
    lista de Schindler* o de la *Kreisleriana* y el banco no guardaba de eso ni rastro:
    `fuente` es el nombre del ARCHIVO del que se importó, no la música.
    - **Cómo se escribe, en la partitura de MuseScore.** Un texto de pauta o de sistema que
      empieza por **`@`**, dentro del fragmento (lo más claro, sobre su primera nota):

          @W. A. Mozart: Sonata K. 283, III, cc. 1-8

      Lo que separa el autor de la obra son los **primeros** dos puntos; los siguientes se
      quedan dentro del título. Si la obra va entera entre comillas se le quitan —las dos
      formas que probó Diego, con comillas y sin ellas, dan lo mismo—, pero unas comillas de
      apodo dentro del título («Patética», los corales de Bach) se respetan. Sin dos puntos,
      todo es obra y no hay autor.
    - **Por qué la `@`.** El texto de procedencia se lee ANTES que los rótulos de tonalidad,
      así que un título con un tono dentro no puede marcar una modulación falsa. Medido: sin
      la `@`, «Re menor de Mozart» se lee como re menor; con ella, nada de lo que va detrás
      se lee nunca como tonalidad. Y al revés: «Sol M» sigue marcando su modulación como
      siempre, en el mismo fragmento que lleva la marca de obra.
    - **Dónde se guarda.** Dos campos nuevos en la entrada, `autor` y `obra`, junto a
      `fuente`, que sigue siendo el archivo. Si un archivo trae el bajo y otro la melodía, la
      obra se hereda al fundirse las dos voces y nunca pisa la que ya hubiera.
    - **NO entra en la huella del sello.** `contenidoArmonico` solo mira la música y las
      respuestas, así que se le puede poner la procedencia a un fragmento ya firmado sin
      reabrirlo. Comprobado sobre los 26 cerrados con su huella guardada: **0 sellos rotos**,
      antes y después.
    - **A mano, sin volver a importar.** En el revisor, bajo la partitura, una casilla **«De
      qué obra viene»** que sale rellena y se escribe o se corrige ahí mismo —también en un
      fragmento cerrado—. Se escribe igual que en la partitura pero sin la `@`, que allí solo
      sirve para distinguir el texto de los rótulos de tonalidad. En la tabla del banco, una
      **♪** junto al identificador marca los fragmentos que ya tienen obra, con ella en el
      globo: de un vistazo se ve lo que falta por documentar.
    - **Qué ve el alumno** (Diego, 29/9, eligiendo entre cuatro opciones: «desde el
      principio»): bajo la partitura, en cursiva y pequeño como el pie de una ilustración,
      *De W. A. Mozart, Sonata K. 283, III, cc. 1-8*. Saber de quién es sitúa el pasaje. Es
      distinto de la banda de arriba, que dice de qué LECCIÓN viene el ejercicio.
    - **Pendiente, para el nivel B** (la textura real, no solo el esquema): dónde vive la
      partitura completa. Diego lo deja para cuando llegue; el campo `obra` vale igual para
      las dos salidas que se barajaron —un archivo aparte por obra, o más pentagramas en el
      de la lección—, así que nada de lo que se escriba ahora se pierde.
    - **Derechos.** El esquema armónico que extrae Diego es trabajo suyo y la sucesión de
      acordes no es de nadie; citar la fuente es lo deseable. Publicar en una web abierta la
      **textura real** de una obra con derechos vivos —*La lista de Schindler* es de 1993— no
      es lo mismo que usarla en clase. La *Kreisleriana* (1838), Bach, Mozart o Schubert no
      tienen ese problema. Queda anotado aquí para cuando se decida el nivel B.

197. **El recorrido del cursor en un fragmento que modula** (29/9/2026, Diego: «resulta
    confuso al llegar al punto del acorde pivote… hemos de clarificar los movimientos
    automáticos del cursor en este momento y facilitar la entrada al estudiante»).
    - **Cómo estaba.** El recorrido era *función → fundamental → cifrado* y a la nota
      siguiente, y la fila **«Tonalidad» no entraba en él nunca**: en un fragmento de quince
      notas el cursor pasaba por las quince sin detenerse ni una vez en ella. Solo se llegaba
      pulsando la casilla, o con la flecha ↓, y únicamente de la nota 2 en adelante.
    - **Un fallo que venía de la 194: el tono de PARTIDA no se podía marcar.** La casilla 0
      se dibujaba pulsable, pero `seleccionar()` conservaba un candado `i === 0` anterior a
      aquella decisión y el clic no hacía nada; las flechas tampoco llegaban. La corrección,
      en cambio, sí lo exigía: **«Tonalidad de partida: sin marcar»**, medido. El alumno
      perdía ese punto sin manera de contestarlo.
    - **Ahora, en la NOTA 0 lo primero que se pide es el tono de partida**, cuando las
      tonalidades se piden: *tonalidad → función → fundamental → cifrado*. En las demás notas
      la fila «Tonalidad» sigue **fuera** del recorrido automático (Diego, 29/9, eligiendo
      entre cuatro opciones): el cambio de tono se marca cuando se oye, no acorde por acorde,
      que sería una pulsación de más en cada nota de un fragmento que casi nunca modula.
    - **En el acorde PIVOTE, las dos lecturas van seguidas y el cifrado cierra la nota**:
      *función y fundamental en el tono de partida → función y fundamental en el tono nuevo →
      cifrado*. Antes el cifrado se colaba entre las dos lecturas y partía en dos el mismo
      razonamiento. El cifrado es uno solo porque el acorde es el mismo. Matiza el orden de
      la 95, que ponía el cifrado en medio.
    - Funciona igual **se marque el tono antes o después** de cifrar el acorde: marcándolo
      antes, el recorrido sale seguido; marcándolo después —que es lo natural, porque el
      cambio se reconoce al oírlo— el cursor va a la primera casilla de ESA nota que quede
      por rellenar, que es ya la función del tono nuevo. Comprobados los dos caminos.
    - Detalles del arreglo: `camposDe(j)` incluye `tonalidad` en la nota 0 y pone `cifra` al
      final; `campoInicial(j)` es sencillamente la primera casilla del orden de esa nota;
      `valorDe` sabía leer todas las casillas menos la de tonalidad; y el tono de partida
      bien marcado se da por acertado al reabrir, o el cursor volvería a él en cada intento.
    - Comprobado que **no cambia nada** donde no debe: con las tonalidades dadas, sin fila de
      tonalidad, sin funciones y en un ejercicio suelto del corpus, el recorrido es el de
      siempre.

196. **En el móvil, el teclado flotante es solo para las teclas** (29/9/2026, Diego: «en la
    interfaz de móvil, reduce el tamaño de la partitura en un 10 % para que quepa mejor en
    la pantalla más pequeña… saca del espacio flotante de los selectores de cifrado la
    casilla de sonar cuando se selecciona y el botón sobre cifrados. Muévelos a la parte
    baja del encabezado, de manera que se aproveche más espacio en el espacio flotante.
    Incorpora en estos controles flotantes los botones sobre funciones tonales»).
    - **La partitura, un 10 % más pequeña** en pantalla estrecha o baja (los dos mismos
      umbrales de siempre: 719 px de ancho o 559 de alto). Se multiplica la **anchura** del
      `svg` por 0,9 y el alto va en `auto`, así que la proporción se mantiene: medido, 666 →
      599 px (0,899). Matiza la 115 —«siempre a su tamaño natural»—, que era contra el
      estirón del fragmento corto, no contra el tamaño en sí: una negra sigue midiendo lo
      mismo tenga el fragmento 3 notas o 17, solo que un 10 % menos en el móvil.
    - **«Sonar al elegir» y «Cuadro de cifrados» salen del teclado flotante** y se van al
      **segundo renglón de la barra**, bajo el encabezado, junto a «Grados del bajo» y
      «Posición melódica». Abajo quedan **solo teclas**. En pantalla grande siguen donde
      estaban (128 y 132): la casilla en el primer renglón de paletas a la vista y el
      acceso al cuadro al pie, centrado bajo las teclas que explica.
    - Con eso, **el renglón de la función tonal recupera el ancho entero**: T, S y D iban
      estrujados en poco más de media pantalla porque compartían línea con «Sonar al
      elegir». El teclado flotante pasa de 222 a 192 px de alto en el móvil en vertical
      (390 × 844) y de 178 a 148 en horizontal (844 × 390).
    - Lo hace `colocarMandos()` en `app.js`, que **mueve el nodo** —no lo vuelve a crear—,
      así que la casilla conserva su estado y su escuchador, y el botón sigue abriendo el
      cuadro. Se recoloca en cada repintado de paletas y en cada `resize`, y antes de medir
      el hueco que el teclado deja al cuerpo. Comprobado el vaivén escritorio → móvil →
      escritorio → horizontal: los dos mandos van y vuelven, la casilla desmarcada sigue
      desmarcada y no salta ningún error.

195. **El porcentaje de armadura ajena lo pone el profesor** (29/9/2026, Diego: «quiero
    poder especificar el porcentaje de fragmentos que cumplirán la condición… entre 0 y 100 %
    y cualquier porcentaje sin decimales»). La 190 sorteaba el cupo dentro de una banda fija
    del 25 al 75 %; ahora el número lo dice él.
    - Casilla de cifra con flechas de subir y bajar **«… en qué % de la ficha»**, al lado
      del desplegable de la tolerancia y hecha como las de los compases (Diego, 29/9: un
      desplegable de 101 opciones era incómodo). De 0 a 100, sin decimales. Con 0 % no le
      toca a ninguno; con 100 %, a todos.
    - El cupo es **exacto**: `redondeo(n · %)` de los `n` ejercicios de la ficha, y **cuáles**
      sale de la semilla, así que el mismo enlace da siempre los mismos. Comprobado con
      cuatro semillas y nueve porcentajes: clavado en todos, y también en fichas de 1, 2, 3,
      5, 7 y 20 ejercicios.
    - Los **enlaces repartidos antes**, que no llevan el porcentaje, conservan la banda del
      25 al 75 % de la 190: comprobado.
    - La tolerancia (±1, ±2, ±3) y el porcentaje son dos interruptores distintos y cualquiera
      de los dos en «No» / 0 % apaga la opción.

194. **Con las tonalidades por pedir, el tono de partida también lo marca el alumno**
    (29/9/2026, Diego: «si se selecciona "Pedirlas"… no se debe mostrar, debajo del
    fragmento, la tonalidad al comienzo de las fundamentales hasta que no la marque el
    estudiante. Y, al mismo tiempo, no le debe aparecer la tonalidad inicial mostrada por
    defecto, sino que ha de marcarla él»). La casilla 0 de la fila «Tonalidad» se rellenaba
    siempre con el tono del fragmento y venía fija, también cuando las tonalidades se piden:
    con eso se regalaba la mitad del ejercicio y el rótulo del renglón lo cantaba encima.
    - Con `pedir`, la casilla 0 sale **vacía y editable**, el rótulo del renglón no se
      escribe hasta que él marca, y el tono de partida del pivote de la primera nota (188)
      tampoco. Con `dadas` no cambia nada.
    - La **paleta de la primera nota** ofrece ahora, delante de las vecinas, **el tono del
      propio fragmento**: es lo que se pregunta ahí. Marcarlo no parte el acorde en dos
      lecturas —solo lo hace si el tono marcado es otro, que es el pivote de la 188—.
    - La **corrección** pide esa casilla: acierto si coincide con el tono que rige en la
      nota 1, y deja de contarse como marca sobrante. El comentario lo dice por separado
      —«Tonalidad de partida: bien marcada (Fa M)» · «sin marcar» · «has marcado Si♭ M (no
      es esa)»—, por escrito y en voz alta, y al reintentar se borra si estaba mal.
    - Comprobado en los tres casos, y con `dadas` intacto.

193. **Las alteraciones llevan memoria de compás** (29/9/2026, Diego: «es necesario
    emplear un bemol mostrado explícitamente sobre el si del penúltimo acorde, pues como
    están dentro del mismo compás, el si becuadro de dos compases antes sigue vigente para
    ese si»). Cada nota se comparaba **solo con la armadura**, sin memoria de lo escrito
    antes en el compás, y eso escribía mal en los dos sentidos: el si♭ que viene detrás de un
    si♮ se quedaba sin bemol y se leía becuadro —el caso que él señala, que cambia la nota
    que suena—, y una alterada repetida en el compás repetía la alteración sin necesidad.
    - Ahora se lleva la cuenta **compás a compás, por letra y octava**, como manda la
      notación: se escribe la alteración cuando la nota difiere de lo vigente en ese momento,
      y a partir de ahí lo vigente es ella. Dentro de un mismo acorde, dos voces con la misma
      nota no la repiten.
    - Se decide **de una vez para toda la partitura, en orden**, y el dibujo solo consulta:
      las notas se pintan en varias pasadas —el bajo por un lado, los acordes por otro— y con
      una comprobación suelta no había manera de llevar la cuenta.
    - Cierra de paso la cuestión que quedaba abierta en la 185: la alteración ya no se repite
      en la segunda nota del compás.
    - Comprobado: en Fa M, `fa – si♮ – si♮ – si♭` en un compás sale con ♮ en el primer si,
      nada en el segundo y **♭ escrito en el tercero**.

192. **La cadencia disimulada es prolongación de la tónica** (29/9/2026, Diego, sobre
    `A4-10-07`: «la técnica intermedia no es prolongación de la subdominante, sino cadencia
    imperfecta a la tónica —fa sol la♭, 6 7 1 según la regla de la octava—: hace una cadencia
    hacia la tónica pero disimula el salto en el bajo de quinta entre V y I para no
    interrumpir el fluir de la música hasta la cadencia final… Varios acordes que hacen
    S – D – T o D – T en inversión evitando el salto V – I en el bajo»).
    - El detector de prolongaciones pedía la **misma función en los dos extremos**, así que
      este tramo solo encajaba estirándolo hasta la subdominante siguiente —`S – D – T – S`—
      y salía con el nombre de la función equivocada.
    - Se reconoce ahora por lo que es: acaba en la tónica, la dominante va justo antes y el
      bajo se mueve por grados, sin el salto de quinta. La tónica de partida puede no sonar.
    - Hacen falta **al menos tres acordes**: con dos (`D – T`) la pareja se colaba dentro de
      cualquier sucesión y despedazaba las prolongaciones largas en trocitos.
    - **Medido sobre el banco: cambian 2 fragmentos de 125, y son los dos suyos.** `A4-10-07`
      pasa de «Prolongación de la subdominante» a «Prolongación de la tónica»; `A4-10-08`,
      igual, y además se parte en los dos tramos que de verdad tiene. Queda como **R‑53b**.

191. **La ficha se llena hasta el máximo de compases** (29/9/2026, Diego: «se muestran muy
    pocos fragmentos por ficha, solo 1 ó 2… los dos controles que filtran por número de
    compases total están pensados para los fragmentos que se imprimen en papel; me interesa
    que se practique una determinada cantidad de compases, me da igual si están organizados
    de dos en dos o en uno solo»). El fallo era **una línea** en `Banco.elegir`: en cuanto la
    suma llegaba al MÍNIMO se cortaba (`if (total >= min) break`). Con «de 20 a 26 compases»
    y fragmentos de diez, dos llenaban la ficha y ahí se quedaba. El mínimo no es donde se
    para: es el suelo.
    - Ahora se van tomando fragmentos mientras quepan sin pasarse del máximo. El primero
      entra siempre, aunque él solo pase del máximo: más vale una ficha larga que una vacía.
    - **Fuera el tope «Como mucho, ejercicios»** (`#ficha-n`), como él pidió: la ficha se mide
      en compases, no en número de fragmentos, y el tope solo servía para recortarla. Los
      enlaces antiguos que lo llevan siguen funcionando —`elegir` lo respeta cuando no hay
      presupuesto de compases—, pero los nuevos ya no lo escriben.
    - Medido sobre las lecciones largas, dándolas todas por cerradas y con 20–26 compases:
      `A4-10` pasa de 5 ejercicios (21–23 compases) a 6–7 (25–26); `A4-11`, de 4–5 (20–24) a
      6 (23–25); `A3-7`, de 6–7 (20–22) a 8 (24–26).
    - El cartel del configurador dice ahora en qué se mide la ficha: «tomará al azar los que
      quepan en 20 a 26 compases (unos 8 ejercicios)».

190. **La armadura ajena es un cupo de la ficha, no una moneda por fragmento**
    (29/9/2026, Diego: «la opción Armadura distinta de la tonalidad afecta a entre un 25 % y
    un 75 % de los fragmentos presentados al estudiante. Como mínimo un 25 %, como máximo un
    75 %»). Como estaba (185) era un 25 % de media, decidido fragmento a fragmento e
    independiente, de modo que una ficha corta podía salir sin ninguno o con todos.
    - Ahora es un **cupo sobre la ficha entera**: con `n` ejercicios se sortea con la semilla
      cuántos llevan armadura ajena, entre **⌈n/4⌉ y ⌊3n/4⌋**, y qué sitios son —los `n`
      sitios se ordenan por un dado sacado de la semilla y se toman los primeros—. Todo sale
      de la semilla y del número de ejercicios, así que el mismo enlace da siempre lo mismo y
      una ficha a medias se reanuda igual.
    - La ficha le dice su tamaño al banco (`filtro.nFicha`, puesto donde se conoce la lista).
      Sin él —la vista previa del configurador, un ejercicio suelto— se vuelve a la moneda de
      antes, que para un fragmento aislado es lo único que cabe.
    - **Comprobado** con ocho semillas y once tamaños de ficha (1 a 20 ejercicios): ninguno
      fuera del cupo, determinista, y ninguno con la opción apagada. Con 1 o 2 ejercicios no
      cabe estar dentro de la banda —25 % de 2 es medio ejercicio—: ahí toma el mínimo, uno.

189. **La resolución de la sensible puede ser indirecta** (29/9/2026, Diego, sobre un
    `A4-11` transportado a fa menor: «aquí señala un error —sensible que no va a la tónica—
    que no es tal. La sensible (sol) hace resolución indirecta hacia el la♭ que hace sonar la
    voz superior; suena sol3 – la♭3, sensible – tónica, aunque cada sonido lo haga sonar una
    voz diferente. Es correcto. Incorpóralo al repertorio»). Es una excepción de la XS4c: la
    norma pide que la sensible resuelva, **no que la resuelva esa voz**. Si otra voz hace
    sonar la tónica **en la altura esperada** —el semitono justo por encima, no en otra
    octava—, no hay falta.
    - Va en el **auditor**, que es donde estaba la falta. El motor sigue prefiriendo la
      resolución directa al escribir las voces: la indirecta la da por buena, no la busca.
    - **Medido sobre el banco: quita exactamente un aviso y no cambia ningún otro** —el del
      acorde 13 de `A4-11-01`, donde el si de la contralto baja al la mientras la soprano
      canta el do—. Es el mismo caso que él vio, transportado.
    - Queda como **R‑35b** en `REGLAS-DEL-MOTOR.md`. El texto del aviso, cuando sí procede,
      nombra ahora las dos excepciones.

188. **El pivote de la primera nota, también en la pantalla del alumno** (29/9/2026,
    Diego: «si el primer acorde es pivote y pertenece a dos tonalidades, ha de mostrarse al
    comienzo; las tonalidades mostradas no tienen sentido: no se puede modular de la menor a
    la menor»). Tenía razón: la pantalla decía `la m → la m`. Cuatro cosas, y una de ellas
    grave.
    - **Grave: un fragmento con el pivote en la primera nota no llegaba al alumno.** La
      validación de `Ejercicios.decodificar` daba «Modulación fuera del ejercicio (nota 1)»
      con `m.nota <= 0` y el ejercicio se descartaba entero, así que la ficha caía al corpus
      de ejemplo. Corregido a `m.nota < 0`.
    - Los topes `i > 0` que quedaban de cuando no se podía modular ahí: en `esDoble`,
      `esDobleFun`, `lecturaCon`, `marcarTonalidad` y en la casilla editable de la fila
      «Tonalidad». Quitados: el primer acorde se parte ya en sus dos lecturas.
    - La casilla de tonalidad de la nota 0 escribía siempre el tono del fragmento; si esa
      nota es el pivote, escribe **el que empieza ahí**, y el de partida va como rótulo del
      renglón que se deja. De ahí salía el `la m → la m`.
    - **Y el fondo del asunto, en `Ejercicios.parejasEn`**: en la melodía el acorde se guarda
      como pareja «grado|cifra» ya escrita en el tono que rige, y al pedir la lectura en el
      otro tono del pivote se construía el acorde con ese mismo grado **sobre la escala del
      tono pedido** —o sea un acorde distinto: el `VI` de Do M, la–do–mi, salía fa–la–do al
      leerlo en la menor— y se devolvía el grado sin traducir. Por eso el acorde común salía
      con la misma función en los dos renglones. Ahora el acorde se construye siempre en SU
      tono y solo se **relee** en el que se pide.
    - Comprobado sobre `A4-11-02` con el pivote en la nota 1: rótulo `la m → Do M`, renglones
      `la m` y `Do M`, y el primer acorde con función **T** en el renglón de la menor y **S**
      en el de Do mayor —I de la menor y VI de Do mayor, que es exactamente lo que dijo.

187. **Volver al tono del fragmento siempre es posible** (29/9/2026, Diego: «no permite
    modular a Do Mayor; esta tonalidad no es ofrecida en el desplegable»). Dos cosas, las dos
    arregladas.
    - El desplegable de tonalidad ofrecía **solo las cinco vecinas** del tono que rige. Con
      una modulación de por medio eso deja tonos sin retorno: desde Re M, el Do M del
      fragmento está a dos alteraciones y no aparecía, así que una vez ida la música no había
      manera de traerla de vuelta. Ahora, además de las vecinas, se ofrecen **el tono del
      fragmento y los que el pasaje ya ha visitado**, marcados «(vuelta)». Los filtros que
      limpian modulaciones al cambiar otra cosa respetan esa misma regla.
    - En la fila de un pivote, la primera opción decía **«(quitar)»** a secas y no decía a qué
      tono se volvía. Ahora dice «(quitar) · sigue en Do M».

186. **El acorde común, leído en los dos tonos, también en la melodía** (29/9/2026, Diego,
    sobre `A4-11-02`: «en el primer acorde ha de aparecer ya que el primer acorde es el acorde
    común entre la menor (I) y Do Mayor (VI); ya han de aparecer los tonos por los que
    transita el pasaje, a los que se refieren esos dos renglones»). Tres piezas que faltaban:
    - **La doble lectura del pivote no funcionaba en la melodía.** En la armonización de bajo
      el grado se deduce de la nota del bajo y de la cifra, y basta leerlo con otra tonalidad;
      en la melodía el acorde se guarda como pareja «grado|cifra», ya escrita en el tono que
      rige, y el dibujo devolvía ese mismo grado para las dos lecturas —de ahí que en el
      pivote saliera `IV` encima de `IV`—. Ahora se deduce el bajo del acorde en su propio
      tono y se vuelve a leer en el que se pide.
    - **La partitura descartaba el pivote en la nota 0** (`dobles[i] && i > 0`), resto de
      cuando no se podía modular ahí. Quitado ese tope, y el tono de partida de esa primera
      nota pasa a ser el del fragmento, de modo que el acorde común **abre los dos renglones**
      en vez de quedarse en uno.
    - **Los renglones ya dicen a qué tono pertenecen.** El nombre del tono a la izquierda de
      cada renglón necesita la fila «Tonalidad», que la vista previa del configurador no
      construía; ahora la construye **cuando el fragmento modula**. Y en la nota 0 hecha
      pivote, el renglón que se deja lleva el tono del fragmento, que es el suyo.
    - El rótulo de encima del sistema dice los **dos** tonos cuando el pivote es la primera
      nota: `la m → Do M`, en el configurador y en la pantalla del alumno.
    - Comprobado sobre `A4-11-02` con el pivote en la nota 1: renglones `la m` y `Do M`, el
      primer acorde `I` sobre `VI`, y el cuarto `IV` sobre `II`.

185. **La armadura puede no ser la del fragmento** (29/9/2026, Diego: «que la tonalidad del
    fragmento no coincida con la armadura. Esto se da cuando, en medio de una composición, la
    música ha modulado a un tono distinto del que aparece en la armadura de la composición»).
    Es lo que le pasa a cualquier fragmento sacado del centro de una obra: el pasaje está en
    un tono y la armadura escrita es la de la obra. El fragmento **no cambia** —sigue en su
    tonalidad y puede modular dentro—; lo que cambia es la armadura con la que se presenta y,
    con ella, las alteraciones que hay que escribir: un fragmento en Do M con armadura de Sol
    M lleva **becuadro en cada fa**.
    - **Opción de la ficha, no del fragmento** (como él pidió), porque depende del curso, y
      **en el mismo grupo que «Curso»**, dentro de «En qué tonalidades» (Diego, 29/9): las
      dos cosas ajustan lo mismo —en qué tono se ve el fragmento y con qué armadura se
      escribe—, así que se eligen juntas.
      Tope de diferencia, en más o en menos, en el desplegable «Armadura distinta de la
      tonalidad»: **±1** (2.º de Armonía) · **±2** (1.º de Análisis/Fundamentos) · **±3**
      (2.º de Análisis/Fundamentos).
    - Le toca a **uno de cada cuatro como mucho**, y la elección es **determinista**: sale de
      la semilla de la ficha, del id del fragmento y de su posición, así que el mismo enlace
      da siempre lo mismo y una ficha a medias se reanuda igual. Medido sobre el banco con
      cinco semillas: 21,8 % de los servidos, ninguno fuera del tope ni con diferencia 0.
    - Se decide **después de transportar**, sobre el tono en el que el fragmento se presenta
      de verdad, y se descarta la armadura que pasaría de siete alteraciones.
    - Implementación: `ej.armadura = {tonica, modo}`, que solo usa `partitura.js` para elegir
      qué armadura dibuja y contra qué escala compara cada nota. Todo lo demás —grados,
      fundamentales, cifrados, corrección, sonido— sigue con `ej.tonalidad`. Al alumno no se
      le avisa: deducir el tono de verdad es el ejercicio.
    - Queda una cuestión de grafía por decidir: hoy la alteración se escribe en **todas** las
      notas que difieren de la armadura, también en la segunda de un mismo compás, donde en
      rigor ya no hace falta. No es incorrecto —es una alteración de cortesía— pero se puede
      hacer memoria de compás si Diego lo prefiere.

184. **La tonalidad de partida se puede cambiar aunque haya modulación** (29/9/2026,
    Diego: «en el editor de fragmentos, si incluye modulación, se ha de poder especificar la
    tonalidad en la que comienza el fragmento, aunque ese primer acorde sirva de pivote para
    comenzar modulación a otro tono —así, el primer acorde puede ser I de la menor y, al
    mismo tiempo, VI de Do Mayor—»). Es el complemento de la 183, y lo que lo impedía era un
    atajo viejo: tocar «Tónica» o «Modo» con una modulación puesta **las borraba todas** y
    además volvía a analizar el fragmento entero, con lo que se perdía también lo asignado a
    mano. Con eso, el caso que pide era imposible: al poner la tónica correcta desaparecía el
    pivote.
    - Ahora se **conservan** las modulaciones que siguen partiendo de un tono vecino desde la
      tonalidad nueva, se descartan solo las que dejan de serlo —y se dice cuántas— y **no se
      vuelve a analizar nada**: lo marcado es suyo. Lo que sí cambia es la lectura —las mismas
      cifras dan otros grados—, y eso se avisa.
    - En la primera nota hecha pivote, el tono de **partida** no aparecía en ninguna parte de
      la tabla, porque no hay fila anterior de donde leerlo. Ahora se escribe en la propia
      celda, delante del desplegable (`la m →` · `→ Do M`), con el recordatorio de que se
      cambia arriba, en «Tónica» y «Modo».
    - Comprobado con su ejemplo: fragmento en **la m**, primer acorde pivote a **Do M**; la
      casilla de grado lee `1 = 6` y la chapa del acorde, `I = VI`.

183. **El primer acorde también puede ser pivote** (29/9/2026, Diego: «el primer acorde del
    fragmento ya ha de servir para modular; se ha de poder emplear como acorde pivote para
    modular ese mismo primer acorde»). La columna «Tonalidad» del revisor solo daba
    desplegable de la nota 2 en adelante, y `modulaciones()` descartaba cualquiera puesta en
    la nota 0. Ahora la primera nota tiene su desplegable como todas.
    - **La tonalidad de partida no se pierde**: es la del fragmento —la de la armadura—, y
      es el «antes» del pivote. `Ejercicios.tonalidadAntes(ej, 0)` devuelve ya `ej.tonalidad`
      en vez de la tonalidad que rige en la nota 0, de modo que la casilla partida enseña las
      dos lecturas (`3 = 6`, `I = IV`) igual que en cualquier otro pivote.
    - **Y con ello queda dicha la doctrina del primer acorde** (Diego, misma conversación,
      corrigiendo lo que me había dicho antes): «el primer acorde **usualmente** es la tónica
      —en estado fundamental o en inversión— aunque no siempre; puede ser un acorde pivote
      para una inflexión tonal a otro tono o incluso un acorde cromático tomado prestado de
      otra tonalidad; esto lo comenzaré a introducir más adelante». El motor no exigía tónica
      en la primera nota, así que no hubo nada que aflojar; queda escrito en
      `REGLAS-DEL-MOTOR.md` como **R‑16b**.
    - De paso: las opciones de la 176 se ofrecen **también cuando el análisis deja una nota
      sin ninguna**, para que ninguna fila se quede sin una casilla que pulsar.

182. **Al alumno, solo fragmentos cerrados** (29/9/2026, Diego: «los fragmentos que se
    muestren a los alumnos para la práctica han de ser solo de los que están cerrados, para
    tener la tranquilidad de que los alumnos no se encontrarán con fragmentos problemáticos
    o, directamente, con problemas»). El sello (166) decía que un fragmento cerrado es
    criterio del profesor y que nada del programa lo reescribe; ahora además **estar cerrado
    es la condición para servirlo**.
    - Se fuerza en `Banco.elegir`, que es por donde pasa toda ficha, y no en el filtro que
      se codifica en el enlace: así **vale para los enlaces ya repartidos**, sin volver a
      generarlos, y ninguno puede saltárselo. El configurador sigue viéndolo todo, porque
      allí se filtra con `filtrar`.
    - Una ficha empezada que se reanuda se comprueba otra vez: si alguno de sus fragmentos
      se ha reabierto entretanto, se empieza de nuevo en vez de servirlo.
    - Al generar el enlace, el configurador dice cuántos de los que cumplen el filtro están
      cerrados y, si no hay ninguno, **se niega a generarlo**. Al alumno, si la ficha se
      queda vacía, se le dice que esos ejercicios aún no están revisados.
    - Estado al implementarlo: **26 de 139 cerrados**. Una ficha de toda la armonización de
      bajo sirve 8 de 8; una de la lección A3-6, 0, porque ninguno de sus 14 está cerrado
      todavía.

181. **La lección, junto al título del revisor** (29/9/2026, Diego: «añade encima del
    fragmento que se revisa el nombre de la lección, para que sepa qué acordes se espera que
    use el estudiante»). En el renglón «Revisión de las respuestas» va ahora, en morado, el
    código y el nombre de la lección —`A3-7 · II7 y IV7`— y detrás, como hasta ahora, la
    chapa del candado con el identificador del fragmento y su estado. El globo de la
    etiqueta lleva **la lista de acordes de esa lección** escrita en cifrado, que es la
    respuesta a la pregunta de fondo: qué se espera que use el alumno.

180. **Las reglas de duplicación avisan, no esconden** (29/9/2026, Diego, sobre
    `A3-7-11`: «no puedo poner I6 en el tercer acorde de este fragmento»). La nota 3 de esa
    melodía es un mi, y `candidatosSoprano` descartaba el `I 6` —cuyo bajo es mi— porque
    doblaría **la tercera de una tríada mayor en las voces extremas**. La regla es buena
    para ESCRIBIR las cuatro voces y mala para decidir QUÉ ACORDE CABE: habla del reparto,
    no de la armonía, y usada para descartar le escondía al profesor un acorde que él quiere
    admitir. Lo mismo ocurría con la séptima y la sensible dobladas.
    - `Reglas.candidatosSoprano` acepta un modo **permisivo**: esas tres reglas dejan de
      descartar y pasan a **avisar**, con el texto en el globo del acorde («dobla la tercera
      de una tríada mayor en las voces extremas», etc.) y la chapa marcada como «con aviso».
    - El modo permisivo se usa **solo en la lista que se le ofrece a Diego** (la de la 176).
      El motor sigue **proponiendo** con las reglas duras, así que ningún modelo del banco
      cambia: comprobado, el `I 6` sigue fuera de la propuesta automática y dentro de la
      lista que él puede marcar.
    - Es el mismo principio de la 179 y de la 177: lo que es de realización no decide lo que
      es de armonía, y donde hay criterio, decide él.

179. **El 6.º grado elevado, marcado nota a nota** (29/9/2026, Diego, sobre `A3-6-09`:
    «cómo introduzco el si becuadro del IV mayor, porque quiero que el si suba al do♯ y de
    ahí al re»). En el modo menor, la octava ascendente eleva el 6.º y el 7.º grados, y eso
    convierte el **IV en mayor** y el **II en menor**. El motor sabía construirlo —la
    tonalidad con `{melodica: true}`—, pero solo lo elegía cuando la nota de la melodía
    obligaba a ello; con la melodía en sol, que está en las dos formas, se quedaba con el
    si♭. En el ejercicio de **bajo** el problema no existía: el si♮ está escrito y el 6 sobre
    él ya da el IV mayor —así lo tiene el propio `A3-6-09`, cuyo bajo es re · si♮ · do♯ · re—.
    El agujero estaba en el de **melodía**, donde el bajo lo deduce el motor.
    - **No es un acorde nuevo, y es a propósito**: `IV 6` con si♭ y `IV 6` con si♮ son la
      **misma respuesta** para el alumno —fundamental IV, cifrado 6—. No es, pues, una opción
      de la lista sino una propiedad del pasaje, y va en la columna «Tonalidad», que es donde
      se dice qué escala rige en cada nota.
    - Interruptor **6.º ♮** por nota, que sale **solo donde de verdad cambia algo**: tono
      menor y algún acorde marcado que toque el 6.º grado. Lo marca el profesor; el motor no
      lo decide.
    - Dato: `melodica: [i…]` dentro de la voz. `Teoria.tonalidadesPorNota` devuelve en esas
      notas la menor melódica, así que el bajo deducido, las opciones de acorde, la
      realización y la auditoría lo ven todos sin tocar nada más, y viaja igual en el enlace
      de ficha y en el de ejercicio fijo.
    - **La huella solo lo incluye cuando lo hay**, de modo que los fragmentos firmados antes
      de existir esta marca conservan su huella intacta: comprobado sobre el banco, 26
      cerrados y **0 huellas rotas**.
    - Comprobado en el navegador sobre `A3-6-09`: al marcarlo en la nota 2, el `IV 6` pasa de
      bajo si♭ a bajo si♮ y el bajo deducido del fragmento pasa a ser re · si♮ · la · re. Las
      demás notas no cambian.

178. **Cambiar la función toca solo esa nota** (29/9/2026, Diego: «si cambio la función de
    un acorde, después de haber introducido varios acordes o modificado las asignaciones, no
    quiero que elimines las que he introducido… me haces perder todo el trabajo hecho»). En la
    melodía de soprano, el desplegable de función llamaba a `analizar(true)`, que rehace el
    fragmento **entero** con el motor: cada cambio de función borraba todo lo asignado a mano
    en las demás notas. Era el tercer camino silencioso de los que cerró la 163 y se había
    quedado abierto —el bajo no lo tenía, porque desde la 82 allí el cambio ya era local—.
    - Las dos voces se comportan ahora igual: se marcan los acordes del repertorio de la
      lección con esa función que caben en **esa** nota (`Reglas.candidatosFuncion` en el
      bajo, `Reglas.candidatosSoprano` filtrado por función en la melodía) y **no se toca
      ninguna otra**.
    - **Lo ya marcado de esa función se conserva, y se conserva delante**, así que el modelo
      elegido por Diego sigue siendo el modelo.
    - Si ningún acorde de esa función cabe en la nota, no se toca nada y se avisa: más vale
      dejarla como estaba que vaciarla.
    - Comprobado en el navegador, en las dos voces: al cambiar una función, de las 5 y 4
      notas del fragmento solo cambia la que se tocó.

177. **Cada ejercicio enseña su voz; la otra es otro ejercicio** (29/9/2026, Diego: «si
    estoy introduciendo los acordes de la soprano, entonces no debería aparecer la melodía
    del bajo, ¿no? Y viceversa cuando introduzco los del bajo»). **Deroga la 167**, que era
    propuesta mía. El bajo y la soprano de un fragmento son **dos ejercicios distintos sobre
    la misma música** —ya estaba dicho y anotado el 26/9, a propósito de los fragmentos cuyas
    dos voces no tienen el mismo número de notas—, no dos voces de una misma armonización.
    Dibujarlas juntas las obligaba a casar, y no tienen por qué.
    - **Medido sobre el banco**: de las 461 notas de los 103 fragmentos con las dos voces
      alineadas, **110 no casaban**, y **78 de esas 110 son el mismo acorde en otra
      inversión** —la lista del bajo dice `I 6` donde la de la melodía dice `I 5/3`, porque en
      el ejercicio de melodía el bajo lo deduce el motor—; solo 32 son otro acorde. De ahí
      salían **92 de los 103** avisos de conducción de la vista previa: ninguno era un error
      del banco. En `A3-3-08`, los tres avisos que salían eran los tres de esta clase.
    - La vista previa vuelve a enseñar **la voz del ejercicio** y el motor deduce las demás.
      Lo que aporta la otra voz se queda donde sí sirve: la columna «El bajo admite / La
      melodía admite» (174), con el aviso de que **no tienen por qué coincidir**.
    - Queda anotado, por si alguna vez hace falta: forzar las dos voces a la vez solo tiene
      sentido si antes se decide qué hacer con esas 110 notas, y eso es criterio de Diego.

176. **En la melodía, los acordes que contienen la nota salen siempre, marcados o no**
    (29/9/2026, Diego: «¿cómo hago para que aparezcan como opciones para el acorde 4 el
    V7?», y «NO puedo introducir ningún acorde aquí» en una nota sin nada marcado). En la
    armonización de bajo, la columna «Acordes admisibles» pinta **todas** las cifras del
    repertorio de la lección; en la de soprano pintaba solo los acordes que ya estaban
    marcados más los que hubiera propuesto el último análisis. Al traer un fragmento del
    banco no hay análisis —se cargan sus respuestas tal cual, que es lo que se quiere—, y
    entonces solo se veía lo marcado: se podía **quitar**, pero no **añadir** nada. Si la
    nota se había quedado sin ningún acorde marcado, no había ni una casilla que pulsar, y
    en un fragmento cerrado tampoco valía volver a analizar, porque el cierre lo impide.
    - Sin análisis reciente, se añaden **sin marcar** todos los acordes de la lista de la
      lección que contienen esa nota (`Reglas.candidatosSoprano`), detrás de los marcados.
      En la última nota se piden como final, para no ofrecer lo que no cierra.
    - No cambia nada de lo guardado: solo los deja a la vista para poder marcarlos con un
      clic. La modelo sigue siendo la primera marcada.

168. **El candado, junto a la partitura** (29/9/2026, Diego: «a veces voy repasando
    fragmento por fragmento y no quiero perder tiempo teniendo que subir a ver en la tabla si
    está cerrado o no»). Una chapa pegada al título «Revisión de las respuestas» que dice el
    estado —sin cerrar, cerrado con su fecha, o cerrado con la huella rota— y que **cierra y
    reabre con un clic**, sin volver a la tabla.

## 4. Vocabulario de cifrado (catálogo en `js/teoria.js`)

| id | Se ve | Significado | Voces superiores |
|---|---|---|---|
| `53` | — (♯ o ♮ si la 3ª va alterada: el V en menor) | tríada en estado fundamental | 3ª y 5ª diatónicas |
| `6` | 6 | tríada en primera inversión | 3ª y 6ª diatónicas |
| `64` | 6/4 | tríada en segunda inversión | 4ª y 6ª diatónicas |
| `+6` | +6 | V7 en segunda inversión (3ª, 4ª, 6ª sensible) | fundamental a la 4ª sobre el bajo; acorde de séptima de dominante |
| `65` | 6/5 | séptima en primera inversión | 3ª, 5ª y 6ª diatónicas |
| `43` | 4/3 | séptima en segunda inversión (II4/3 sobre el grado 6) | 3ª, 4ª y 6ª diatónicas |
| `42` | 4/2 | séptima en tercera inversión (II4/2: la 7ª preparada en el bajo) | 2ª, 4ª y 6ª diatónicas |
| `65d` | 6/5̸ | V7 en primera inversión (quinta falsa) | fundamental a la 3ª bajo el bajo; séptima de dominante |
| `+4` | +4 | V7 en tercera inversión (2ª, 4ª aumentada, 6ª) | fundamental a la 2ª sobre el bajo; séptima de dominante |
| `7` | 7 | séptima diatónica en estado fundamental (II7) | 3ª, 5ª y 7ª diatónicas |
| `7+` | 7/+ | V7 en estado fundamental (sensible como tercera) | séptima de dominante sobre el bajo |
| `9` | 9 | novena (reservado) | |

Las voces «diatónicas» se toman de la escala mayor o de la menor armónica.
Los cifrados de dominante (`7+`, `+6`, `+4`, `65d`) se construyen como séptima de
dominante sobre su fundamental, manteniendo el bajo tal cual: así, sobre el
grado ♭6 del modo menor descendente, `+6` produce la sexta aumentada francesa
(en la menor: fa–la–si–re♯), como en la RO descendente en menor.

Equivalencias de escritura (para el futuro constructor de cifras):
`6/3`→`6`, `5/3`→`53`, `6/5/3`→`65`, `6/4/3`→`43`, `+6/4/3`→`+6`, `+4/2`→`+4`, `7/5/3`→`7`, `7/+`→`7+`.

## 5. Modelo de datos del ejercicio (`js/ejercicios.js`)

```
{
  id: 'RO-asc-DoM-1',
  coleccion: 'RO ascendente en Do mayor',
  titulo: 'Ejercicio 1',
  tonalidad: { tonica: 'C', modo: 'mayor' },      // o { tonica: 'A', modo: 'menor' }
  compas: [4, 4],
  repertorio: ['53', '6', '65', '43', '7', '7+', '+6', '65d', '+4'],
  compases: [ [['C3', 2], ['D3', 2]], [['E3', 2], ['C3', 2]], [['G3', 4]], [['C3', 4]] ],   // duraciones en negras: 4, 2, 1, 0.5; ×1.5 con puntillo
  respuestas: [ ['53'], ['+6', '6'], ['6'], ['53'], ['53', '7+'], ['53'] ],
  preferir: ['+6'],                                // opcional: cifras que pasan a ser la modelo si son admisibles
  pedirRomano: true,                               // opcional; por defecto true
  reintentos: true,                                // opcional; por defecto true (corregir solo los errores)
  ayudaGrados: 'lista',                            // opcional: 'ninguna' | 'lista' | 'paleta'
  grados: ['I', 'V', 'VII'],                       // opcional: lista fija de grados en juego
  modo: 'armonizar',                               // opcional: 'armonizar' | 'cifrar' (Análisis) | 'audicion' | 'soprano' (melodía dada)
  mostrarBajo: true,                               // opcional, solo en 'audicion': se ve el bajo mientras se escucha (por defecto, nada)
  acordes: ['I|53', 'I|6', 'IV|53', 'II|6', 'V|53', 'V|7+', 'V|65d'],   // solo en 'soprano': acordes disponibles (fundamental|cifra), por función
  formulaTST: false,                               // solo en 'soprano', opcional: false prohíbe la bordadura I – IV – I (por defecto se admite)
  funciones: 'dadas',                              // opcional: 'dadas' | 'pedir' (fila «Función» T · S · D)
  funcionesNotas: ['T', 'D', 'T', 'T', 'D', 'T'],  // opcional, con funciones: la función de cada nota (si falta, la del acorde modelo)
  modulaciones: [{ nota: 2, tonalidad: { tonica: 'G', modo: 'mayor' } }],   // opcional: desde la nota (pivote) rige la tonalidad nueva
  aviso: 'completo'                                // opcional, con modulaciones: 'completo' | 'existe'
}
```

Notas en notación anglosajona con octava científica (`C3` = do de la clave de
fa, segundo espacio; `F#2`, `Bb3`). Duración en negras (2 = blanca, 4 =
redonda). En una armonización de soprano (`modo: 'soprano'`) `compases` es la
melodía (`E4`, `F4`…) y cada respuesta es una pareja fundamental|cifra
(`respuestas: [['I|53', 'VI|53'], ['V|65d', 'V|+6'], …]`, la primera es la
modelo). Un ejercicio viaja en la URL como `#e=` + base64url del JSON
(`Ejercicios.codificar`); los del corpus, como `#ej=` + id.

## 6. Motor de reglas (`js/reglas.js`)

Cada nota se analiza con una ventana de contexto: grado, cómo llega (inicio,
unísono/octava, 2ª ascendente, 2ª descendente, salto) y cómo sale (final,
unísono, 2ª asc., 2ª desc., salto), más los grados anterior y siguiente. Las
reglas se prueban en orden y gana la primera:

| Orden | Regla | Cifras (la primera es la modelo) |
|---|---|---|
| R1 | Nota final | `—` (tónica; o dominante en semicadencia) |
| R2 | Penúltima sobre el grado 5 con final en el grado 1 | `—`, `7/+` |
| R3 | Nota repetida u octava | las de la nota anterior (+ `7/+` sobre el grado 5) |
| R4 | Llega por salto y es nota del acorde anterior (arpegio) | el mismo acorde en la nueva inversión (los cifrados de dominante primero; si el diatónico y el marcado coinciden —6/5 y 6/5̸, 4/3 y +6, 7 y 7/+— vale el marcado; también el mismo acorde sin séptima: V7 → V6) |
| R5 | Fórmulas funcionales por salto | grado 6 que salta al 4 hacia el 5: `—`, `6` · grado 4 entre 6 y 5: `6`, `—`, `6/5` · grado 2 que salta al 5: `—`, `7` |
| R6 | Grado 4 que salta a una nota del V7 (7 o 2) | `+4` (V4/2 que se arpegia) |
| R7 | Regla de la octava por grados conjuntos, según la nota **siguiente** | véase tabla |

Tabla R7 (RO de Furno con las guardas acordadas):

| Grado | Condición | Cifras |
|---|---|---|
| 1 | — | `—` |
| 2 | — | `+6`, `6` |
| 3 | — | `6` |
| 4 | asciende al 5 | `6/5`, `—` |
| 4 | desciende al 3 viniendo del 5 | `+4` |
| 4 | desciende al 3 llegando por salto | `+4`, `—` |
| 4 | ni asciende al 5 ni desciende al 3 | `—` |
| 5 | — | `—`, `7/+` |
| 6 | asciende al 7 | `6`, `—` |
| 6 | desciende al 5 | `4/3`, `+6`, `6`, `—` |
| 6 | otro caso | `—`, `6` |
| 7 | asciende al 1 | `6/5̸`, `6` |
| 7 | otro caso | `6` |

Después se descartan las cifras que no estén en el repertorio del ejercicio.
En la corrección se aplica el mismo filtro a las respuestas del corpus
(`Ejercicios.admisibles`), y `preferir` reordena la modelo.

**Estado de validación:** el motor reproduce exactamente las 273 respuestas del
corpus fijadas a mano (`pruebas.html`: sin discrepancias). Los grados 6 y 7
elevados del menor melódico se tratan como 6 y 7.

Limitaciones conocidas: R4 admitiría `6/4` en un salto del 1 al 5 (I → I6/4)
si `64` estuviera en el repertorio; la fórmula «2̂ que salta al 5̂» no
distingue todavía II de II7 por contexto; las reglas de modulación no existen
aún.

## 7. Corpus (35 ejercicios)

- RO ascendente en Do mayor (7), RO descendente en Do mayor (7) y RO
  descendente en la menor (7): transcritos de los MusicXML de Diego.
- RO ascendente en la menor (7): **reconstruida** por transposición de la
  ascendente en Do mayor, con fa♯ y sol♯ ascendentes. El archivo original
  `RO ascendente en la menor.musicxml` era una copia sin transportar del de Do
  mayor (con créditos «RO descendente · solo en la menor»); conviene rehacerlo
  en MuseScore.
- RO descendente en Do mayor · cuarto (7): los mismos bajos con
  `preferir: ['+6']`, para ver la diferencia de modelo sobre el grado 6.
- Repertorio de todos: `—`, `6`, `6/5`, `4/3`, `7`, `7/+`, `+6`, `6/5̸`, `+4` (sin tachar).
- Respuestas fijadas a mano en `js/ejercicios.js`; el motor se comprueba
  contra ellas. Para cambiar una respuesta se edita la lista.

Decisiones tomadas al fijar el corpus, revisables:
- Grado 2 ascendente o descendente: modelo `+6`, se admite `6` (VII6).
- Grado 4 que asciende al 5: modelo `6/5`, se admite `—` (IV).
- Grado 4 que desciende al 3 llegando por salto (do–fa–mi): `+4`, se admite `—`.
- Grado 6 que desciende al 5: modelo `4/3` (II4/3, tercero), se admiten `+6`
  (cuarto, modelo con `preferir`), `6` y `—`.
- Grado 7 que asciende al 1: modelo `6/5̸`, se admite `6`; **no** se admite
  `6/5` sin tachar.
- do–re–si–do: `—`, `+6`, `6/5̸`, `—` (arpegio del V7); mi–fa–si–do: `6`,
  `+4`, `6/5̸`, `—`.
- En RO descendente en Do mayor, ejercicio 4, el bajo hace sol–do a mitad de
  frase (V–I por salto); se ha aceptado tal cual.

## 7 bis. Configurador del profesor (`configurar.html`, `js/configurador.js`)

Cinco pasos en una página:

1. **El bajo** (o **la melodía**, en el tipo Armonización de soprano). Por texto (`do3 re3 | mi3 do3 | sol3r | do3.`: nombres en
   español, `|` entre compases, sin sufijo = blanca, `r` redonda, `n` negra,
   `c` corchea, `.` puntillo, octava 3 por defecto —4 en una melodía—) o arrastrando un archivo: **un `.mscz` de MuseScore tal cual,
   sin exportarlo a nada** (`js/musescore.js` abre el ZIP en el propio navegador, lee el `.mscx` de dentro
   y lo traduce al importador de siempre; también vale un `.mscx` suelto), un `.musicxml` exportado
   (`js/musicxml.js` toma el pentagrama inferior —el superior y la nota más aguda de cada acorde, en una melodía—, importa los silencios, suma
   las ligaduras de unión aunque crucen la barra de compás, quita los silencios que sobran al final del fragmento,
   y cierra un fragmento en cada barra doble; la tonalidad se
   deduce de la armadura y de la última nota, y se avisa si hay dudas) o un
   `.json` guardado desde el propio configurador. Tonalidad, compás, título y
   colección. El ejercicio puede escribirse en **pentagrama de piano** (para
   repartirlo también en papel): el bajo en el pentagrama inferior y la melodía en
   el superior, con el otro vacío. **Un archivo puede traer las dos voces a la
   vez** (melodía arriba, bajo abajo): se leen las dos y se carga la que pide el
   tipo de ejercicio, de modo que el mismo archivo sirve para un bajo dado y para
   una armonización de soprano sin volver a importarlo; al cambiar de tipo, la voz
   se cambia sola. Además, la voz que no se usa **fija la respuesta modelo**: en
   una melodía, el acorde que pone en el bajo la nota escrita; en un bajo dado, el
   que contiene la nota de la melodía (solo reordena los admisibles; no añade ni
   quita ninguno). Cada fragmento se cierra con una **barra doble**: la final
   (fina y gruesa) o la **doble fina**, que es la que conviene cuando el fragmento
   es corto. Un **texto de pauta con el nombre de una tonalidad** («Sol M», «mi m»)
   sobre una nota marca ahí una modulación —es la forma precisa de señalar el
   acorde pivote— y, sobre la primera nota, fija la tonalidad del fragmento.
2. **Tipo de ejercicio.** Cuatro tarjetas grandes: Análisis, Armonización
   (por defecto), Audición y Armonización de soprano (decisión 14).
3. **Repertorio y opciones.** Casillas para las diez cifras del catálogo
   (por defecto las nueve de la RO); pedir o no el grado; permitir o no
   corregir solo los errores; ayuda con los grados (ninguna / lista /
   paleta limitada); en Audición, qué ve el alumno mientras escucha (nada,
   por defecto, o solo el bajo); funciones tonales (sin fila, dadas o
   pedidas: decisión 20; al elegir la armonización de soprano se activa
   sola como «dadas», porque ese ejercicio parte del plan de funciones);
   en la armonización de soprano, en lugar de las
   cifras sueltas, los acordes disponibles por función tonal y la fórmula
   T S T (decisión 21);
   modelo sobre el grado 6 descendente (tercero: II4/3; cuarto: `+6`, que se
   guarda como `preferir: ['+6']`).
4. **Revisión.** «Analizar el bajo» ejecuta el motor y vuelca una tabla:
   nota, grado del bajo, una ficha por cifra del repertorio con casilla
   (admisible), grado que se derivaría y botón de modelo, más la regla y la
   explicación del motor. Las notas sin propuesta quedan en rojo. Columna
   «Función» (si hay fila de funciones): desplegable T · S · D por nota,
   rellenado con la función del acorde modelo; en una melodía de soprano,
   cambiarlo vuelve a analizar con esa función fijada. En una melodía de
   soprano las fichas son acordes (fundamental, cifra y, entre paréntesis,
   el bajo que resulta): primero los admisibles con el modelo delante y
   después el resto de acordes que contienen la nota, sin marcar. Columna
   «Tonalidad»: en cada nota, un desplegable con las cinco tonalidades
   vecinas para empezar ahí una modulación (la fila del pivote se resalta,
   muestra los dos grados y atenúa las cifras que no dan acorde común); al
   fijarla aparece en el paso 3 la opción de aviso al alumno. Vista previa
   de la partitura con la solución modelo (con la realización en Análisis y
   Audición, el rótulo de la tonalidad nueva y la casilla doble del pivote);
   cada acorde lleva encima su número, el mismo que la columna # de la
   tabla, y pulsarlo resalta la fila correspondiente.
5. **Dirección.** «Generar dirección» valida y codifica el ejercicio en la URL
   de `index.html` (unos 450–600 caracteres); botones Copiar, Abrir como
   alumno y Descargar `.json`. Con un MusicXML de varios fragmentos, «Generar
   direcciones de todos los fragmentos» produce la lista completa con las
   cifras del motor sin revisión manual, señalando fragmentos con notas sin
   propuesta o tonalidad dudosa.

El borrador se guarda en `localStorage` del navegador (funciona también desde
`file://`). Cualquier cambio en el bajo, las opciones o la revisión invalida
la dirección generada, para que no se distribuya una versión desfasada.

## 8. Etapas

| Etapa | Contenido | Estado |
|---|---|---|
| 0 | Especificación: modelo de datos, vocabulario, reglas | Hecha |
| 1 | Prototipo del alumno: partitura, paletas de cifra y de grado, corrección, URL | Hecha (20/9/2026) |
| 2 | Configurador del profesor: escribir o importar el bajo, elegir repertorio, revisar las cifras propuestas por el motor, generar la dirección | Hecha (20/9/2026) |
| 3 | Importación de MusicXML (arrastrar el archivo de MuseScore), con partición en fragmentos y deducción de tonalidad | Hecha (20/9/2026) |
| 3b | Lectura directa de los archivos de MuseScore (`.mscz` y `.mscx`), sin exportar a MusicXML (`js/musescore.js`) | Hecha (21/9/2026) |
| 4 | Realización a cuatro voces (tres posiciones de Furno + conducción automática), contador de paralelas, sonido con el bajo doblado a la octava grave e instrumentos reales (piano, clave, órgano); tres tipos de ejercicio (Análisis, Armonización, Audición) | Hecha (20/9/2026) |
| 5a | Modulación en ejercicios propios: tramos, pivote común, dos avisos, corrección, configurador y MusicXML (decisión 6) | Hecha (20/9/2026) |
| 5b | Generador de bajos por combinación de fragmentos válidos de la RO, con modulación por acorde pivote | Pendiente |
| 6 | *Schemata* de IJzerman (marchas progresivas, Romanesca, Quiescenza); respuestas por combinación | Pendiente |
| 7 | Armonización de soprano: cuarto tipo de ejercicio (fundamental + cifra, bajo deducido, funciones tonales, motor de sucesiones válidas, enlace comprobado) y fila «Función» en todos los tipos (decisiones 20 y 21) | Hecha (20/9/2026) |
| 4b | Normas de enlace de la pauta de corrección incorporadas a la conducción automática (decisión 22) | Pendiente (siguiente) |
| 10 | Banco de fragmentos con etiquetas (se llena solo al importar) y fichas: un enlace da N ejercicios al azar de los que cumplan un filtro, encadenados y con resumen (decisión 26) | Hecha (21/9/2026) |
| 8a | Publicación en GitHub Pages (guía `PUBLICAR-EN-GITHUB.md`) | Hecha (20/9/2026): <https://djvgon.github.io/armonizar/> |
| 8b·1 | **Medida e informe** (`js/registro.js`): la aplicación mide sola la práctica —tiempo de trabajo, aciertos al primer intento y finales, detalle nota a nota con el acorde modelo como etiqueta de contenido— y, al terminar, enseña el informe con la nota sobre 10, deja copiarlo para pegarlo en Classroom y descargar el detalle en CSV (decisión 60) | Hecha (23/9/2026) |
| 8b·2 | **Envío al formulario** (`js/envio.js`): botón «Enviar al profesor» que abre un formulario de Google **ya relleno** con el resultado; el alumno solo pulsa Enviar. Identidad: el correo del centro, verificado por Google. La dirección plantilla la produce `CrearFormularioPractica.gs`; se pega en el configurador («Recogida de resultados»), que descarga `envio.json` para subir junto a `banco.json` | Hecha (23/9/2026) |
| 8b·4 | **Contenidos y cuaderno** (fase A): cada nota se etiqueta con un contenido del curso deducido con certeza (decisión 65) y viaja al formulario; `MontarCuadernoPractica.gs` arma la hoja «Cuaderno» con calificaciones, contenidos de la clase y semáforo por alumno, y se rehace sola en cada envío | Hecha (23/9/2026) |
| 8b·5 | **Contenidos declarados**: secuencias y prolongaciones etiquetadas por Diego en el banco, desde el configurador. Solo si la fase A demuestra que la rejilla se usa | Pendiente |
| 8b·3 | Calificación en Classroom vía API (solo en tareas creadas por el propio script; el alumno sigue pulsando «Entregar»). Opcional: corrección en el servidor para los ejercicios evaluables, de modo que las respuestas no viajen en el enlace | Pendiente |
| 9 | Análisis sobre partitura real, al estilo de NEO: imagen con puntos marcados por el profesor (en cada punto, cifra y grado) o vídeo con partitura y audio que se detiene en los puntos de cifrado. Misma corrección (parejas admisibles por punto, fijadas a mano en el configurador, con tonalidad por tramo). La imagen puede viajar dentro de un `.json` sin alojamiento; el vídeo (YouTube o archivo) necesita la publicación de la Etapa 8 | Propuesta (20/9/2026), pendiente de decidir |

Decisiones pendientes: el resto del cuadro azul (decisión 49) —préstamos
modales con apóstrofo (`II'`) y las demás dominantes secundarias (V/IV,
V/VI…), que hoy solo contemplan el V/V—; la sexta aumentada en menor.

### Pendiente: la interfaz en el móvil (anotado el 23/9/2026, a petición de Diego)

En pantalla grande se trabaja bien; en el móvil no. Medido sobre un fragmento de
14 notas (A3-8-08, armonización de bajo, con la realización a la vista):

| | ventana | página | partitura | paletas |
|---|---|---|---|---|
| Móvil vertical (390×844) | 844 | 1275 | 1109 px de ancho en una caja de 374 → **scroll horizontal** | y=839 |
| Móvil horizontal (844×390) | 390 | 1337 | y=483, alto 383 | y=880 |
| Escritorio (1400×900) | 900 | 1414 | y=459 | y=976 |

Los dos problemas, con sus causas:

1. **En horizontal no se ven a la vez la partitura y las paletas.** La partitura
   empieza en y=483 y las paletas en y=880: entre las dos suman 606 px en una
   ventana de 390. Encima, los 483 px de preámbulo (cabecera + recuadro +
   barra de sonido) son más altos que la pantalla entera, así que al abrir el
   ejercicio **no se ve una sola nota**.
2. **En vertical la partitura no cabe**: 1109 px de música en 374 de caja.

Y una causa que conviene arreglar primero, porque es barata y lo empeora todo:
los dos puntos de corte del CSS son **solo de anchura** (600 y 719 px). Un móvil
en horizontal mide 844×390: pasa de largo por los dos y recibe la disposición de
escritorio dentro de una ventana de 390 px de alto. Hace falta un corte por
ALTURA (u `orientation: landscape`).

Opciones, de menor a mayor coste:

- **Punto de corte por altura** (barato). Que el móvil en horizontal reciba la
  disposición compacta que ya existe.
- **Paletas fijas abajo** (barato-medio), al modo del teclado de una aplicación de
  ejercicios: la música se desplaza, los controles no se mueven nunca. Es el
  patrón habitual y ataca directamente el «ir y venir».
- **Plegar el preámbulo en el móvil** (barato): título y un botón ⓘ; el recuadro
  de lección, tonalidad y repertorio, detrás de un toque.
- **La vista sigue a la nota activa** (barato): al cambiar de nota, llevarla a la
  vista dentro de la caja de la partitura. Con scroll horizontal, quita todo el
  arrastre manual.
- **Tamaño de la partitura ajustable** (barato): `ESCALA_PX` ya existe.
- **Reflujo en varios sistemas** (caro): repartir la música en sistemas que quepan
  en el ancho, como hace cualquier editor de partituras. Es lo único que arregla
  de verdad el móvil en VERTICAL, y es reescribir la disposición de
  `partitura.js` (las casillas, los circulitos, las filas de función y tonalidad
  y el globo pasan a calcularse por sistema). Sustituye a la mejora pequeña
  «partir en dos sistemas los ejercicios largos».
- **Modo foco (una nota cada vez)**: desaconsejado. El alumno ha de pensar sobre
  la sucesión —la cadencia, el enlace—, y ocultar el contexto va contra eso.

Orden propuesto: los cuatro baratos primero (dejan el horizontal utilizable) y el
reflujo después (deja el vertical utilizable).

**Al día 25/9/2026.** Hechos los cuatro baratos: las paletas fijas abajo y la vista que
sigue a la nota activa venían de antes; el **corte por altura** y el **preámbulo
recortado** son la decisión 99. El horizontal queda utilizable (preámbulo de 504 → 210 px,
paletas fijas, casilla activa siempre a la vista). Queda **el reflujo en varios
sistemas**, que es lo caro y lo único que arregla el vertical: 1109 px de música en una
caja de 374.

Mejoras pequeñas anotadas: dibujar el bajo pinchando en un pentagrama como
alternativa al texto;
constructor de cifras al estilo teoria.com como alternativa a la paleta;
corrección inmediata nota a nota como opción.

## 9. Procedimiento de trabajo

- Diego conecta la carpeta del proyecto (la de Drive murciaeduca.es indicada
  en §2) desde la aplicación de escritorio; los archivos se escriben
  directamente allí, **cada uno en su subcarpeta**: la aplicación en
  `1 WEB (subir a GitHub)`, los dos documentos en
  `3 PROYECTO (documentación y fuentes)`. No se pide acceso a ninguna otra
  carpeta sin preguntar antes.
- Prueba de humo tras cada cambio: abrir `index.html` (un ejercicio del
  corpus), `pruebas.html` (sin discrepancias) y `configurar.html` (importar
  un MusicXML de `ejemplos/`, analizar, generar dirección, abrir como alumno).
- Una función por sesión; al terminar, la aplicación debe seguir abriéndose
  con doble clic y `pruebas.html` sin discrepancias.
- Al cerrar la sesión se actualizan **dos** documentos: este (decisiones nuevas,
  numeradas, y estado de las etapas) y **`BITACORA.md`**, que es el cuaderno de a
  bordo: en qué punto estamos, qué queda por hacer y por qué orden, qué espera una
  respuesta de Diego y qué ha propuesto él que todavía no se ha llevado a cabo.
  Lo que se decide va aquí; lo que está a medias o pendiente, allí. Nada de lo que
  Diego proponga puede quedarse solo en la conversación.
- Las respuestas del corpus son la fuente de verdad; el motor se ajusta a
  ellas, no al revés.
- Cuando la aplicación esté publicada, cada entrega a la carpeta de Drive va
  seguida de la subida a GitHub por parte de Diego (paso 6 de la guía); las
  direcciones para alumnos se generan siempre desde el configurador publicado.
- **Versión visible y caché.** Los HTML llevan la marca AAAAMMDD-HHMM en el pie
  —en el del alumno, junto al crédito de los sonidos, en letra pequeña— y
  cargan sus `.js` y `.css` con `?v=` esa misma marca. En
  cada entrega se actualiza la marca en `index.html`, `configurar.html` y las
  portadas de tipo de ejercicio —`contrapunto.html` entre ellas, que además es la
  pantalla del alumno de ese modo—
  (así el navegador vuelve a pedir los archivos cambiados y Diego puede
  comprobar qué versión tiene delante). Si tras subir a GitHub sigue viéndose
  la anterior, es la caché del navegador: recargar sin caché (Chrome
  Cmd+Shift+R; Safari Opción+Cmd+R) o esperar hasta diez minutos.
