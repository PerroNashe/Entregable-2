import { Request, Response } from "express";
import * as plataformaService from "../servicios/plataformas.servicio";

export const listar = async (_req: Request, res: Response): Promise<void> => {
  const plataformas = await plataformaService.obtenerPlataformas();
  res.json(plataformas);
};

export const obtenerPorId = async (req: Request, res: Response): Promise<void> => {
  const id = Number(req.params.id);
  if (isNaN(id)) {
    res.status(400).json({ error: "ID inválido" });
    return;
  }

  const plataforma = await plataformaService.obtenerPlataformaPorId(id);
  if (!plataforma) {
    res.status(404).json({ error: "Plataforma no encontrada" });
    return;
  }

  res.json(plataforma);
};

export const crear = async (req: Request, res: Response): Promise<void> => {
  try {
    const plataforma = await plataformaService.crearPlataforma(req.body.nombre);
    res.status(201).json(plataforma);
  } catch {
    res.status(409).json({ error: "Ya existe una plataforma con ese nombre" });
  }
};

export const actualizar = async (req: Request, res: Response): Promise<void> => {
  const id = Number(req.params.id);
  if (isNaN(id)) {
    res.status(400).json({ error: "ID inválido" });
    return;
  }

  try {
    const plataforma = await plataformaService.actualizarPlataforma(id, req.body.nombre);
    res.json(plataforma);
  } catch {
    res.status(404).json({ error: "Plataforma no encontrada o nombre duplicado" });
  }
};

export const eliminar = async (req: Request, res: Response): Promise<void> => {
  const id = Number(req.params.id);
  if (isNaN(id)) {
    res.status(400).json({ error: "ID inválido" });
    return;
  }

  try {
    await plataformaService.eliminarPlataforma(id);
    res.status(204).send();
  } catch {
    res.status(404).json({ error: "Plataforma no encontrada" });
  }
};