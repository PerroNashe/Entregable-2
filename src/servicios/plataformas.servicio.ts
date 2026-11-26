import { prisma } from "../db";
import { ErrorHttp } from "../errores";

export async function listarPlataformas() {
  return prisma.plataforma.findMany({
    include: { series: true },
    orderBy: { id: "asc" },
  });
}

export async function obtenerPlataformaPorId(id: number) {
  const plataforma = await prisma.plataforma.findUnique({
    where: { id },
    include: { series: true },
  });
  if (!plataforma) {
    throw new ErrorHttp(404, "Plataforma no encontrada");
  }
  return plataforma;
}

export async function crearPlataforma(datos: { nombre: string }) {
  return prisma.plataforma.create({ data: datos });
}

export async function actualizarPlataforma(id: number, datos: { nombre?: string }) {
  await obtenerPlataformaPorId(id);
  return prisma.plataforma.update({
    where: { id },
    data: datos,
  });
}

export async function eliminarPlataforma(id: number) {
  await obtenerPlataformaPorId(id);
  await prisma.plataforma.delete({ where: { id } });
}