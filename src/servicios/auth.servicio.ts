import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { prisma } from "../db";
import { config } from "../config";
import { ErrorHttp } from "../errores";

export async function registrarUsuario(email: string, password: string) {
  const existente = await prisma.usuario.findUnique({ where: { email } });
  if (existente) {
    throw new ErrorHttp(409, "El email ya está registrado");
  }

  const hash = await bcrypt.hash(password, 10);
  const usuario = await prisma.usuario.create({
    data: { email, password: hash },
    select: { id: true, email: true },
  });

  return usuario;
}

export async function iniciarSesion(email: string, password: string) {
  const usuario = await prisma.usuario.findUnique({ where: { email } });
  if (!usuario) {
    throw new ErrorHttp(401, "Credenciales inválidas");
  }

  const coincide = await bcrypt.compare(password, usuario.password);
  if (!coincide) {
    throw new ErrorHttp(401, "Credenciales inválidas");
  }

  const token = jwt.sign(
    { userId: usuario.id, email: usuario.email },
    config.jwtSecret,
    { expiresIn: "2h" }
  );

  return { token, usuario: { id: usuario.id, email: usuario.email } };
}