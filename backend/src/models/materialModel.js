import { prisma } from "../config/prisma.js";

export function criar({ nome, nomeArq, tipo, tamanho, materiaId }) {
  return prisma.materialArquivo.create({
    data: { nome, nomeArq, tipo, tamanho, materiaId }
  });
}

export function buscarDoUsuario(usuarioId, id) {
  return prisma.materialArquivo.findFirst({
    where: { id: Number(id), materia: { usuarioId } }
  });
}
