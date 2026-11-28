# DORÉ Ecommerce

Tienda propia de semijoyas en Paraguay. Next.js, React, TypeScript y CSS nativo.

## Desarrollo

```bash
npm ci
npm run lint
node --test tests/commerce.test.mjs
npm run build
npm run dev
```

- Tienda: http://localhost:3000
- Panel de demostración: http://localhost:3000/admin

La tienda y el panel de esta rama son una **simulación**, con datos ficticios en localStorage del mismo navegador. El checkout no solicita datos personales, no cobra ni crea pedidos reales. El panel no tiene autenticación y no debe utilizarse para datos reales. No publicar todavía.

## PostgreSQL local (estructura preparada, no conectada a Next.js)

Requiere Docker Compose y OpenSSL. Desde la raíz del repositorio, si no existe .env:

```bash
test -f .env || (umask 077; printf 'DORE_DB_PASSWORD=%s\n' "$(openssl rand -hex 24)" > .env)
docker compose up -d db
docker compose ps
docker compose exec db psql -U dore -d dore -c "SELECT tablename FROM pg_tables WHERE schemaname = 'public' ORDER BY tablename;"
docker compose exec db psql -U dore -d dore -c 'SELECT * FROM store_settings;'
```

PostgreSQL 17 expuesto solo en 127.0.0.1:5435 (puerto configurable con DORE_DB_PORT en .env; el puerto interno sigue siendo 5432); la contraseña local está en .env (ignorado por Git). El volumen conserva los datos. Los scripts db/init se ejecutan automáticamente solo cuando el volumen está vacío. No borrar el volumen para aplicar futuras migraciones.

El esquema incorpora categorías, productos, variantes, imágenes, clientes, pedidos, líneas, pagos, movimientos de inventario y parámetros comerciales. Los importes se guardan como enteros PYG; los costos y precios del pedido se conservan históricamente en sus líneas. El mínimo de compra y el margen objetivo se inicializan en Gs. 100.000 y 55%.

## Pendiente antes de producción

- Instalar y fijar Prisma con un archivo de bloqueo actualizado, conectar PostgreSQL y definir estrategia de migraciones.
- Implementar autenticación/autorización de administración y validación de API en servidor.
- Implementar transacciones de pedido: consultar precio y stock en servidor, validar mínimo, bloquear variantes, registrar líneas y movimientos, evitar pedidos duplicados y manejar cancelaciones.
- Sustituir el catálogo de demostración y las imágenes provisionales por datos y fotos reales.
- Configurar entrega, pagos, privacidad, políticas, seguridad, SEO y pruebas integrales. Retirar la simulación pública antes del lanzamiento.
