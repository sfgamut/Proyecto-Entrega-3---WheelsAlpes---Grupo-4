// Wheels Alpes - Entrega 3 - Punto 1c: colecciones e indices
// Uso (shell de Compass): use("<tu base>"), luego pegar todo este archivo.
// Crea solo perfiles, recorridos, resenas y calificaciones. No borra nada.
{
const base = db;
print("Base en uso: " + base.getName());

const existentes = base.getCollectionNames();
for (const n of ["perfiles", "recorridos", "resenas", "calificaciones"]) {
  if (!existentes.includes(n)) base.createCollection(n);
}

// perfiles: RFC3 (conductores activos de una universidad) y filtro por zona (RFC1)
base.perfiles.createIndex({ "universidad.id": 1, "conductor.activo": 1 }, { name: "ix_perfil_universidad" });
base.perfiles.createIndex({ "conductor.zona.id": 1 }, { name: "ix_perfil_zona" });

// recorridos: viajes completados por conductor en un periodo (RFC1)
base.recorridos.createIndex({ conductor_cedula: 1, fecha: 1 }, { name: "ix_recorrido_conductor_fecha" });

// resenas
base.resenas.createIndex({ viaje_id: 1, "pasajero.cedula": 1 }, { name: "uq_resena_viaje_pasajero", unique: true }); // RF1
base.resenas.createIndex({ "conductor.cedula": 1, fecha_creacion: -1 }, { name: "ix_resena_conductor_fecha" });     // RF4 RF9 RFA1 RFC2
base.resenas.createIndex({ "conductor.cedula": 1, votos_utiles: -1 }, { name: "ix_resena_conductor_utilidad" });    // RF4
base.resenas.createIndex({ "pasajero.cedula": 1, fecha_creacion: -1 }, { name: "ix_resena_pasajero_fecha" });       // RF5 RFA2
base.resenas.createIndex({ fecha_creacion: 1 }, { name: "ix_resena_fecha" });                                       // RFC1

// calificaciones
base.calificaciones.createIndex({ viaje_id: 1, "pasajero.cedula": 1 }, { name: "uq_calificacion_viaje_pasajero", unique: true }); // RF6
base.calificaciones.createIndex({ "pasajero.cedula": 1, fecha_creacion: -1 }, { name: "ix_calificacion_pasajero_fecha" });        // perfil publico, RFA2

for (const n of base.getCollectionNames()) {
  const indices = base.getCollection(n).getIndexes();
  print(n + ": " + indices.map(i => i.name).join(", "));
}
}
