import { Request, Response } from "express";
import * as authService from "../servicios/auth.servicio";

export const registro = async (req: Request, res: Response): Promise<void> => {
  try {
    const { email, password } = req.body;
    const usuario = await authService.registrarUsuario(email, password);
    res.status(201).json(usuario);
  } catch (error: unknown) {
    if (error instanceof Error && error.message === "EMAIL_EN_USO") {
      res.status(409).json({ error: "El email ya está registrado" });
      return;
    }
    res.status(500).json({ error: "Error al registrar usuario" });
  }
};

export const login = async (req: Request, res: Response): Promise<void> => {
  try {
    const { email, password } = req.body;
    const resultado = await authService.loginUsuario(email, password);
    res.json(resultado);
  } catch (error: unknown) {
    if (error instanceof Error && error.message === "CREDENCIALES_INVALIDAS") {
      res.status(401).json({ error: "Credenciales inválidas" });
      return;
    }
    res.status(500).json({ error: "Error al iniciar sesión" });
  }
};