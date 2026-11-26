import { Router } from "express";
import * as plataformaController from "../controladores/plataformas.controlador";
import { verificarToken } from "../middlewares/autenticar";
import { validarBody } from "../middlewares/validar";
import {
  crearPlataformaEsquema,
  actualizarPlataformaEsquema,
} from "../esquemas/plataformas.esquema";

const router = Router();

router.get("/", plataformaController.listar);
router.get("/:id", plataformaController.obtenerPorId);
router.post(
  "/",
  verificarToken,
  validarBody(crearPlataformaEsquema),
  plataformaController.crear
);
router.put(
  "/:id",
  verificarToken,
  validarBody(actualizarPlataformaEsquema),
  plataformaController.actualizar
);
router.delete("/:id", verificarToken, plataformaController.eliminar);

export default router;