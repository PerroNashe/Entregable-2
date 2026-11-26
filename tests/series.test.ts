import { describe, it, expect, beforeAll, afterAll } from "vitest";
import request from "supertest";
import { app } from "../src/app";
import { prisma } from "../src/db";

let token = "";
let plataformaId = 0;
let serieId = 0;
const emailTest = `test_series_${Date.now()}@correo.com`;
const nombrePlataforma = `PlataformaTest_${Date.now()}`;

describe("Plataformas y Series (CRUD, Auth, Validación, Filtros y Paginación)", () => {
  beforeAll(async () => {
    await request(app)
      .post("/api/auth/registro")
      .send({ email: emailTest, password: "password123" });

    const loginRes = await request(app)
      .post("/api/auth/login")
      .send({ email: emailTest, password: "password123" });

    token = loginRes.body.token;

    const platRes = await request(app)
      .post("/api/plataformas")
      .set("Authorization", `Bearer ${token}`)
      .send({ nombre: nombrePlataforma });

    plataformaId = platRes.body.id;
  });

  afterAll(async () => {
    if (plataformaId) {
      await prisma.plataforma.deleteMany({ where: { id: plataformaId } });
    }
    await prisma.usuario.deleteMany({ where: { email: emailTest } });
    await prisma.$disconnect();
  });

  it("4. Bloquea crear una serie sin token JWT (401)", async () => {
    const res = await request(app).post("/api/series").send({
      titulo: "Dark",
      genero: "Ciencia Ficción",
      temporadas: 3,
      anio: 2017,
      plataformaId,
    });

    expect(res.status).toBe(401);
  });

  it("5. Crea una serie válida con token y la filtra/pagina en GET", async () => {
    const crearRes = await request(app)
      .post("/api/series")
      .set("Authorization", `Bearer ${token}`)
      .send({
        titulo: "Dark",
        genero: "Ciencia Ficción",
        temporadas: 3,
        anio: 2017,
        plataformaId,
      });

    expect(crearRes.status).toBe(201);
    serieId = crearRes.body.id;

    const listRes = await request(app).get(
      `/api/series?pagina=1&limite=5&plataformaId=${plataformaId}`
    );

    expect(listRes.status).toBe(200);
    expect(Array.isArray(listRes.body.datos)).toBe(true);
    expect(listRes.body.datos.some((s: { id: number }) => s.id === serieId)).toBe(true);
  });

  it("6. Actualiza y elimina la serie creada", async () => {
    const updRes = await request(app)
      .put(`/api/series/${serieId}`)
      .set("Authorization", `Bearer ${token}`)
      .send({ temporadas: 4 });

    expect(updRes.status).toBe(200);
    expect(updRes.body.temporadas).toBe(4);

    const delRes = await request(app)
      .delete(`/api/series/${serieId}`)
      .set("Authorization", `Bearer ${token}`);

    expect(delRes.status).toBe(204);
  });
});