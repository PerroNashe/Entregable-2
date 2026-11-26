import { prisma } from "../config/prisma";

export const obtenerPlataformas = () => {
  return prisma.plataforma.findMany({
    include: { series: true },
    orderBy: { id: "asc" },
  });
};

export const obtenerPlataformaPorId = (id: number) => {
  return prisma.plataforma.findUnique({
    where: { id },
    include: { series: true },
  });
};

export const crearPlataforma = (nombre: string) => {
  return prisma.plataforma.create({
    data: { nombre },
  });
};

export const actualizarPlataforma = (id: number, nombre?: string) => {
  return prisma.plataforma.update({
    where: { id },
    data: { nombre },
  });
};

export const eliminarPlataforma = (id: number) => {
  return prisma.plataforma.delete({
    where: { id },
  });
};