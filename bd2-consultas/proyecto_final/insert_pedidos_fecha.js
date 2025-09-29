db.pedidos.insertMany([
  { cliente: "Ana",     estado: "pendiente", total: 300, fecha: new Date("2025-09-15") },
  { cliente: "Carlos",  estado: "enviado",   total: 750, fecha: new Date("2025-09-20") },
  { cliente: "Lucía",   estado: "entregado", total: 500, fecha: new Date("2025-08-10") }, // fuera de 30 días
  { cliente: "Pedro",   estado: "pendiente", total: 1200, fecha: new Date("2025-09-25") },
  { cliente: "María",   estado: "cancelado", total: 250, fecha: new Date("2025-09-05") }
]);
