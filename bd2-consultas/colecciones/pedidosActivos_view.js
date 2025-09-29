// Vista: pedidosActivos = pedidos con estado pendiente o enviado
db.createView(
  "pedidosActivos",
  "pedidos",    // aquí usamos una colección pedidos que tú llenas
  [
    {
      $match: { estado: { $in: ["pendiente", "enviado"] } }
    }
  ]
);
