// Wheels Alpes - Entrega 3 - Pruebas de los validadores (sirve de base para el escenario de prueba 1)
// Uso (despues de 01 y 02, en la misma base): pegar todo este archivo en el shell de Compass.
// Usa viajes 900001+ y cedulas TEST-*, y borra sus documentos al terminar.
{
const base = db;
print("Base en uso: " + base.getName());
const CONDUCTOR = { cedula: "TEST-C1", nombre: "Ana Prueba" };
const PASAJERO = { cedula: "TEST-P1", nombre: "Luis Prueba" };

const limpiar = () => {
  base.perfiles.deleteMany({ _id: { $in: [CONDUCTOR.cedula, PASAJERO.cedula, "TEST-X"] } });
  base.recorridos.deleteMany({ _id: { $gte: 900001 } });
  base.resenas.deleteMany({ viaje_id: { $gte: 900001 } });
  base.calificaciones.deleteMany({ viaje_id: { $gte: 900001 } });
}

const resena = (cambios = {}) => Object.assign({
  viaje_id: 900001, conductor: CONDUCTOR, pasajero: PASAJERO,
  calificacion: 5, comentario: "Puntual y manejo tranquilo.",
  estado: "publicada", votos_utiles: 0,
  fecha_creacion: ISODate("2026-11-20T13:05:00Z")
}, cambios);

const calificacion = (cambios = {}) => Object.assign({
  viaje_id: 900001, conductor: CONDUCTOR, pasajero: PASAJERO,
  puntuacion: 4, fecha_creacion: ISODate("2026-11-20T13:10:00Z")
}, cambios);

let fallas = 0;
const probar = (nombre, debePasar, operacion) => {
  let paso = true, detalle = "";
  try { operacion(); } catch (e) { paso = false; detalle = e.codeName || e.message; }
  const ok = paso === debePasar;
  if (!ok) fallas++;
  print((ok ? "OK    " : "FALLA ") + (paso ? "[aceptado]  " : "[rechazado] ") + nombre + (detalle ? "  (" + detalle + ")" : ""));
}

limpiar();

print("--- Documentos validos ---");
probar("perfil de conductor", true, () => base.perfiles.insertOne({
  _id: CONDUCTOR.cedula, nombre: CONDUCTOR.nombre,
  universidad: { id: 1, nombre: "Universidad de los Andes" },
  conductor: { activo: true, zona: { id: 2, nombre: "Chapinero" } } }));
probar("perfil de pasajero", true, () => base.perfiles.insertOne({
  _id: PASAJERO.cedula, nombre: PASAJERO.nombre,
  universidad: { id: 1, nombre: "Universidad de los Andes" } }));
probar("recorrido completado", true, () => base.recorridos.insertOne({
  _id: 900001, conductor_cedula: CONDUCTOR.cedula, vehiculo_placa: "TST001",
  pasajeros: [PASAJERO.cedula], fecha: ISODate("2026-11-20T12:40:00Z") }));
probar("RF1 resena valida", true, () => base.resenas.insertOne(resena()));
probar("RF2 editar texto y calificacion", true, () => base.resenas.updateOne(
  { viaje_id: 900001, "pasajero.cedula": PASAJERO.cedula, estado: { $ne: "eliminada" } },
  { $set: { calificacion: 4, comentario: "Buen viaje.", fecha_edicion: ISODate("2026-11-21T10:00:00Z") } }));
probar("RF7 responder", true, () => base.resenas.updateOne(
  { viaje_id: 900001 },
  { $set: { respuesta: { texto: "Gracias.", fecha_creacion: ISODate("2026-11-21T11:00:00Z") } } }));
probar("RF8 eliminar con marca de tiempo", true, () => base.resenas.updateOne(
  { viaje_id: 900001 },
  { $set: { estado: "eliminada", eliminacion: { por: "conductor", fecha: ISODate("2026-11-22T09:00:00Z") } } }));
probar("RF6 calificacion sin comentario", true, () => base.calificaciones.insertOne(calificacion()));

print("--- RF1: inserciones que deben rechazarse ---");
const malas = {
  "calificacion 6": { viaje_id: 900002, calificacion: 6 },
  "calificacion decimal 4.5": { viaje_id: 900003, calificacion: 4.5 },
  "comentario vacio": { viaje_id: 900004, comentario: "" },
  "estado inexistente": { viaje_id: 900005, estado: "borrada" },
  "campo no definido": { viaje_id: 900006, propina: 2000 },
  "fecha como texto": { viaje_id: 900007, fecha_creacion: "2026-11-20" },
  "eliminada sin marca de eliminacion": { viaje_id: 900008, estado: "eliminada" },
  "cedula numerica": { viaje_id: 900009, pasajero: { cedula: 1000000021, nombre: "Luis" } }
};
for (const [n, c] of Object.entries(malas)) {
  probar(n, false, () => base.resenas.insertOne(resena(c)));
}
probar("sin comentario", false, () => { const d = resena({ viaje_id: 900010 }); delete d.comentario; base.resenas.insertOne(d); });
probar("segunda resena del mismo viaje (indice unico)", false, () => base.resenas.insertOne(resena()));

print("--- RF2: ediciones que deben rechazarse ---");
probar("editar calificacion a 0", false, () => base.resenas.updateOne({ viaje_id: 900001 }, { $set: { calificacion: 0 } }));
probar("borrar el comentario", false, () => base.resenas.updateOne({ viaje_id: 900001 }, { $unset: { comentario: "" } }));
probar("volver a publicada dejando la eliminacion", false, () => base.resenas.updateOne({ viaje_id: 900001 }, { $set: { estado: "publicada" } }));

print("--- Otras colecciones ---");
probar("puntuacion 0", false, () => base.calificaciones.insertOne(calificacion({ viaje_id: 900002, puntuacion: 0 })));
probar("comentario de mas de 280 caracteres", false, () => base.calificaciones.insertOne(calificacion({ viaje_id: 900003, comentario: "x".repeat(281) })));
probar("calificar dos veces el mismo viaje", false, () => base.calificaciones.insertOne(calificacion()));
probar("recorrido sin pasajeros", false, () => base.recorridos.insertOne({ _id: 900002, conductor_cedula: CONDUCTOR.cedula, vehiculo_placa: "TST001", pasajeros: [], fecha: new Date() }));
probar("perfil de conductor sin zona", false, () => base.perfiles.insertOne({ _id: "TEST-X", nombre: "X", universidad: { id: 1, nombre: "U" }, conductor: { activo: true } }));

limpiar();
print(fallas === 0 ? "\nTODAS LAS PRUEBAS SE COMPORTARON COMO SE ESPERABA" : "\n" + fallas + " PRUEBA(S) CON RESULTADO INESPERADO");
}
