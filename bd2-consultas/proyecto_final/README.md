Colección basada en consultas (vista pedidosUltimos30)

Siempre actualizada sin cron ni jobs: usa $$NOW y calcula “hoy − 30 días” en cada lectura.

Centraliza la lógica del filtro y evita duplicarla en la app.

Se beneficia de índices en la colección base (fecha, estado+fecha), acelerando el $match.

¿Qué pasaría si solo usamos consultas ad-hoc?

Cada módulo tendría que reescribir la condición de ventana de 30 días → riesgo de inconsistencias.

Mayor acoplamiento a la app: si cambia el criterio, hay que desplegar código en varios lugares.

Más fácil cometer errores de borde (TZ, inclusividad, cómputo de fechas).

Aunque los ad-hoc pueden usar índices, pierdes el punto único de verdad y la reutilización que da la vista.