# API REST de Series (`series_api`)

API REST construida con Node.js, TypeScript, Express, PostgreSQL y Prisma ORM.

## Modelo relacional (1:N)

- **Plataforma** (`id`, `nombre`) — *uno*
- **Serie** (`id`, `titulo`, `genero`, `temporadas`, `anio`, `plataformaId`) — *muchos*

Una `Plataforma` puede tener muchas `Serie` (`plataformaId` referencia a `Plataforma.id`).

## Configuración y ejecución

1. Instalar dependencias:
   ```bash
   npm install