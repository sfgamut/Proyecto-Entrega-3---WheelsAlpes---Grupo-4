// Wheels Alpes - Entrega 3 - Poblacion de perfiles, recorridos, resenas y calificaciones
// Requiere haber pegado antes:  var DATOS = `...lineas P| y R| extraidas de Oracle...`;
// Borra y vuelve a llenar SOLO estas cuatro colecciones. Es reproducible (semilla fija).
{
const base = db;
print("Base en uso: " + base.getName());
if (typeof DATOS === "undefined") throw new Error("Falta DATOS: primero pega el bloque var DATOS = `...`;");

// ---------- numeros aleatorios reproducibles (mulberry32) ----------
let semilla = 20261130;
const rnd = () => {
  semilla = (semilla + 0x6D2B79F5) | 0;
  let t = Math.imul(semilla ^ (semilla >>> 15), 1 | semilla);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
};
const entre = (a, b) => a + Math.floor(rnd() * (b - a + 1));
const elegir = (lista) => lista[Math.floor(rnd() * lista.length)];
const acotar = (x) => Math.max(1, Math.min(5, Math.round(x)));
const HORA = 3600 * 1000, DIA = 24 * HORA;
const mas = (fecha, ms) => new Date(fecha.getTime() + ms);

// ---------- 1. leer las lineas de Oracle ----------
const perfiles = [], viajesBase = [];
for (const crudo of DATOS.split(/\r?\n/)) {
  const c = crudo.trim().replace(/^"|"$/g, "").split("|");
  if (c[0] === "P" && c.length >= 5) perfiles.push(c);
  if (c[0] === "R" && c.length >= 6) viajesBase.push(c);
}
print("Leidos: " + perfiles.length + " perfiles, " + viajesBase.length + " viajes base");
if (perfiles.length === 0 || viajesBase.length === 0) throw new Error("DATOS no tiene lineas P| o R|");

// ---------- 2. recorridos: 80 viajes base x 12 meses (misma formula que en Oracle) ----------
const correrMeses = (iso, k) => {
  let y = Number(iso.slice(0, 4)), m = Number(iso.slice(5, 7)) - k;
  while (m < 1) { m += 12; y--; }
  while (m > 12) { m -= 12; y++; }
  return new Date(y + "-" + String(m).padStart(2, "0") + iso.slice(7) + "-05:00");
};
const recorridos = [];
for (const [, id, conductor, placa, llegada, pasajeros] of viajesBase) {
  const lista = pasajeros.split(";").filter(Boolean);
  if (lista.length === 0) continue;
  for (let k = -2; k <= 9; k++) {
    recorridos.push({
      _id: k === 0 ? Number(id) : 100000 + (k + 10) * 1000 + Number(id),
      conductor_cedula: conductor, vehiculo_placa: placa,
      pasajeros: lista, fecha: correrMeses(llegada, k)
    });
  }
}

// ---------- 3. perfiles (activo = recorrido en los ultimos 90 dias) ----------
const hace90 = new Date(Date.now() - 90 * DIA);
const ultimo = {};
for (const r of recorridos) {
  if (!ultimo[r.conductor_cedula] || r.fecha > ultimo[r.conductor_cedula]) ultimo[r.conductor_cedula] = r.fecha;
}
const nombre = {};
const docsPerfiles = perfiles.map(([, ced, nom, uid, unom, zid, znom]) => {
  nombre[ced] = nom;
  const d = { _id: ced, nombre: nom, universidad: { id: Number(uid), nombre: unom } };
  if (zid) d.conductor = { activo: (ultimo[ced] || new Date(0)) >= hace90, zona: { id: Number(zid), nombre: znom } };
  return d;
});
const persona = (ced) => ({ cedula: ced, nombre: nombre[ced] || "Estudiante " + ced });

// ---------- 4. resenas y calificaciones ----------
// Cada conductor tiene un nivel, una tendencia en el ano y una tasa de respuesta propias,
// para que RFC1, RFC2 y RFC3 muestren diferencias reales.
const PERFIL_COND = {}, PERFIL_PAS = {};
for (const ced of Object.keys(ultimo).sort()) {
  PERFIL_COND[ced] = { nivel: 2.6 + rnd() * 2.2, tendencia: (rnd() - 0.5) * 1.8, responde: 0.05 + rnd() * 0.65 };
}
const nivelPasajero = (ced) => (PERFIL_PAS[ced] = PERFIL_PAS[ced] || 3 + rnd() * 2);
const INICIO = new Date("2025-12-01T00:00:00-05:00");
const COMENTARIOS = {
  1: ["Llego muy tarde y no aviso.", "Manejo de forma imprudente.", "No respeto la parada acordada."],
  2: ["Retraso largo en la salida.", "El carro estaba desordenado.", "Poca comunicacion durante el viaje."],
  3: ["Viaje normal, sin novedades.", "Cumplio, aunque salio un poco tarde.", "Bien en general."],
  4: ["Puntual y manejo tranquilo.", "Buen viaje, recomendado.", "Amable y respeto la ruta."],
  5: ["Excelente, muy puntual y amable.", "El mejor viaje de la semana.", "Impecable, lo recomiendo."]
};
const RESPUESTAS = ["Gracias por el comentario.", "Lo tendre en cuenta para el proximo viaje.", "Gracias por viajar conmigo.", "Disculpa el inconveniente."];
const COM_PASAJERO = ["Puntual en el punto de recogida.", "Muy amable.", "Llego un poco tarde.", "Respetuoso durante el viaje."];

const resenas = [], calificaciones = [];
for (const r of recorridos) {
  const pc = PERFIL_COND[r.conductor_cedula];
  const mes = (r.fecha.getFullYear() - INICIO.getFullYear()) * 12 + r.fecha.getMonth() - INICIO.getMonth();
  for (const pas of r.pasajeros) {
    if (rnd() < 0.85) {
      const nota = acotar(pc.nivel + pc.tendencia * (mes - 5.5) / 11 + (rnd() - 0.5) * 1.6);
      const creada = mas(r.fecha, entre(1, 72) * HORA);
      const d = {
        viaje_id: r._id, conductor: persona(r.conductor_cedula), pasajero: persona(pas),
        calificacion: nota, comentario: elegir(COMENTARIOS[nota]),
        estado: "publicada", votos_utiles: entre(0, 12), fecha_creacion: creada
      };
      if (rnd() < 0.05) d.fecha_edicion = mas(creada, entre(1, 5) * DIA);
      if (rnd() < pc.responde) d.respuesta = { texto: elegir(RESPUESTAS), fecha_creacion: mas(creada, entre(1, 3) * DIA) };
      const azar = rnd();
      if (azar < 0.04) {
        d.estado = "eliminada";
        const porConductor = rnd() < 0.8;
        d.eliminacion = { por: porConductor ? "conductor" : "pasajero", fecha: mas(creada, entre(2, 10) * DIA) };
        if (porConductor) d.eliminacion.motivo = "Incumple las normas de convivencia digital";
      } else if (nota >= 4 && azar < 0.10) {
        d.estado = "destacada";
      }
      resenas.push(d);
    }
    if (rnd() < 0.8) {
      const c = {
        viaje_id: r._id, conductor: persona(r.conductor_cedula), pasajero: persona(pas),
        puntuacion: acotar(nivelPasajero(pas) + (rnd() - 0.5) * 1.5),
        fecha_creacion: mas(r.fecha, entre(1, 48) * HORA)
      };
      if (rnd() < 0.5) c.comentario = elegir(COM_PASAJERO);
      calificaciones.push(c);
    }
  }
}

// ---------- 5. guardar (borra solo estas cuatro colecciones) ----------
const guardar = (nombreCol, docs) => {
  const col = base.getCollection(nombreCol);
  col.deleteMany({});
  for (let i = 0; i < docs.length; i += 500) col.insertMany(docs.slice(i, i + 500));
  print(nombreCol + ": " + col.countDocuments() + " documentos");
};
guardar("perfiles", docsPerfiles);
guardar("recorridos", recorridos);
guardar("resenas", resenas);
guardar("calificaciones", calificaciones);
print("Conductores activos: " + docsPerfiles.filter(p => p.conductor && p.conductor.activo).length +
      " de " + docsPerfiles.filter(p => p.conductor).length);
}
