import { Router } from "express";
import * as seriesControlador from "../controladores/series.controlador";
import { autenticar } from "../middlewares/autenticar";
import { validar } from "../middlewares/validar";
import { crearSerieEsquema, actualizarSerieEsquema } from "../esquemas/series.esquema";

export const seriesRutas = Router();

seriesRutas.get("/", seriesControlador.listar);
seriesRutas.get("/:id", seriesControlador.obtenerPorId);
seriesRutas.post("/", autenticar, validar(crearSerieEsquema), seriesControlador.crear);
seriesRutas.put("/:id", autenticar, validar(actualizarSerieEsquema), seriesControlador.actualizar);
seriesRutas.delete("/:id", autenticar, seriesControlador.eliminar);