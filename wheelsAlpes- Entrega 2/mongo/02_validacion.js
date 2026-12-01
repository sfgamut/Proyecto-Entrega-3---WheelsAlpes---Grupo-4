// Wheels Alpes - Entrega 3 - Punto 1d: esquemas de validacion
// Uso (despues de 01, en la misma base): pegar todo este archivo en el shell de Compass.
// Si el usuario no tiene permiso de collMod, recrea la coleccion SOLO si esta vacia.
// Los mismos validadores estan en esquemas/*.schema.json (para pegar en Compass > Validation).
{
const base = db;
print("Base en uso: " + base.getName());

const validadores = {
  "perfiles": {
    "$jsonSchema": {
      "bsonType": "object",
      "required": [
        "_id",
        "nombre",
        "universidad"
      ],
      "additionalProperties": false,
      "properties": {
        "_id": {
          "bsonType": "string",
          "minLength": 1,
          "maxLength": 20,
          "description": "cedula en Oracle (estudiantes.cedula)"
        },
        "nombre": {
          "bsonType": "string",
          "minLength": 1,
          "maxLength": 200
        },
        "universidad": {
          "bsonType": "object",
          "required": [
            "id",
            "nombre"
          ],
          "additionalProperties": false,
          "properties": {
            "id": {
              "bsonType": [
                "int",
                "long"
              ]
            },
            "nombre": {
              "bsonType": "string",
              "minLength": 1,
              "maxLength": 200
            }
          }
        },
        "conductor": {
          "bsonType": "object",
          "required": [
            "activo",
            "zona"
          ],
          "additionalProperties": false,
          "properties": {
            "activo": {
              "bsonType": "bool"
            },
            "zona": {
              "bsonType": "object",
              "required": [
                "id",
                "nombre"
              ],
              "additionalProperties": false,
              "properties": {
                "id": {
                  "bsonType": [
                    "int",
                    "long"
                  ]
                },
                "nombre": {
                  "bsonType": "string",
                  "minLength": 1,
                  "maxLength": 200
                }
              }
            }
          }
        }
      }
    }
  },
  "recorridos": {
    "$jsonSchema": {
      "bsonType": "object",
      "required": [
        "_id",
        "conductor_cedula",
        "vehiculo_placa",
        "pasajeros",
        "fecha"
      ],
      "additionalProperties": false,
      "properties": {
        "_id": {
          "bsonType": [
            "int",
            "long"
          ],
          "minimum": 1,
          "description": "id en Oracle (viajes.id)"
        },
        "conductor_cedula": {
          "bsonType": "string",
          "minLength": 1,
          "maxLength": 20,
          "description": "cedula en Oracle (estudiantes.cedula)"
        },
        "vehiculo_placa": {
          "bsonType": "string",
          "minLength": 1,
          "maxLength": 10
        },
        "pasajeros": {
          "bsonType": "array",
          "minItems": 1,
          "maxItems": 10,
          "uniqueItems": true,
          "items": {
            "bsonType": "string",
            "minLength": 1,
            "maxLength": 20,
            "description": "cedula en Oracle (estudiantes.cedula)"
          }
        },
        "fecha": {
          "bsonType": "date"
        }
      }
    }
  },
  "resenas": {
    "$and": [
      {
        "$jsonSchema": {
          "bsonType": "object",
          "required": [
            "viaje_id",
            "conductor",
            "pasajero",
            "calificacion",
            "comentario",
            "estado",
            "votos_utiles",
            "fecha_creacion"
          ],
          "additionalProperties": false,
          "properties": {
            "_id": {
              "bsonType": "objectId"
            },
            "viaje_id": {
              "bsonType": [
                "int",
                "long"
              ],
              "minimum": 1,
              "description": "id en Oracle (viajes.id)"
            },
            "conductor": {
              "bsonType": "object",
              "required": [
                "cedula",
                "nombre"
              ],
              "additionalProperties": false,
              "properties": {
                "cedula": {
                  "bsonType": "string",
                  "minLength": 1,
                  "maxLength": 20,
                  "description": "cedula en Oracle (estudiantes.cedula)"
                },
                "nombre": {
                  "bsonType": "string",
                  "minLength": 1,
                  "maxLength": 200
                }
              }
            },
            "pasajero": {
              "bsonType": "object",
              "required": [
                "cedula",
                "nombre"
              ],
              "additionalProperties": false,
              "properties": {
                "cedula": {
                  "bsonType": "string",
                  "minLength": 1,
                  "maxLength": 20,
                  "description": "cedula en Oracle (estudiantes.cedula)"
                },
                "nombre": {
                  "bsonType": "string",
                  "minLength": 1,
                  "maxLength": 200
                }
              }
            },
            "calificacion": {
              "bsonType": "int",
              "minimum": 1,
              "maximum": 5,
              "description": "entero de 1 a 5"
            },
            "comentario": {
              "bsonType": "string",
              "minLength": 1,
              "maxLength": 1000
            },
            "estado": {
              "enum": [
                "publicada",
                "destacada",
                "eliminada"
              ]
            },
            "votos_utiles": {
              "bsonType": "int",
              "minimum": 0
            },
            "fecha_creacion": {
              "bsonType": "date"
            },
            "fecha_edicion": {
              "bsonType": "date"
            },
            "respuesta": {
              "bsonType": "object",
              "required": [
                "texto",
                "fecha_creacion"
              ],
              "additionalProperties": false,
              "properties": {
                "texto": {
                  "bsonType": "string",
                  "minLength": 1,
                  "maxLength": 1000
                },
                "fecha_creacion": {
                  "bsonType": "date"
                },
                "fecha_edicion": {
                  "bsonType": "date"
                }
              }
            },
            "eliminacion": {
              "bsonType": "object",
              "required": [
                "por",
                "fecha"
              ],
              "additionalProperties": false,
              "properties": {
                "por": {
                  "enum": [
                    "pasajero",
                    "conductor"
                  ]
                },
                "fecha": {
                  "bsonType": "date"
                },
                "motivo": {
                  "bsonType": "string",
                  "minLength": 1,
                  "maxLength": 300
                }
              }
            }
          }
        }
      },
      {
        "$or": [
          {
            "estado": "eliminada",
            "eliminacion": {
              "$exists": true
            }
          },
          {
            "estado": {
              "$in": [
                "publicada",
                "destacada"
              ]
            },
            "eliminacion": {
              "$exists": false
            }
          }
        ]
      }
    ]
  },
  "calificaciones": {
    "$jsonSchema": {
      "bsonType": "object",
      "required": [
        "viaje_id",
        "conductor",
        "pasajero",
        "puntuacion",
        "fecha_creacion"
      ],
      "additionalProperties": false,
      "properties": {
        "_id": {
          "bsonType": "objectId"
        },
        "viaje_id": {
          "bsonType": [
            "int",
            "long"
          ],
          "minimum": 1,
          "description": "id en Oracle (viajes.id)"
        },
        "conductor": {
          "bsonType": "object",
          "required": [
            "cedula",
            "nombre"
          ],
          "additionalProperties": false,
          "properties": {
            "cedula": {
              "bsonType": "string",
              "minLength": 1,
              "maxLength": 20,
              "description": "cedula en Oracle (estudiantes.cedula)"
            },
            "nombre": {
              "bsonType": "string",
              "minLength": 1,
              "maxLength": 200
            }
          }
        },
        "pasajero": {
          "bsonType": "object",
          "required": [
            "cedula",
            "nombre"
          ],
          "additionalProperties": false,
          "properties": {
            "cedula": {
              "bsonType": "string",
              "minLength": 1,
              "maxLength": 20,
              "description": "cedula en Oracle (estudiantes.cedula)"
            },
            "nombre": {
              "bsonType": "string",
              "minLength": 1,
              "maxLength": 200
            }
          }
        },
        "puntuacion": {
          "bsonType": "int",
          "minimum": 1,
          "maximum": 5,
          "description": "entero de 1 a 5"
        },
        "comentario": {
          "bsonType": "string",
          "minLength": 1,
          "maxLength": 280
        },
        "fecha_creacion": {
          "bsonType": "date"
        }
      }
    }
  }
};

for (const [coleccion, validador] of Object.entries(validadores)) {
  const opciones = { validator: validador, validationLevel: "strict", validationAction: "error" };
  try {
    base.runCommand(Object.assign({ collMod: coleccion }, opciones));
    print(coleccion + ": validador aplicado");
  } catch (e) {
    const sinPermiso = e.code === 13 || e.codeName === "Unauthorized";
    if (!sinPermiso) throw e;
    const c = base.getCollection(coleccion);
    if (c.countDocuments() > 0) {
      print(coleccion + ": SIN PERMISO de collMod y tiene datos. No se toco.");
      continue;
    }
    const indices = c.getIndexes().filter(i => i.name !== "_id_");
    c.drop();
    base.createCollection(coleccion, opciones);
    for (const i of indices) {
      base.getCollection(coleccion).createIndex(i.key, { name: i.name, unique: i.unique === true });
    }
    print(coleccion + ": recreada vacia con validador e indices");
  }
}
}
