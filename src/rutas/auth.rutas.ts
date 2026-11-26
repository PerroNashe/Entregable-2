import { Router } from "express";
import * as authControlador from "../controladores/auth.controlador";
import { validar } from "../middlewares/validar";
import { credencialEsquema } from "../esquemas/auth.esquema";

export const authRutas = Router();

authRutas.post("/registro", validar(credencialEsquema), authControlador.registro);
authRutas.post("/login", validar(credencialEsquema), authControlador.login);