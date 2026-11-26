import { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";

export interface AuthRequest extends Request {
  usuario?: { id: number; email: string };
}

export const verificarToken = (
  req: AuthRequest,
  res: Response,
  next: NextFunction
): void => {
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    res.status(401).json({ error: "Token no proporcionado o formato inválido" });
    return;
  }

  const token = authHeader.split(" ")[1];

  try {
    const secreto = process.env.JWT_SECRET || "clave_secreta_fallback";
    const decoded = jwt.verify(token, secreto) as { id: number; email: string };
    req.usuario = decoded;
    next();
  } catch {
    res.status(401).json({ error: "Token inválido o expirado" });
  }
};