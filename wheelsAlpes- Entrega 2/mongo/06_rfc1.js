// RFC1 - Top 10 conductores por calificacion promedio en un periodo (filtro opcional por zona)
{
const desde = ISODate("2026-01-01T00:00:00-05:00");
const hasta = ISODate("2027-01-01T00:00:00-05:00");
const zona = null;            // ej.: 1 para Chapinero; null = todas las zonas

const resultado = db.resenas.aggregate([
  { $match: { estado: { $in: ["publicada", "destacada"] },
              fecha_creacion: { $gte: desde, $lt: hasta } } },
  { $group: { _id: "$conductor.cedula",
              conductor: { $first: "$conductor.nombre" },
              promedio: { $avg: "$calificacion" },
              total_resenas: { $sum: 1 } } },
  { $lookup: { from: "perfiles", localField: "_id", foreignField: "_id", as: "perfil" } },
  { $unwind: "$perfil" },
  ...(zona === null ? [] : [{ $match: { "perfil.conductor.zona.id": zona } }]),
  { $sort: { promedio: -1, total_resenas: -1, _id: 1 } },
  { $limit: 10 },
  { $lookup: { from: "recorridos", let: { ced: "$_id" },
               pipeline: [
                 { $match: { $expr: { $and: [
                   { $eq: ["$conductor_cedula", "$$ced"] },
                   { $gte: ["$fecha", desde] },
                   { $lt: ["$fecha", hasta] } ] } } },
                 { $count: "n" } ],
               as: "viajes" } },
  { $project: { _id: 0, cedula: "$_id", conductor: 1,
                zona: "$perfil.conductor.zona.nombre",
                promedio: { $round: ["$promedio", 2] },
                total_resenas: 1,
                viajes_completados: { $ifNull: [{ $arrayElemAt: ["$viajes.n", 0] }, 0] } } }
]).toArray();

printjson(resultado);
}
