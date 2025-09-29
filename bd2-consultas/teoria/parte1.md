a) ¿Qué es una colección basada en consultas y cómo se diferencia de una colección estática?

Una colección basada en consultas es una colección que no guarda datos de forma fija, sino que se alimenta dinámicamente de los resultados de una consulta en la base de datos. Cada vez que se accede, se ejecuta la consulta para mostrar los datos actualizados.
En cambio, una colección estática contiene datos insertados manualmente y no cambia automáticamente: si el dataset se modifica, la colección estática sigue igual hasta que alguien la actualice.

b) Diferencias entre consulta ad-hoc, vista materializada y colección dinámica

Consulta ad-hoc: se ejecuta una sola vez para obtener un resultado puntual (ejemplo: db.clientes.find({estado: "ACTIVO"})). No queda guardada.

Vista materializada: es como una “foto” de los datos al momento de ejecutarse la consulta y se guarda físicamente. Puede actualizarse en intervalos.

Colección dinámica (basada en consultas): se define a partir de una consulta y siempre refleja los cambios más recientes en los datos subyacentes.

c) Ventajas y desventajas de las colecciones basadas en consultas

Ventajas:

Siempre muestran información actualizada.

Reducen la necesidad de refrescar manualmente datos.

Útiles para dashboards y reportes en tiempo real.

Desventajas:    

Consumen más recursos (porque ejecutan la consulta cada vez).

Dependientes de la complejidad de la consulta (puede afectar rendimiento).

Menos control sobre datos “históricos”, ya que siempre cambian.