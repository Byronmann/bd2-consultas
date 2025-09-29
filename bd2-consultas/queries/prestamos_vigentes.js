// Ver préstamos vigentes
db.prestamos.find(
  { estado: "VIGENTE" }
).pretty();
