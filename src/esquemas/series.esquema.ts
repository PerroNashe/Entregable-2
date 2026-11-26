import { z } from "zod";

export const crearSerieSchema = z.object({
  titulo: z.string().min(1, "El título es obligatorio"),
  genero: z.string().min(2, "El género es obligatorio"),
  temporadas: z.number().int().positive("Las temporadas deben ser un entero positivo"),
  anio: z.number().int().min(1950).max(2030, "Año inválido"),
  plataformaId: z.number().int().positive("El ID de plataforma debe ser válido"),
});

export const actualizarSerieSchema = crearSerieSchema.partial();