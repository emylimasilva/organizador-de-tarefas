import { prisma } from "../config/prisma.js";

const usuarioPublico = { id: true, nome: true, email: true, criadoEm: true };

export function buscarPorEmail(email) {
  return prisma.usuario.findUnique({ where: { email } });
}

export function buscarPublicoPorId(id) {
  return prisma.usuario.findUnique({ where: { id }, select: usuarioPublico });
}

export async function criarComMaterias({ nome, email, senha, materias }) {
  return prisma.$transaction(async (transaction) => {
    const usuario = await transaction.usuario.create({
      data: { nome, email, senha },
      select: usuarioPublico
    });
    await transaction.materia.createMany({
      data: materias.map(([nomeMateria, cor]) => ({ nome: nomeMateria, cor, usuarioId: usuario.id }))
    });
    return usuario;
  });
}
