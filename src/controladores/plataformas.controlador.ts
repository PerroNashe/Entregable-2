import { Request, Response, NextFunction } from "express";
import * as plataformasServicio from "../servicios/plataformas.servicio";

function parsearId(rawId: string): number {
  const id = Number(rawId);
  if (!Number.isInteger(id) || id <= 0) {
    throw Object.assign(new Error("ID inválido"), { statusCode: 400 });
  }
  return id;
}

export async function listar(_req: Request, res: Response, next: NextFunction) {
  try {
    const plataformas = await plataformasServicio.listarPlataformas();
    return res.status(200).json(plataformas);
  } catch (err) {
    return next(err);
  }
}

export async function obtenerPorId(req: Request, res: Response, next: NextFunction) {
  try {
    const id = parsearId(req.params.id);
    const plataforma = await plataformasServicio.obtenerPlataformaPorId(id);
    return res.status(200).json(plataforma);
  } catch (err) {
    return next(err);
  }
}

export async function crear(req: Request, res: Response, next: NextFunction) {
  try {
    const plataforma = await plataformasServicio.crearPlataforma(req.body);
    return res.status(201).json(plataforma);
  } catch (err) {
    return next(err);
  }
}

export async function actualizar(req: Request, res: Response, next: NextFunction) {
  try {
    const id = parsearId(req.params.id);
    const plataforma = await plataformasServicio.actualizarPlataforma(id, req.body);
    return res.status(200).json(plataforma);
  } catch (err) {
    return next(err);
  }
}

export async function eliminar(req: Request, res: Response, next: NextFunction) {
  try {
    const id = parsearId(req.params.id);
    await plataformasServicio.eliminarPlataforma(id);
    return res.status(204).send();
  } catch (err) {
    return next(err);
  }
}