# API REST de Series (`series_api`)

API REST construida con Node.js, TypeScript, Express, PostgreSQL y Prisma ORM.

##¿ Modelo relacional

**Plataforma** (`id`, `nombre`) — *1:N con Serie*
**Serie** (`id`, `titulo`, `genero`, `temporadas`, `anio`, `plataformaId`) — *pertenece a una Plataforma*
**Usuario** (`id`, `email`, `password`, `createdAt`) — *autenticación JWT*

## Variables de entorno

Copia `.env.example` a `.env` y configura:

```env
PORT=3000
DATABASE_URL="postgresql://usuario:password@localhost:5432/series_db?schema=public"
JWT_SECRET="tu_secreto_jwt"