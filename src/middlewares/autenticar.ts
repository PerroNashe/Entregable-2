import { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";
import { config } from "../config";
import { ErrorHttp } from "../errores";

export interface UsuarioToken {
  userId: number;
  email: string;
}

declare global {
  namespace Express {
    interface Request {
      usuario?: UsuarioToken;
    }
  }
}

export function autenticar(req: Request, _res: Response, next: NextFunction) {
  const cabecera = req.headers.authorization;
  if (!cabecera || !cabecera.startsWith("Bearer ")) {
    return next(new ErrorHttp(401, "Token no proporcionado"));
  }

  const token = cabecera.split(" ")[1];
  try {
    const payload = jwt.verify(token, config.jwtSecret) as UsuarioToken;
    req.usuario = { userId: payload.userId, email: payload.email };
    return next();
  } catch {
    return next(new ErrorHttp(401, "Token inválido o expirado"));
  }
}