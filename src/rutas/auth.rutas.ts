import { Router } from "express";
import * as authController from "../controladores/auth.controlador";
import { validarBody } from "../middlewares/validar";
import { authSchema } from "../esquemas/auth.esquema";

const router = Router();

router.post("/registro", validarBody(authSchema), authController.registro);
router.post("/login", validarBody(authSchema), authController.login);

export default router;