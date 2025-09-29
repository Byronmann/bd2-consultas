db.clientes.find(
  { pais: "México", edad: { $gt: 25 } }
).pretty();
