import { prisma } from "../config/prisma.js";

export function listarDoUsuario(usuarioId, filtros = {}) {
  const where = { usuarioId };
  if (filtros.situacao) where.situacao = filtros.situacao;
  if (filtros.prioridade) where.prioridade = filtros.prioridade;
  if (filtros.pesquisa) {
    where.OR = [
      { titulo: { contains: filtros.pesquisa } },
      { descricao: { contains: filtros.pesquisa } },
      { disciplina: { contains: filtros.pesquisa } }
    ];
  }
  return prisma.tarefa.findMany({ where, orderBy: [{ prazo: "asc" }, { criadoEm: "desc" }] });
}

export function contarEmAndamento(usuarioId) {
  return prisma.tarefa.count({ where: { usuarioId, situacao: "EM_ANDAMENTO" } });
}

export function criar(usuarioId, data) {
  return prisma.tarefa.create({ data: { ...data, usuarioId } });
}

export function buscarDoUsuario(usuarioId, id) {
  return prisma.tarefa.findFirst({ where: { id: Number(id), usuarioId } });
}

export function atualizar(id, data) {
  return prisma.tarefa.update({ where: { id }, data });
}

export function excluir(id) {
  return prisma.tarefa.delete({ where: { id } });
}
