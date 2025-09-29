// Ver pagos de un préstamo específico
db.pagos.find(
  { id_prestamo: 1 }
).pretty();
