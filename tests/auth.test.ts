import { describe, it, expect, beforeAll, afterAll } from "vitest";
import request from "supertest";
import app from "../src/app";
import { prisma } from "../src/config/prisma";

describe("API REST de Series y Plataformas", () => {
  let token = "";
  let plataformaId = 0;
  let serieId = 0;

  beforeAll(async () => {
    await prisma.serie.deleteMany();
    await prisma.plataforma.deleteMany();
    await prisma.usuario.deleteMany();
  });

  afterAll(async () => {
    await prisma.$disconnect();
  });

  it("1. Debe registrar un usuario y devolver 201", async () => {
    const res = await request(app).post("/api/auth/registro").send({
      email: "test@series.com",
      password: "password123",
    });

    expect(res.status).toBe(201);
    expect(res.body.email).toBe("test@series.com");
  });

  it("2. Debe iniciar sesión y devolver un token JWT", async () => {
    const res = await request(app).post("/api/auth/login").send({
      email: "test@series.com",
      password: "password123",
    });

    expect(res.status).toBe(200);
    expect(res.body.token).toBeDefined();
    token = res.body.token;
  });

  it("3. Debe rechazar crear una plataforma sin token JWT (401)", async () => {
    const res = await request(app)
      .post("/api/plataformas")
      .send({ nombre: "Netflix" });

    expect(res.status).toBe(401);
  });

  it("4. Debe validar datos de entrada con Zod y devolver 400 si son inválidos", async () => {
    const res = await request(app)
      .post("/api/plataformas")
      .set("Authorization", `Bearer ${token}`)
      .send({ nombre: "A" });

    expect(res.status).toBe(400);
  });

  it("5. Debe crear una plataforma con token válido (201)", async () => {
    const res = await request(app)
      .post("/api/plataformas")
      .set("Authorization", `Bearer ${token}`)
      .send({ nombre: "HBO Max" });

    expect(res.status).toBe(201);
    expect(res.body.nombre).toBe("HBO Max");
    plataformaId = res.body.id;
  });

  it("6. Debe crear una serie asociada a la plataforma y filtrar/paginar en GET", async () => {
    const crearRes = await request(app)
      .post("/api/series")
      .set("Authorization", `Bearer ${token}`)
      .send({
        titulo: "The Last of Us",
        genero: "Drama",
        temporadas: 2,
        anio: 2023,
        plataformaId,
      });

    expect(crearRes.status).toBe(201);
    serieId = crearRes.body.id;

    const listarRes = await request(app).get(
      "/api/series?genero=Drama&page=1&limit=5"
    );

    expect(listarRes.status).toBe(200);
    expect(listarRes.body.datos).toHaveLength(1);
    expect(listarRes.body.paginacion.total).toBe(1);
  });

  it("7. Debe actualizar y eliminar una serie con token válido", async () => {
    const putRes = await request(app)
      .put(`/api/series/${serieId}`)
      .set("Authorization", `Bearer ${token}`)
      .send({ temporadas: 3 });

    expect(putRes.status).toBe(200);
    expect(putRes.body.temporadas).toBe(3);

    const delRes = await request(app)
      .delete(`/api/series/${serieId}`)
      .set("Authorization", `Bearer ${token}`);

    expect(delRes.status).toBe(204);
  });
});