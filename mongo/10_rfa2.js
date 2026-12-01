
{
    const cedula = "1000000021";
    const desde = ISODate("2026-01-01T00:00:00-05:00");
    const hasta = ISODate("2027-01-01T00:00:00-05:00");

    const resenas = db.resenas.aggregate([
        {
            $match: {
                "pasajero.cedula": cedula,
                fecha_creacion: { $gte: desde, $lt: hasta }
            }
        },
        {
            $group: {
                _id: null,
                total_resenas: { $sum: 1 },
                promedio_otorgado: { $avg: "$calificacion" },
                resenas_respondidas: {
                    $sum: {
                        $cond: [
                            { $ifNull: ["$respuesta", false] },
                            1, 0
                        ]
                    }
                }
            }
        },
        {
            $project: {
                _id: 0,
                total_resenas: 1,
                promedio_otorgado: {
                    $round: ["$promedio_otorgado", 2]
                },
                resenas_respondidas: 1
            }
        }
    ]).toArray();

    const calificaciones = db.calificaciones.aggregate([
        {
            $match: {
                "pasajero.cedula": cedula,
                fecha_creacion: { $gte: desde, $lt: hasta }
            }
        },
        {
            $group: {
                _id: null,
                promedio_recibido: { $avg: "$puntuacion" }
            }
        },
        {
            $project: {
                _id: 0,
                promedio_recibido: {
                    $round: ["$promedio_recibido", 2]
                }
            }
        }
    ]).toArray();

    const resultado = {
        cedula: cedula,
        total_resenas: resenas[0]?.total_resenas ?? 0,
        promedio_otorgado: resenas[0]?.promedio_otorgado ?? null,
        resenas_respondidas: resenas[0]?.resenas_respondidas ?? 0,
        promedio_recibido: calificaciones[0]?.promedio_recibido ?? null
    };

    printjson(resultado);
}