-- Wheels Alpes - Entrega 3 - Historico de viajes para probar RFC1, RFC2 y RFC3
-- Copia los 80 viajes completados (septiembre 2026) y sus reservas aceptadas
-- a 11 meses mas: diciembre 2025 a noviembre 2026, sin septiembre.
-- Los ids nuevos empiezan en 100000 para separarlos de los originales.
-- Ejecutar UNA vez en APEX > SQL Workshop > SQL Commands.

BEGIN
  INSERT INTO viajes (id, salida, sentido, ofrecidos, costo, estado, descripcion,
                      distancia, llegada, vehiculo, universidad, ruta, punto)
  SELECT 100000 + (m.k + 10) * 1000 + v.id,
         ADD_MONTHS(v.salida, -m.k), v.sentido, v.ofrecidos, v.costo, 'completado',
         'Historico E3', v.distancia, ADD_MONTHS(v.llegada, -m.k),
         v.vehiculo, v.universidad, v.ruta, v.punto
  FROM viajes v
  CROSS JOIN (SELECT LEVEL - 3 AS k FROM dual CONNECT BY LEVEL <= 12) m
  WHERE v.estado = 'completado' AND v.id < 1000 AND m.k <> 0;

  INSERT INTO reservas (estudiante, viaje, punto, fecha, estado_reservas)
  SELECT r.estudiante, 100000 + (m.k + 10) * 1000 + r.viaje, r.punto,
         ADD_MONTHS(r.fecha, -m.k), 'aceptada'
  FROM reservas r
  JOIN viajes v ON v.id = r.viaje
  CROSS JOIN (SELECT LEVEL - 3 AS k FROM dual CONNECT BY LEVEL <= 12) m
  WHERE v.estado = 'completado' AND v.id < 1000
    AND r.estado_reservas = 'aceptada' AND m.k <> 0;

  COMMIT;
END;

-- Para deshacer (en este orden):
-- DELETE FROM reservas WHERE viaje >= 100000;
-- DELETE FROM viajes WHERE id >= 100000;
-- COMMIT;
