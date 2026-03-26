● Conexión a la base de datos

  1. Cadena de conexión — archivo .env

  Ya tienes el archivo creado. Solo edita este valor:

  DATABASE_URL=postgresql://USUARIO:PASSWORD@HOST:PUERTO/NOMBRE_BD?schema=public

  Si usas el docker-compose del proyecto (lo más sencillo), ya está configurado y no necesitas cambiar nada:

  DATABASE_URL=postgresql://postgres:postgres@localhost:5432/habitek_db?schema=public

  ---
  2. Levantar PostgreSQL con Docker

  docker-compose up -d

  Verifica que esté corriendo:

  docker-compose ps

  ---
  3. Comandos Prisma en orden

  # 1. Genera el cliente TypeScript a partir del schema.prisma
  npm run prisma:generate

  # 2. Crea la primera migración y aplica los cambios a la BD
  npm run prisma:migrate:dev -- --name init

  El comando migrate:dev hace tres cosas: genera el SQL de migración, lo ejecuta contra la BD, y regenera el cliente.

  ---
  4. Verificar que todo quedó bien (opcional)

  # Abre Prisma Studio — UI visual para explorar la BD en el navegador
  npm run prisma:studio

  ---
  Flujo para cambios futuros al schema

  Cada vez que modifiques prisma/schema.prisma:

  npm run prisma:migrate:dev -- --name nombre_descriptivo_del_cambio

  Esto genera un nuevo archivo en prisma/migrations/ con el SQL del diff y lo aplica.

  ---
  Resumen de archivos relevantes

  ┌──────────────────────┬─────────────────────────────────────────────────────┐
  │       Archivo        │                      Propósito                      │
  ├──────────────────────┼─────────────────────────────────────────────────────┤
  │ .env                 │ Cadena de conexión (nunca al repo)                  │
  ├──────────────────────┼─────────────────────────────────────────────────────┤
  │ .env.example         │ Plantilla para el equipo (sí al repo)               │
  ├──────────────────────┼─────────────────────────────────────────────────────┤
  │ prisma/schema.prisma │ Definición del modelo de datos                      │
  ├──────────────────────┼─────────────────────────────────────────────────────┤
  │ prisma/migrations/   │ Historial de cambios SQL (generado automáticamente) │
  └──────────────────────┴─────────────────────────────────────────────────────┘
