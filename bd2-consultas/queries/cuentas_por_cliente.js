// Buscar cuentas por DPI del cliente
db.cuentas.find(
  { dpi_cliente: "1234567890101" }
).pretty();
