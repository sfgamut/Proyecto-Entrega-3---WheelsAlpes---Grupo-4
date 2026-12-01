-- Wheels Alpes - Entrega 3 - Extraccion de perfiles y viajes base para MongoDB
-- Una linea por estudiante (P|...) y una por viaje completado original (R|...).
-- Los 880 viajes historicos (id >= 100000) se reconstruyen en Mongo con la misma formula.
SELECT linea AS "LINEA" FROM (
  SELECT 1 AS orden, TO_CHAR(e.cedula) AS clave,
         'P|' || e.cedula || '|' || e.nombre || ' ' || e.apellido || '|' ||
         u.id || '|' || u.nombre || '|' || z.id || '|' || z.nombre AS linea
  FROM estudiantes e
  JOIN programas p ON p.id = e.programa
  JOIN universidades u ON u.id = p.universidad
  LEFT JOIN (
    SELECT ve.estudiante, STATS_MODE(pu.localidad) AS localidad
    FROM viajes v
    JOIN vehiculos ve ON ve.placa = v.vehiculo
    JOIN puntos pu ON pu.id = v.punto
    WHERE v.estado = 'completado'
    GROUP BY ve.estudiante
  ) c ON c.estudiante = e.cedula
  LEFT JOIN localidades z ON z.id = c.localidad
  UNION ALL
  SELECT 2, LPAD(v.id, 6, '0'),
         'R|' || v.id || '|' || ve.estudiante || '|' || v.vehiculo || '|' ||
         TO_CHAR(v.llegada, 'YYYY-MM-DD"T"HH24:MI:SS') || '|' ||
         (SELECT LISTAGG(r.estudiante, ';') WITHIN GROUP (ORDER BY r.estudiante)
            FROM reservas r
           WHERE r.viaje = v.id AND r.estado_reservas = 'aceptada')
  FROM viajes v
  JOIN vehiculos ve ON ve.placa = v.vehiculo
  WHERE v.estado = 'completado' AND v.id < 1000
)
ORDER BY orden, clave;
