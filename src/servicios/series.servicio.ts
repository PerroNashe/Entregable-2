import { prisma } from "../db";
import { ErrorHttp } from "../errores";

export interface FiltrosSeries {
  pagina?: number;
  limite?: number;
  genero?: string;
  plataformaId?: number;
  titulo?: string;
}

export async function listarSeries(filtros: FiltrosSeries) {
  const pagina = filtros.pagina && filtros.pagina > 0 ? filtros.pagina : 1;
  const limite = filtros.limite && filtros.limite > 0 ? Math.min(filtros.limite, 50) : 10;
  const skip = (pagina - 1) * limite;

  const where: {
    genero?: { equals: string; mode: "insensitive" };
    plataformaId?: number;
    titulo?: { contains: string; mode: "insensitive" };
  } = {};

  if (filtros.genero) {
    where.genero = { equals: filtros.genero, mode: "insensitive" };
  }
  if (filtros.plataformaId) {
    where.plataformaId = filtros.plataformaId;
  }
  if (filtros.titulo) {
    where.titulo = { contains: filtros.titulo, mode: "insensitive" };
  }

  const [datos, total] = await Promise.all([
    prisma.serie.findMany({
      where,
      skip,
      take: limite,
      include: { plataforma: true },
      orderBy: { id: "asc" },
    }),
    prisma.serie.count({ where }),
  ]);

  return {
    datos,
    paginacion: {
      pagina,
      limite,
      total,
      totalPaginas: Math.ceil(total / limite),
    },
  };
}

export async function obtenerSeriePorId(id: number) {
  const serie = await prisma.serie.findUnique({
    where: { id },
    include: { plataforma: true },
  });
  if (!serie) {
    throw new ErrorHttp(404, "Serie no encontrada");
  }
  return serie;
}

export async function crearSerie(datos: {
  titulo: string;
  genero: string;
  temporadas: number;
  anio: number;
  plataformaId: number;
}) {
  const plataforma = await prisma.plataforma.findUnique({ where: { id: datos.plataformaId } });
  if (!plataforma) {
    throw new ErrorHttp(404, "La plataforma indicada no existe");
  }

  return prisma.serie.create({
    data: datos,
    include: { plataforma: true },
  });
}

export async function actualizarSerie(
  id: number,
  datos: Partial<{
    titulo: string;
    genero: string;
    temporadas: number;
    anio: number;
    plataformaId: number;
  }>
) {
  await obtenerSeriePorId(id);

  if (datos.plataformaId !== undefined) {
    const plataforma = await prisma.plataforma.findUnique({ where: { id: datos.plataformaId } });
    if (!plataforma) {
      throw new ErrorHttp(404, "La plataforma indicada no existe");
    }
  }

  return prisma.serie.update({
    where: { id },
    data: datos,
    include: { plataforma: true },
  });
}

export async function eliminarSerie(id: number) {
  await obtenerSeriePorId(id);
  await prisma.serie.delete({ where: { id } });
}