cat > README.md << 'EOF'
# Colecciones basadas en consultas (MongoDB + Docker)

## Levantar el entorno
1. cd docker
2. docker compose up -d
3. Abrir http://localhost:8081 (Mongo Express)

## Base de datos
- DB: `parcial_bd2`
- Insertar clientes: `load("/insert_clientes.js")`
- Vistas:
  - `clientesVIP` (promedio compras > 500) → `colecciones/clientesVIP_view.js`
  - `pedidosActivos` (estado pendiente/enviado) → `colecciones/pedidosActivos_view.js`
  - `pedidosUltimos30` (últimos 30 días) → `proyecto_final/pedidosUltimos30_view.js`

## Índices
Ver `proyecto_final/indices_pedidos.js`.

## Video
Ver https://www.youtube.com/watch?v=NUyVHes3bxM.
EOF

git add README.md
git commit -m "README con instrucciones de ejecución"
git push
