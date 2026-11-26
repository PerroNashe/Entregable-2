import { describe, it, expect, beforeAll, afterAll } from "vitest";
import request from "supertest";
import { app } from "../src/app";
import { prisma } from "../src/db";

const emailPrueba = `test_auth_${Date.now()}@correo.com`;
const passwordPrueba = "123456";

describe("Autenticación JWT", () => {
  afterAll(async () => {
    await prisma.usuario.deleteMany({ where: { email: emailPrueba } });
    await prisma.$disconnect();
  });

  it("1. Registra un usuario nuevo", async () => {
    const res = await request(app)
      .post("/api/auth/registro")
      .send({ email: emailPrueba, password: passwordPrueba });

    expect(res.status).toBe(201);
    expect(res.body.usuario.email).toBe(emailPrueba);
  });

  it("2. Inicia sesión y devuelve un token JWT", async () => {
    const res = await request(app)
      .post("/api/auth/login")
      .send({ email: emailPrueba, password: passwordPrueba });

    expect(res.status).toBe(200);
    expect(typeof res.body.token).toBe("string");
  });

  it("3. Rechaza login con contraseña incorrecta (401)", async () => {
    const res = await request(app)
      .post("/api/auth/login")
      .send({ email: emailPrueba, password: "malapassword" });

    expect(res.status).toBe(401);
  });
});