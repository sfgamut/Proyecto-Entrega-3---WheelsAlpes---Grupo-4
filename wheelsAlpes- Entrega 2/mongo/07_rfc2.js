// RFC2 - Evolucion mensual de la calificacion promedio de un conductor en un ano
{
const cedula = "1000000020";   // conductor seleccionado
const anio = 2026;

const desde = ISODate(anio + "-01-01T00:00:00-05:00");
const hasta = ISODate((anio + 1) + "-01-01T00:00:00-05:00");
const perfil = db.perfiles.findOne({ _id: cedula }, { nombre: 1 });
print("Conductor: " + (perfil ? perfil.nombre : cedula) + " | Ano: " + anio);

const resultado = db.resenas.aggregate([
  { $match: { "conductor.cedula": cedula,
              estado: { $in: ["publicada", "destacada"] },
              fecha_creacion: { $gte: desde, $lt: hasta } } },
  { $group: { _id: { $dateToString: { format: "%Y-%m", date: "$fecha_creacion", timezone: "America/Bogota" } },
              promedio: { $avg: "$calificacion" },
              total_resenas: { $sum: 1 } } },
  { $sort: { _id: 1 } },
  { $project: { _id: 0, mes: "$_id",
                promedio: { $round: ["$promedio", 2] },
                total_resenas: 1 } }
]).toArray();

printjson(resultado);
}
