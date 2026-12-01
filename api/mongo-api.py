"""
Wheels Alpes - Entrega 3 - API REST entre APEX y MongoDB (modulo de resenas)

Variables de entorno (en Render > Environment, nunca en GitHub):
  MONGO_URI   mongodb://<usuario>:<clave>@157.253.236.88:8087/?authSource=<base>
  MONGO_DB    ISIS2304C02202620

Local:   uvicorn mongo-api:app --reload
Render:  uvicorn mongo-api:app --host 0.0.0.0 --port $PORT
Documentacion interactiva de todos los endpoints: <url>/docs
"""
import os
from datetime import date, datetime, timedelta, timezone
from typing import Optional

from bson import ObjectId
from bson.errors import InvalidId
from fastapi import FastAPI, HTTPException, Query
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field
from pymongo import MongoClient
from pymongo.errors import DuplicateKeyError, WriteError

app = FastAPI(title="Wheels Alpes - Resenas (MongoDB)")
app.add_middleware(CORSMiddleware, allow_origins=["*"], allow_methods=["*"], allow_headers=["*"])

client = MongoClient(os.environ["MONGO_URI"], tz_aware=True)
db = client[os.environ["MONGO_DB"]]

BOGOTA = timezone(timedelta(hours=-5))      # Colombia no tiene horario de verano
VISIBLES = ["publicada", "destacada"]


# ---------------------------------------------------------------- utilidades
def ahora() -> datetime:
    return datetime.now(timezone.utc)


def inicio_dia(d: date) -> datetime:
    return datetime(d.year, d.month, d.day, tzinfo=BOGOTA)


def oid(texto: str) -> ObjectId:
    try:
        return ObjectId(texto)
    except (InvalidId, TypeError):
        raise HTTPException(404, "Id de resena invalido")


def a_json(valor):
    """ObjectId -> texto; fechas -> ISO con zona horaria."""
    if isinstance(valor, ObjectId):
        return str(valor)
    if isinstance(valor, datetime):
        if valor.tzinfo is None:
            valor = valor.replace(tzinfo=timezone.utc)
        return valor.isoformat()
    if isinstance(valor, dict):
        return {k: a_json(v) for k, v in valor.items()}
    if isinstance(valor, list):
        return [a_json(v) for v in valor]
    return valor


def persona(cedula: str) -> dict:
    p = db.perfiles.find_one({"_id": cedula}, {"nombre": 1})
    if not p:
        raise HTTPException(404, f"No existe el perfil {cedula}")
    return {"cedula": cedula, "nombre": p["nombre"]}


def guardar(operacion):
    """Traduce los errores de MongoDB a respuestas HTTP claras."""
    try:
        return operacion()
    except DuplicateKeyError:
        raise HTTPException(409, "Ya existe un registro para ese recorrido y ese pasajero")
    except WriteError as e:
        raise HTTPException(422, f"MongoDB rechazo el documento: {e.details.get('errmsg', str(e)) if e.details else e}")


def exigir(resultado, mensaje: str):
    if resultado.matched_count == 0:
        raise HTTPException(404, mensaje)
    return {"ok": True}


# ---------------------------------------------------------------- cuerpos
class NuevaResena(BaseModel):
    viaje_id: int
    pasajero_cedula: str
    calificacion: int = Field(ge=1, le=5)
    comentario: str = Field(min_length=1, max_length=1000)


class EdicionResena(BaseModel):
    pasajero_cedula: str
    calificacion: int = Field(ge=1, le=5)
    comentario: str = Field(min_length=1, max_length=1000)


class NuevaCalificacion(BaseModel):
    viaje_id: int
    conductor_cedula: str
    pasajero_cedula: str
    puntuacion: int = Field(ge=1, le=5)
    comentario: Optional[str] = Field(default=None, max_length=280)


class Respuesta(BaseModel):
    conductor_cedula: str
    texto: str = Field(min_length=1, max_length=1000)


class Eliminacion(BaseModel):
    conductor_cedula: str
    motivo: Optional[str] = Field(default=None, max_length=300)


class Destacado(BaseModel):
    conductor_cedula: str
    destacar: bool = True


# ---------------------------------------------------------------- generales
@app.get("/")
def estado():
    return {"ok": True, "base": db.name, "resenas": db.resenas.estimated_document_count()}


