import { Request, Response, NextFunction } from "express";
import { ZodSchema } from "zod";

export function validar(esquema: ZodSchema) {
  return (req: Request, _res: Response, next: NextFunction) => {
    const resultado = esquema.safeParse(req.body);
    if (!resultado.success) {
      return next(resultado.error);
    }
    req.body = resultado.data;
    return next();
  };
}