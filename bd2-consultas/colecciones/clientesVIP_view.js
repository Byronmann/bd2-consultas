// Vista: clientesVIP = clientes cuyo promedio de compras > 500
db.createView(
  "clientesVIP",   // nombre de la vista
  "clientes",      // colección origen
  [
    {
      $project: {
        nombre: 1,
        pais: 1,
        edad: 1,
        promedioCompras: { $avg: "$compras" }
      }
    },
    {
      $match: { promedioCompras: { $gt: 500 } }
    }
  ]
);
