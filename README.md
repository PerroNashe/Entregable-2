
# API REST de Series (`series_api`)

API REST construida con Node.js, TypeScript, Express, PostgreSQL y Prisma ORM.

## Modelo relacional (1:N)

- **Plataforma** (`id`, `nombre`) — *uno*
- **Serie** (`id`, `titulo`, `genero`, `temporadas`, `anio`, `plataformaId`) — *muchos*
- **Usuario** (`id`, `email`, `password`, `createdAt`) — *autenticación JWT*

Una `Plataforma` puede tener muchas `Serie` (`plataformaId` referencia a `Plataforma.id`).

## Configuración y ejecución

1. Instalar dependencias:
   ```bash
   npm install
   ```

2. Crear el archivo `.env` a partir de `.env.example` y configurar las variables de entorno:
   ```bash
   cp .env.example .env
   ```

3. Ejecutar las migraciones de Prisma y generar el cliente:
   ```bash
   npx prisma migrate dev --name init
   npx prisma generate
   ```

4. Levantar el servidor en modo desarrollo:
   ```bash
   npm run dev
   ```

5. Ejecutar los tests automatizados:
   ```bash
   npm test
   ```

## Endpoints

### Autenticación (`/api/auth`)

- `POST /api/auth/registro` — Registra un nuevo usuario (`email`, `password`).
- `POST /api/auth/login` — Inicia sesión y devuelve un token `JWT`.

### Plataformas (`/api/plataformas`)

- `GET /api/plataformas` — Lista todas las plataformas con sus series asociadas.
- `GET /api/plataformas/:id` — Obtiene una plataforma por su ID.
- `POST /api/plataformas` *(requiere JWT)* — Crea una nueva plataforma (`nombre`).
- `PUT /api/plataformas/:id` *(requiere JWT)* — Actualiza una plataforma existente.
- `DELETE /api/plataformas/:id` *(requiere JWT)* — Elimina una plataforma.

### Series (`/api/series`)

- `GET /api/series` — Lista las series con soporte para paginación (`?page=1&limit=10`) y filtros (`?genero=Drama&titulo=Dark&plataformaId=1`).
- `GET /api/series/:id` — Obtiene una serie por su ID junto con su plataforma.
- `POST /api/series` *(requiere JWT)* — Crea una nueva serie (`titulo`, `genero`, `temporadas`, `anio`, `plataformaId`).
- `PUT /api/series/:id` *(requiere JWT)* — Actualiza una serie existente.
- `DELETE /api/series/:id` *(requiere JWT)* — Elimina una serie.