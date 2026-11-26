import { Request, Response, NextFunction } from "express";
import * as authServicio from "../servicios/auth.servicio";

export async function registro(req: Request, res: Response, next: NextFunction) {
  try {
    const { email, password } = req.body;
    const usuario = await authServicio.registrarUsuario(email, password);
    return res.status(201).json({ usuario });
  } catch (err) {
    return next(err);
  }
}

export async function login(req: Request, res: Response, next: NextFunction) {
  try {
    const { email, password } = req.body;
    const resultado = await authServicio.iniciarSesion(email, password);
    return res.status(200).json(resultado);
  } catch (err) {
    return next(err);
  }
}