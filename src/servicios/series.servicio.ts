import { prisma } from "../config/prisma";

interface FiltrosSerie {
  page?: number;
  limit?: number;
  genero?: string;
  plataformaId?: number;
  titulo?: string;
}

export const obtenerSeries = async (filtros: FiltrosSerie) => {
  const page = filtros.page && filtros.page > 0 ? filtros.page : 1;
  const limit = filtros.limit && filtros.limit > 0 ? filtros.limit : 10;
  const skip = (page - 1) * limit;

  const where: Record<string, unknown> = {};

  if (filtros.genero) {
    where.genero = { contains: filtros.genero, mode: "insensitive" };
  }
  if (filtros.titulo) {
    where.titulo = { contains: filtros.titulo, mode: "insensitive" };
  }
  if (filtros.plataformaId) {
    where.plataformaId = filtros.plataformaId;
  }

  const [datos, total] = await Promise.all([
    prisma.serie.findMany({
      where,
      skip,
      take: limit,
      include: { plataforma: true },
      orderBy: { id: "asc" },
    }),
    prisma.serie.count({ where }),
  ]);

  return {
    datos,
    paginacion: {
      total,
      page,
      limit,
      totalPaginas: Math.ceil(total / limit),
    },
  };
};

export const obtenerSeriePorId = (id: number) => {
  return prisma.serie.findUnique({
    where: { id },
    include: { plataforma: true },
  });
};

export const crearSerie = (data: {
  titulo: string;
  genero: string;
  temporadas: number;
  anio: number;
  plataformaId: number;
}) => {
  return prisma.serie.create({
    data,
    include: { plataforma: true },
  });
};

export const actualizarSerie = (
  id: number,
  data: Partial<{
    titulo: string;
    genero: string;
    temporadas: number;
    anio: number;
    plataformaId: number;
  }>
) => {
  return prisma.serie.update({
    where: { id },
    data,
    include: { plataforma: true },
  });
};

export const eliminarSerie = (id: number) => {
  return prisma.serie.delete({
    where: { id },
  });
};