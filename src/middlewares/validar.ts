import { Request, Response, NextFunction } from "express";
import { ZodSchema } from "zod";

export const validarBody =
  (schema: ZodSchema) =>
  (req: Request, res: Response, next: NextFunction): void => {
    const resultado = schema.safeParse(req.body);
    if (!resultado.success) {
      res.status(400).json({
        error: "Datos de entrada inválidos",
        detalles: resultado.error.flatten().fieldErrors,
      });
      return;
    }
    req.body = resultado.data;
    next();
  };