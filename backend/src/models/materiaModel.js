import { prisma } from "../config/prisma.js";

export async function listarDoUsuario(usuarioId) {
  return prisma.materia.findMany({
    where: { usuarioId },
    include: { arquivos: true },
    orderBy: { nome: "asc" }
  });
}

export async function garantirMateriasPadrao(usuarioId, materiasPadrao) {
  const existentes = await prisma.materia.findMany({ where: { usuarioId }, select: { nome: true } });
  const nomes = new Set(existentes.map((materia) => materia.nome));
  const faltantes = materiasPadrao.filter(([nome]) => !nomes.has(nome));
  if (faltantes.length) {
    await prisma.materia.createMany({
      data: faltantes.map(([nome, cor]) => ({ nome, cor, usuarioId }))
    });
  }
}

export function criar(usuarioId, nome, cor) {
  return prisma.materia.create({
    data: { nome, cor, usuarioId },
    include: { arquivos: true }
  });
}

export function buscarDoUsuario(usuarioId, id, incluirArquivos = false) {
  return prisma.materia.findFirst({
    where: { id: Number(id), usuarioId },
    ...(incluirArquivos ? { include: { arquivos: true } } : {})
  });
}

export function excluir(id) {
  return prisma.materia.delete({ where: { id } });
}
