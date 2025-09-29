// Listar todos los clientes activos
db.clientes.find(
  { estado: "ACTIVO" }
).pretty();
