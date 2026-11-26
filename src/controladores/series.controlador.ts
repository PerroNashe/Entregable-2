import { Request, Response } from "express";
import * as serieService from "../servicios/series.servicio";

export const listar = async (req: Request, res: Response): Promise<void> => {
  const page = req.query.page ? Number(req.query.page) : undefined;
  const limit = req.query.limit ? Number(req.query.limit) : undefined;
  const genero = req.query.genero ? String(req.query.genero) : undefined;
  const titulo = req.query.titulo ? String(req.query.titulo) : undefined;
  const plataformaId = req.query.plataformaId ? Number(req.query.plataformaId) : undefined;

  const resultado = await serieService.obtenerSeries({
    page,
    limit,
    genero,
    titulo,
    plataformaId,
  });

  res.json(resultado);
};

export const obtenerPorId = async (req: Request, res: Response): Promise<void> => {
  const id = Number(req.params.id);
  if (isNaN(id)) {
    res.status(400).json({ error: "ID inválido" });
    return;
  }

  const serie = await serieService.obtenerSeriePorId(id);
  if (!serie) {
    res.status(404).json({ error: "Serie no encontrada" });
    return;
  }

  res.json(serie);
};

export const crear = async (req: Request, res: Response): Promise<void> => {
  try {
    const serie = await serieService.crearSerie(req.body);
    res.status(201).json(serie);
  } catch {
    res.status(400).json({ error: "No se pudo crear la serie. Verifica que plataformaId exista." });
  }
};

export const actualizar = async (req: Request, res: Response): Promise<void> => {
  const id = Number(req.params.id);
  if (isNaN(id)) {
    res.status(400).json({ error: "ID inválido" });
    return;
  }

  try {
    const serie = await serieService.actualizarSerie(id, req.body);
    res.json(serie);
  } catch {
    res.status(404).json({ error: "Serie no encontrada o plataformaId inválido" });
  }
};

export const eliminar = async (req: Request, res: Response): Promise<void> => {
  const id = Number(req.params.id);
  if (isNaN(id)) {
    res.status(400).json({ error: "ID inválido" });
    return;
  }

  try {
    await serieService.eliminarSerie(id);
    res.status(204).send();
  } catch {
    res.status(404).json({ error: "Serie no encontrada" });
  }
};