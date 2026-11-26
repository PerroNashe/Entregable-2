import { Request, Response, NextFunction } from "express";
import * as seriesServicio from "../servicios/series.servicio";

function parsearId(rawId: string): number {
  const id = Number(rawId);
  if (!Number.isInteger(id) || id <= 0) {
    throw Object.assign(new Error("ID inválido"), { statusCode: 400 });
  }
  return id;
}

export async function listar(req: Request, res: Response, next: NextFunction) {
  try {
    const pagina = req.query.pagina ? Number(req.query.pagina) : undefined;
    const limite = req.query.limite ? Number(req.query.limite) : undefined;
    const plataformaId = req.query.plataformaId ? Number(req.query.plataformaId) : undefined;
    const genero = typeof req.query.genero === "string" ? req.query.genero : undefined;
    const titulo = typeof req.query.titulo === "string" ? req.query.titulo : undefined;

    const resultado = await seriesServicio.listarSeries({
      pagina,
      limite,
      plataformaId,
      genero,
      titulo,
    });

    return res.status(200).json(resultado);
  } catch (err) {
    return next(err);
  }
}

export async function obtenerPorId(req: Request, res: Response, next: NextFunction) {
  try {
    const id = parsearId(req.params.id);
    const serie = await seriesServicio.obtenerSeriePorId(id);
    return res.status(200).json(serie);
  } catch (err) {
    return next(err);
  }
}

export async function crear(req: Request, res: Response, next: NextFunction) {
  try {
    const serie = await seriesServicio.crearSerie(req.body);
    return res.status(201).json(serie);
  } catch (err) {
    return next(err);
  }
}

export async function actualizar(req: Request, res: Response, next: NextFunction) {
  try {
    const id = parsearId(req.params.id);
    const serie = await seriesServicio.actualizarSerie(id, req.body);
    return res.status(200).json(serie);
  } catch (err) {
    return next(err);
  }
}

export async function eliminar(req: Request, res: Response, next: NextFunction) {
  try {
    const id = parsearId(req.params.id);
    await seriesServicio.eliminarSerie(id);
    return res.status(204).send();
  } catch (err) {
    return next(err);
  }
}