import { Router } from "express";
import * as plataformasControlador from "../controladores/plataformas.controlador";
import { autenticar } from "../middlewares/autenticar";
import { validar } from "../middlewares/validar";
import {
  crearPlataformaEsquema,
  actualizarPlataformaEsquema,
} from "../esquemas/plataformas.esquema";

export const plataformasRutas = Router();

plataformasRutas.get("/", plataformasControlador.listar);
plataformasRutas.get("/:id", plataformasControlador.obtenerPorId);
plataformasRutas.post(
  "/",
  autenticar,
  validar(crearPlataformaEsquema),
  plataformasControlador.crear
);
plataformasRutas.put(
  "/:id",
  autenticar,
  validar(actualizarPlataformaEsquema),
  plataformasControlador.actualizar
);
plataformasRutas.delete("/:id", autenticar, plataformasControlador.eliminar);