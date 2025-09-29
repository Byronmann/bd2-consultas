// Vista dinámica: pedidos de los últimos 30 días (siempre actualizada)
db.createView(
  "pedidosUltimos30",
  "pedidos",
  [
    {
      // Usa $$NOW y $dateSubtract para calcular hoy - 30 días en tiempo de ejecución
      $match: {
        $expr: {
          $gte: [
            "$fecha",
            { $dateSubtract: { startDate: "$$NOW", unit: "day", amount: 30 } }
          ]
        }
      }
    },
    { $sort: { fecha: -1 } },               // más recientes primero
    { $project: { _id: 0, cliente: 1, estado: 1, total: 1, fecha: 1 } }
  ]
);
    