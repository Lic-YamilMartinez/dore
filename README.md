# DOREYA Ecommerce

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

## Catálogo conectado y gestión local

Tras esta actualización ejecutar `npm install` para actualizar package-lock.json (pg y @types/pg). Confirmar el lockfile antes de usar npm ci.

Configurar DORE_ADMIN_PASSWORD (mínimo 16 caracteres) y DORE_SESSION_SECRET (mínimo 32 caracteres aleatorios) en .env sin compartirlos. Ejecutar el servidor local con `npm run dev -- --hostname 127.0.0.1`. Abrir http://127.0.0.1:3000/admin/productos y http://127.0.0.1:3000/catalogo. La simulación anterior permanece en /demo.

Se usa pg directamente como primera capa de acceso, sin Prisma por ahora. El panel local tiene sesión firmada, cookie HttpOnly y control de origen; aún requiere endurecimiento y auditoría antes de producción (HTTPS, cookie Secure, rate limiting distribuido, gestión de usuarios, roles, revocación). No publicar ni guardar datos de clientes reales. El ABM gestiona una variante inicial por producto; despublicar en lugar de borrar. El stock se registra en movimientos. Las compras conectadas y fotografías están pendientes.

## Portada editorial DOREYA

La portada / utiliza las fotos reales suministradas por la marca, en public/doreya-media/. Las fotografías aprobadas para difusión pública pueden versionarse en Git. Si aún no están en el repositorio, extraer el paquete de imágenes desde la raíz del proyecto y agregar únicamente public/doreya-media/ al commit. No agregar .env ni otros archivos privados. La portada presenta nombres provisionales sin precios ni stock inventados. /catalogo conserva el catálogo conectado a PostgreSQL; /demo conserva el carrito simulado. No publicar aún. Logo y tipografías son provisionales. Las imágenes faltantes muestran un mensaje de respaldo. Los datos del catálogo y las fotos editoriales aún no se vinculan por SKU.

## Premium storefront v2
Home con navegación por categorías, búsqueda, galería de cuatro posiciones y fichas /pieza/[slug]. Usa únicamente los 11 WebP ya versionados, sin inventar fotografías ni precios. Las posiciones vacías se deshabilitan hasta tener imágenes aprobadas. Las fichas son editoriales, todavía separadas del catálogo conectado /catalogo. Tipografías Bodoni Moda y Manrope declaradas con fallback local; los archivos de fuente no están incorporados. Validar lint, build y navegador antes de integrar.

## Premium storefront v3 — campañas
Carrusel de tres campañas con fotos originales versionadas, intervalo de 7 segundos, pausa explícita y por foco/hover, desactivación por preferencias de movimiento reducido y pestaña oculta. Cambiar de campaña manualmente pausa la rotación. Sweet Heart: datos comerciales aportados por Tamara, Gs. 130.000, acero 316L, piedras Swarovski, solo cadena. Datos editoriales independientes de PostgreSQL; precio y disponibilidad deberán sincronizarse antes de habilitar compras. No se incluyen nuevos archivos de DORCA: revisar fidelidad y transferir los originales aprobados antes de incorporarlos. Mantener las fotos reales como referencia de escala. Pruebas locales pendientes.
