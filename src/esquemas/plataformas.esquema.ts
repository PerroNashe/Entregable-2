import { z } from "zod";

export const crearPlataformaEsquema = z.object({
  nombre: z.string().trim().min(1, "El nombre es obligatorio"),
});

export const actualizarPlataformaEsquema = crearPlataformaEsquema.partial();