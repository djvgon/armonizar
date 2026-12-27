/* =====================================================================
   envio.js — Los valores con los que una ficha llega a la hoja del profesor.

   Hasta enero de 2027 rellenaban un formulario de Google que enviaba el alumno. Ahora se
   guardan solos con la pasada (`puente.js`) y de ahí pasan a la misma hoja, con las mismas
   columnas: por eso los nombres y los formatos son los de siempre, y NO SE CAMBIAN sin
   cambiar también la declaración de formatos del registro (`puente-de-mando`,
   `base-de-datos/002-armonizar.sql`), que rechaza lo que no la cumpla.
   ===================================================================== */

const Envio = (() => {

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
      ALUMNO: '',                    // el nombre no viaja nunca: lo pone el puente a la hoja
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
      CODIGO: Registro.codigo(Object.assign({}, r, { alumno: '' }))
    };
  }

  return { nombreDeModo, valores };
})();
