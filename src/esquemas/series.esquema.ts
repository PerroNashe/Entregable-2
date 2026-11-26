import { z } from "zod";

export const crearSerieEsquema = z.object({
  titulo: z.string().trim().min(1, "El título es obligatorio"),
  genero: z.string().trim().min(1, "El género es obligatorio"),
  temporadas: z.coerce.number().int().min(1, "Debe tener al menos 1 temporada"),
  anio: z.coerce.number().int().min(1900).max(2100),
  plataformaId: z.coerce.number().int().positive("plataformaId debe ser un entero positivo"),
});

export const actualizarSerieEsquema = crearSerieEsquema.partial();