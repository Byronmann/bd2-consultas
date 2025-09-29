db.clientes.aggregate([
  {
    $project: {
      nombre: 1,
      promedioCompras: { $avg: "$compras" }
    }
  }
]);
