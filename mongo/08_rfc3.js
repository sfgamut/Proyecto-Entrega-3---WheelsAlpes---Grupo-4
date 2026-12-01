// RFC3 - Perfil comparativo de los conductores activos de una universidad
{
const universidad = 1;   // 1 = Universidad de Los Alpes
const VISIBLES = ["publicada", "destacada"];

const resultado = db.perfiles.aggregate([
  { $match: { "universidad.id": universidad, "conductor.activo": true } },
  { $lookup: { from: "resenas", let: { ced: "$_id" },
               pipeline: [
                 { $match: { $expr: { $eq: ["$conductor.cedula", "$$ced"] }, estado: { $in: VISIBLES } } },
                 { $group: { _id: null,
                             promedio: { $avg: "$calificacion" },
                             total: { $sum: 1 },
                             respondidas: { $sum: { $cond: [{ $ifNull: ["$respuesta", false] }, 1, 0] } } } } ],
               as: "propias" } },
  { $lookup: { from: "perfiles", let: { z: "$conductor.zona.id" },
               pipeline: [
                 { $match: { $expr: { $eq: ["$conductor.zona.id", "$$z"] } } },
                 { $lookup: { from: "resenas", localField: "_id", foreignField: "conductor.cedula", as: "r" } },
                 { $unwind: "$r" },
                 { $match: { "r.estado": { $in: VISIBLES } } },
                 { $group: { _id: null, promedio: { $avg: "$r.calificacion" } } } ],
               as: "zonal" } },
  { $set: { propias: { $arrayElemAt: ["$propias", 0] },
            promedio_zona: { $arrayElemAt: ["$zonal.promedio", 0] } } },
  { $project: { _id: 0, cedula: "$_id", conductor: "$nombre",
                zona: "$conductor.zona.nombre",
                promedio: { $round: ["$propias.promedio", 2] },
                total_resenas: { $ifNull: ["$propias.total", 0] },
                pct_respondidas: { $cond: [{ $gt: ["$propias.total", 0] },
                  { $round: [{ $multiply: [{ $divide: ["$propias.respondidas", "$propias.total"] }, 100] }, 1] }, 0] },
                promedio_zona: { $round: ["$promedio_zona", 2] },
                bajo_promedio_zonal: { $and: [{ $gt: ["$propias.total", 0] },
                                               { $lt: ["$propias.promedio", "$promedio_zona"] }] } } },
  { $sort: { promedio: -1 } }
]).toArray();

printjson(resultado);
}
