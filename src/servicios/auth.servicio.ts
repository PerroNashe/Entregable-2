import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { prisma } from "../config/prisma";

export const registrarUsuario = async (email: string, password: string) => {
  const existe = await prisma.usuario.findUnique({ where: { email } });
  if (existe) {
    throw new Error("EMAIL_EN_USO");
  }

  const passwordHash = await bcrypt.hash(password, 10);
  const usuario = await prisma.usuario.create({
    data: { email, password: passwordHash },
    select: { id: true, email: true, createdAt: true },
  });

  return usuario;
};

export const loginUsuario = async (email: string, password: string) => {
  const usuario = await prisma.usuario.findUnique({ where: { email } });
  if (!usuario) {
    throw new Error("CREDENCIALES_INVALIDAS");
  }

  const passwordValida = await bcrypt.compare(password, usuario.password);
  if (!passwordValida) {
    throw new Error("CREDENCIALES_INVALIDAS");
  }

  const secreto = process.env.JWT_SECRET || "clave_secreta_fallback";
  const token = jwt.sign({ id: usuario.id, email: usuario.email }, secreto, {
    expiresIn: "2h",
  });

  return { token };
};