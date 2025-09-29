// 1) Índice por fecha (consulta por rangos + orden reciente)
db.pedidos.createIndex({ fecha: -1 }, { name: "idx_fecha_desc" });

// 2) Compuesto: estado + fecha (muy útil para 'pedidosActivos' recientes)
db.pedidos.createIndex({ estado: 1, fecha: -1 }, { name: "idx_estado_fecha" });

// 3) Compuesto: cliente + fecha (consultas por cliente en ventana de tiempo)
db.pedidos.createIndex({ cliente: 1, fecha: -1 }, { name: "idx_cliente_fecha" });

// 4) (Opcional) Índice parcial solo para estados activos
db.pedidos.createIndex(
  { fecha: -1 },
  {
    name: "idx_fecha_activos_parcial",
    partialFilterExpression: { estado: { $in: ["pendiente", "enviado"] } }
  }
);
