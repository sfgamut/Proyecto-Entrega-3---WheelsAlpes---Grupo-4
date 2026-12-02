{
    const cedula = "1000000006";
    const desde = ISODate("2026-01-01T00:00:00-05:00");
    const hasta = ISODate("2027-01-01T00:00:00-05:00");

    const resultado = db.resenas.aggregate([
        {
            $match: {
                "conductor.cedula": cedula,
                fecha_creacion: { $gte: desde, $lt: hasta }
            }
        },
        {
            $facet: {
                indicadores: [
                    {
                        $group: {
                            _id: null,
                            promedio: {
                                $avg: {
                                    $cond: [
                                        { $ne: ["$estado", "eliminada"] },
                                        "$calificacion",
                                        null
                                    ]
                                }
                            },
                            total_resenas: { $sum: 1 },
                            respondidas: {
                                $sum: {
                                    $cond: [
                                        { $ifNull: ["$respuesta", false] },
                                        1, 0
                                    ]
                                }
                            },
                            eliminadas: {
                                $sum: {
                                    $cond: [
                                        { $eq: ["$estado", "eliminada"] },
                                        1, 0
                                    ]
                                }
                            }
                        }
                    },
                    {
                        $project: {
                            _id: 0,
                            promedio: { $round: ["$promedio", 2] },
                            total_resenas: 1,
                            eliminadas: 1,
                            pct_respondidas: {
                                $round: [
                                    {
                                        $multiply: [
                                            {
                                                $divide: [
                                                    "$respondidas",
                                                    "$total_resenas"
                                                ]
                                            },
                                            100
                                        ]
                                    }, 2
                                ]
                            }
                        }
                    }
                ],
                evolucion: [
                    {
                        $match: {
                            estado: { $in: ["publicada", "destacada"] }
                        }
                    },
                    {
                        $group: {
                            _id: {
                                $dateToString: {
                                    format: "%Y-%m",
                                    date: "$fecha_creacion",
                                    timezone: "America/Bogota"
                                }
                            },
                            promedio: { $avg: "$calificacion" }
                        }
                    },
                    { $sort: { _id: 1 } },
                    {
                        $project: {
                            _id: 0,
                            mes: "$_id",
                            promedio: { $round: ["$promedio", 2] }
                        }
                    }
                ]
            }
        }
    ]).toArray();

    printjson(resultado);
}
