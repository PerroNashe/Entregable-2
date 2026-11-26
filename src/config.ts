import "dotenv/config";

if (!process.env.DATABASE_URL) {
  throw new Error("Falta DATABASE_URL en las variables de entorno");
}

if (!process.env.JWT_SECRET) {
  throw new Error("Falta JWT_SECRET en las variables de entorno");
}

export const config = {
  port: Number(process.env.PORT) || 3000,
  databaseUrl: process.env.DATABASE_URL,
  jwtSecret: process.env.JWT_SECRET,
};