@app.get("/catalogos")
def catalogos():
    """Listas para los selectores de APEX."""
    conductores = list(db.perfiles.find({"conductor": {"$exists": True}}, {"nombre": 1}).sort("nombre", 1))
    universidades = db.perfiles.aggregate([
        {"$group": {"_id": "$universidad.id", "nombre": {"$first": "$universidad.nombre"}}},
        {"$sort": {"_id": 1}}])
    zonas = db.perfiles.aggregate([
        {"$match": {"conductor": {"$exists": True}}},
        {"$group": {"_id": "$conductor.zona.id", "nombre": {"$first": "$conductor.zona.nombre"}}},
        {"$sort": {"nombre": 1}}])
    return a_json({
        "conductores": [{"cedula": c["_id"], "nombre": c["nombre"]} for c in conductores],
        "universidades": [{"id": u["_id"], "nombre": u["nombre"]} for u in universidades],
        "zonas": [{"id": z["_id"], "nombre": z["nombre"]} for z in zonas]})


# ---------------------------------------------------------------- pasajero
@app.get("/pasajeros/{cedula}/pendientes")
def recorridos_sin_resena(cedula: str):
    """Recorridos completados del pasajero que aun no ha resenado (para el selector de RF1)."""
    resenados = set(db.resenas.distinct("viaje_id", {"pasajero.cedula": cedula}))
    recs = db.recorridos.find({"pasajeros": cedula}).sort("fecha", -1).limit(100)
    nombres = {}
    salida = []
    for r in recs:
        if r["_id"] in resenados:
            continue
        c = r["conductor_cedula"]
        if c not in nombres:
            p = db.perfiles.find_one({"_id": c}, {"nombre": 1})
            nombres[c] = p["nombre"] if p else c
        salida.append({"viaje_id": r["_id"], "fecha": r["fecha"], "conductor": nombres[c]})
    return a_json(salida)


@app.post("/resenas", status_code=201)
def rf1_crear_resena(datos: NuevaResena):
    rec = db.recorridos.find_one({"_id": datos.viaje_id, "pasajeros": datos.pasajero_cedula})
    if not rec:
        raise HTTPException(400, "No hay un recorrido completado de ese pasajero con ese id")
    if db.resenas.find_one({"viaje_id": datos.viaje_id, "pasajero.cedula": datos.pasajero_cedula}):
        raise HTTPException(409, "Ese recorrido ya fue resenado por este pasajero")
    doc = {
        "viaje_id": datos.viaje_id,
        "conductor": persona(rec["conductor_cedula"]),
        "pasajero": persona(datos.pasajero_cedula),
        "calificacion": datos.calificacion,
        "comentario": datos.comentario,
        "estado": "publicada",
        "votos_utiles": 0,
        "fecha_creacion": ahora(),
    }
    r = guardar(lambda: db.resenas.insert_one(doc))
    return {"ok": True, "id": str(r.inserted_id)}


@app.put("/resenas/{id}")
def rf2_editar_resena(id: str, datos: EdicionResena):
    r = guardar(lambda: db.resenas.update_one(
        {"_id": oid(id), "pasajero.cedula": datos.pasajero_cedula, "estado": {"$ne": "eliminada"}},
        {"$set": {"calificacion": datos.calificacion, "comentario": datos.comentario, "fecha_edicion": ahora()}}))
    return exigir(r, "La resena no existe, no es de este pasajero o ya fue eliminada")


@app.delete("/resenas/{id}")
def rf3_eliminar_resena_propia(id: str, pasajero_cedula: str):
    r = guardar(lambda: db.resenas.update_one(
        {"_id": oid(id), "pasajero.cedula": pasajero_cedula, "estado": {"$ne": "eliminada"}},
        {"$set": {"estado": "eliminada", "eliminacion": {"por": "pasajero", "fecha": ahora()}}}))
    return exigir(r, "La resena no existe, no es de este pasajero o ya fue eliminada")


@app.get("/pasajeros/{cedula}/resenas")
def rf5_historial_pasajero(cedula: str):
    docs = db.resenas.find({"pasajero.cedula": cedula}).sort("fecha_creacion", -1)
    return a_json([{
        "id": d["_id"], "viaje_id": d["viaje_id"], "conductor": d["conductor"]["nombre"],
        "fecha_creacion": d["fecha_creacion"], "calificacion": d["calificacion"],
        "comentario": d["comentario"], "estado": d["estado"],
        "tiene_respuesta": "respuesta" in d,
        "respuesta": d.get("respuesta", {}).get("texto"),
    } for d in docs])


