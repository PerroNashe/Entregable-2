import { Router } from "express";
import * as serieController from "../controladores/series.controlador";
import { verificarToken } from "../middlewares/autenticar";
import { validarBody } from "../middlewares/validar";
import { crearSerieSchema, actualizarSerieSchema } from "../esquemas/series.esquema";

const router = Router();

router.get("/", serieController.listar);
router.get("/:id", serieController.obtenerPorId);
router.post(
  "/",
  verificarToken,
  validarBody(crearSerieSchema),
  serieController.crear
);
router.put(
  "/:id",
  verificarToken,
  validarBody(actualizarSerieSchema),
  serieController.actualizar
);
router.delete("/:id", verificarToken, serieController.eliminar);

export default router;