@app.get("/pasajeros/{cedula}/calificaciones")
def perfil_publico_pasajero(cedula: str):
    """Calificaciones recibidas por el pasajero (visibles en su perfil publico, RF6)."""
    docs = list(db.calificaciones.find({"pasajero.cedula": cedula}).sort("fecha_creacion", -1))
    promedio = round(sum(d["puntuacion"] for d in docs) / len(docs), 2) if docs else None
    return a_json({"pasajero": persona(cedula)["nombre"], "promedio": promedio, "total": len(docs),
                   "calificaciones": [{"fecha": d["fecha_creacion"], "puntuacion": d["puntuacion"],
                                       "comentario": d.get("comentario"), "conductor": d["conductor"]["nombre"]}
                                      for d in docs]})


@app.post("/resenas/{id}/util")
def marcar_util(id: str):
    r = db.resenas.update_one({"_id": oid(id), "estado": {"$in": VISIBLES}}, {"$inc": {"votos_utiles": 1}})
    return exigir(r, "La resena no existe o no esta publicada")


# ---------------------------------------------------------------- publico
@app.get("/conductores/{cedula}/resenas")
def rf4_resenas_conductor(cedula: str, orden: str = Query("fecha", pattern="^(fecha|utilidad)$"),
                          pagina: int = Query(1, ge=1), tamano: int = Query(10, ge=1, le=50)):
    filtro = {"conductor.cedula": cedula, "estado": {"$in": VISIBLES}}
    orden_mongo = [("fecha_creacion", -1)] if orden == "fecha" else [("votos_utiles", -1), ("fecha_creacion", -1)]
    total = db.resenas.count_documents(filtro)
    resumen = list(db.resenas.aggregate([{"$match": filtro},
                                         {"$group": {"_id": None, "promedio": {"$avg": "$calificacion"}}}]))
    docs = db.resenas.find(filtro).sort(orden_mongo).skip((pagina - 1) * tamano).limit(tamano)
    return a_json({
        "conductor": persona(cedula)["nombre"],
        "promedio": round(resumen[0]["promedio"], 2) if resumen else None,
        "total": total, "pagina": pagina, "paginas": max(1, -(-total // tamano)),
        "resenas": [{
            "id": d["_id"], "fecha_creacion": d["fecha_creacion"], "calificacion": d["calificacion"],
            "comentario": d["comentario"], "pasajero": d["pasajero"]["nombre"],
            "votos_utiles": d["votos_utiles"], "destacada": d["estado"] == "destacada",
            "respuesta": d.get("respuesta"),
        } for d in docs]})


# ---------------------------------------------------------------- conductor
@app.get("/conductores/{cedula}/pendientes")
def pasajeros_sin_calificar(cedula: str):
    """Pares (recorrido, pasajero) que el conductor aun no ha calificado (para el selector de RF6)."""
    hechos = {(c["viaje_id"], c["pasajero"]["cedula"])
              for c in db.calificaciones.find({"conductor.cedula": cedula}, {"viaje_id": 1, "pasajero.cedula": 1})}
    salida = []
    for r in db.recorridos.find({"conductor_cedula": cedula}).sort("fecha", -1).limit(40):
        for p in r["pasajeros"]:
            if (r["_id"], p) not in hechos:
                salida.append({"viaje_id": r["_id"], "fecha": r["fecha"], "pasajero_cedula": p})
    nombres = {p["_id"]: p["nombre"] for p in db.perfiles.find(
        {"_id": {"$in": list({s["pasajero_cedula"] for s in salida})}}, {"nombre": 1})}
    for s in salida:
        s["pasajero"] = nombres.get(s["pasajero_cedula"], s["pasajero_cedula"])
    return a_json(salida)


@app.post("/calificaciones", status_code=201)
def rf6_calificar_pasajero(datos: NuevaCalificacion):
    rec = db.recorridos.find_one({"_id": datos.viaje_id, "conductor_cedula": datos.conductor_cedula,
                                  "pasajeros": datos.pasajero_cedula})
    if not rec:
        raise HTTPException(400, "No hay un recorrido completado de ese conductor con ese pasajero")
    doc = {
        "viaje_id": datos.viaje_id,
        "conductor": persona(datos.conductor_cedula),
        "pasajero": persona(datos.pasajero_cedula),
        "puntuacion": datos.puntuacion,
        "fecha_creacion": ahora(),
    }
    if datos.comentario:
        doc["comentario"] = datos.comentario
    r = guardar(lambda: db.calificaciones.insert_one(doc))
    return {"ok": True, "id": str(r.inserted_id)}


@app.put("/resenas/{id}/respuesta")
def rf7_responder(id: str, datos: Respuesta):
    filtro = {"_id": oid(id), "conductor.cedula": datos.conductor_cedula, "estado": {"$in": VISIBLES}}
    actual = db.resenas.find_one(filtro, {"respuesta": 1})
    if not actual:
        raise HTTPException(404, "La resena no existe, no es de este conductor o fue eliminada")
    if "respuesta" in actual:
        cambio = {"respuesta.texto": datos.texto, "respuesta.fecha_edicion": ahora()}
    else:
        cambio = {"respuesta": {"texto": datos.texto, "fecha_creacion": ahora()}}
    guardar(lambda: db.resenas.update_one(filtro, {"$set": cambio}))
    return {"ok": True, "editada": "respuesta" in actual}


@app.post("/resenas/{id}/eliminar")
def rf8_eliminar_por_conductor(id: str, datos: Eliminacion):
    eliminacion = {"por": "conductor", "fecha": ahora()}
    if datos.motivo:
        eliminacion["motivo"] = datos.motivo
    r = guardar(lambda: db.resenas.update_one(
        {"_id": oid(id), "conductor.cedula": datos.conductor_cedula, "estado": {"$in": VISIBLES}},
        {"$set": {"estado": "eliminada", "eliminacion": eliminacion}}))
    return exigir(r, "La resena no existe, no es de este conductor o ya fue eliminada")


@app.put("/resenas/{id}/destacar")
def destacar(id: str, datos: Destacado):
    r = guardar(lambda: db.resenas.update_one(
        {"_id": oid(id), "conductor.cedula": datos.conductor_cedula, "estado": {"$in": VISIBLES}},
        {"$set": {"estado": "destacada" if datos.destacar else "publicada"}}))
    return exigir(r, "La resena no existe, no es de este conductor o fue eliminada")


@app.get("/conductores/{cedula}/historial")
def rf9_historial_conductor(cedula: str, orden: str = Query("fecha", pattern="^(fecha|calificacion)$")):
    orden_mongo = [("fecha_creacion", -1)] if orden == "fecha" else [("calificacion", -1), ("fecha_creacion", -1)]
    docs = db.resenas.find({"conductor.cedula": cedula}).sort(orden_mongo)
    return a_json([{
        "id": d["_id"], "viaje_id": d["viaje_id"], "pasajero": d["pasajero"]["nombre"],
        "fecha_creacion": d["fecha_creacion"], "calificacion": d["calificacion"],
        "comentario": d["comentario"], "estado": d["estado"],
        "respondida": "respuesta" in d, "respuesta": d.get("respuesta", {}).get("texto"),
    } for d in docs])


# ---------------------------------------------------------------- consultas (mismos pipelines del punto 4)
@app.get("/rfc1")
def rfc1_top_conductores(desde: date, hasta: date, zona: Optional[int] = None):
    """hasta es inclusivo: se toma hasta el final de ese dia (hora de Bogota)."""
    d, h = inicio_dia(desde), inicio_dia(hasta) + timedelta(days=1)
    pipeline = [
        {"$match": {"estado": {"$in": VISIBLES}, "fecha_creacion": {"$gte": d, "$lt": h}}},
        {"$group": {"_id": "$conductor.cedula", "conductor": {"$first": "$conductor.nombre"},
                    "promedio": {"$avg": "$calificacion"}, "total_resenas": {"$sum": 1}}},
        {"$lookup": {"from": "perfiles", "localField": "_id", "foreignField": "_id", "as": "perfil"}},
        {"$unwind": "$perfil"},
    ]
    if zona is not None:
        pipeline.append({"$match": {"perfil.conductor.zona.id": zona}})
    pipeline += [
        {"$sort": {"promedio": -1, "total_resenas": -1, "_id": 1}},
        {"$limit": 10},
        {"$lookup": {"from": "recorridos", "let": {"ced": "$_id"}, "pipeline": [
            {"$match": {"$expr": {"$and": [{"$eq": ["$conductor_cedula", "$$ced"]},
                                           {"$gte": ["$fecha", d]}, {"$lt": ["$fecha", h]}]}}},
            {"$count": "n"}], "as": "viajes"}},
        {"$project": {"_id": 0, "cedula": "$_id", "conductor": 1, "zona": "$perfil.conductor.zona.nombre",
                      "promedio": {"$round": ["$promedio", 2]}, "total_resenas": 1,
                      "viajes_completados": {"$ifNull": [{"$arrayElemAt": ["$viajes.n", 0]}, 0]}}},
    ]
    return a_json(list(db.resenas.aggregate(pipeline)))


@app.get("/rfc2")
def rfc2_evolucion(cedula: str, anio: int = Query(..., ge=2000, le=2100)):
    d, h = datetime(anio, 1, 1, tzinfo=BOGOTA), datetime(anio + 1, 1, 1, tzinfo=BOGOTA)
    meses = list(db.resenas.aggregate([
        {"$match": {"conductor.cedula": cedula, "estado": {"$in": VISIBLES},
                    "fecha_creacion": {"$gte": d, "$lt": h}}},
        {"$group": {"_id": {"$dateToString": {"format": "%Y-%m", "date": "$fecha_creacion",
                                              "timezone": "America/Bogota"}},
                    "promedio": {"$avg": "$calificacion"}, "total_resenas": {"$sum": 1}}},
        {"$sort": {"_id": 1}},
        {"$project": {"_id": 0, "mes": "$_id", "promedio": {"$round": ["$promedio", 2]}, "total_resenas": 1}},
    ]))
    return a_json({"conductor": persona(cedula)["nombre"], "anio": anio, "meses": meses})


@app.get("/rfc3")
def rfc3_comparativo(universidad: int):
    pipeline = [
        {"$match": {"universidad.id": universidad, "conductor.activo": True}},
        {"$lookup": {"from": "resenas", "let": {"ced": "$_id"}, "pipeline": [
            {"$match": {"$expr": {"$eq": ["$conductor.cedula", "$$ced"]}, "estado": {"$in": VISIBLES}}},
            {"$group": {"_id": None, "promedio": {"$avg": "$calificacion"}, "total": {"$sum": 1},
                        "respondidas": {"$sum": {"$cond": [{"$ifNull": ["$respuesta", False]}, 1, 0]}}}}],
            "as": "propias"}},
        {"$lookup": {"from": "perfiles", "let": {"z": "$conductor.zona.id"}, "pipeline": [
            {"$match": {"$expr": {"$eq": ["$conductor.zona.id", "$$z"]}}},
            {"$lookup": {"from": "resenas", "localField": "_id", "foreignField": "conductor.cedula", "as": "r"}},
            {"$unwind": "$r"},
            {"$match": {"r.estado": {"$in": VISIBLES}}},
            {"$group": {"_id": None, "promedio": {"$avg": "$r.calificacion"}}}], "as": "zonal"}},
        {"$set": {"propias": {"$arrayElemAt": ["$propias", 0]},
                  "promedio_zona": {"$arrayElemAt": ["$zonal.promedio", 0]}}},
        {"$project": {"_id": 0, "cedula": "$_id", "conductor": "$nombre", "zona": "$conductor.zona.nombre",
                      "promedio": {"$round": ["$propias.promedio", 2]},
                      "total_resenas": {"$ifNull": ["$propias.total", 0]},
                      "pct_respondidas": {"$cond": [{"$gt": ["$propias.total", 0]}, {"$round": [
                          {"$multiply": [{"$divide": ["$propias.respondidas", "$propias.total"]}, 100]}, 1]}, 0]},
                      "promedio_zona": {"$round": ["$promedio_zona", 2]},
                      "bajo_promedio_zonal": {"$and": [{"$gt": ["$propias.total", 0]},
                                                       {"$lt": ["$propias.promedio", "$promedio_zona"]}]}}},
        {"$sort": {"promedio": -1}},
    ]
    return a_json(list(db.perfiles.aggregate(pipeline)))
