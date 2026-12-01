import * as taskModel from "../models/taskModel.js";

const prioridades = ["BAIXA", "MEDIA", "ALTA"];
const situacoes = ["PENDENTE", "EM_ANDAMENTO", "CONCLUIDA"];

function validarTarefa(dados, parcial = false) {
  if (!parcial && (!dados.titulo?.trim() || !dados.disciplina?.trim() || !dados.prazo)) {
    throw Object.assign(new Error("Título, disciplina e prazo são obrigatórios."), { status: 400 });
  }
  if (dados.prioridade && !prioridades.includes(dados.prioridade)) throw Object.assign(new Error("Prioridade inválida."), { status: 400 });
  if (dados.situacao && !situacoes.includes(dados.situacao)) throw Object.assign(new Error("Situação inválida."), { status: 400 });
}

function preparar(dados) {
  const data = {};
  if (dados.titulo !== undefined) data.titulo = dados.titulo.trim();
  if (dados.descricao !== undefined) data.descricao = dados.descricao.trim();
  if (dados.disciplina !== undefined) data.disciplina = dados.disciplina.trim();
  if (dados.prazo !== undefined) data.prazo = new Date(dados.prazo);
  if (dados.prioridade !== undefined) data.prioridade = dados.prioridade;
  if (dados.situacao !== undefined) data.situacao = dados.situacao;
  if (data.prazo && Number.isNaN(data.prazo.getTime())) throw Object.assign(new Error("Prazo inválido."), { status: 400 });
  return data;
}

async function verificarLimite(usuarioId, novaSituacao) {
  if (novaSituacao !== "EM_ANDAMENTO") return;
  const quantidade = await taskModel.contarEmAndamento(usuarioId);
  if (quantidade >= 3) throw Object.assign(new Error("Limite atingido: cada usuário pode ter no máximo 3 tarefas em andamento."), { status: 409 });
}

export function listarTarefas(usuarioId, filtros = {}) {
  return taskModel.listarDoUsuario(usuarioId, filtros);
}

export async function criarTarefa(usuarioId, dados) {
  validarTarefa(dados);
  const data = preparar(dados);
  await verificarLimite(usuarioId, data.situacao);
  return taskModel.criar(usuarioId, data);
}

export async function buscarTarefa(usuarioId, id) {
  const tarefa = await taskModel.buscarDoUsuario(usuarioId, id);
  if (!tarefa) throw Object.assign(new Error("Tarefa não encontrada."), { status: 404 });
  return tarefa;
}

export async function atualizarTarefa(usuarioId, id, dados) {
  validarTarefa(dados, true);
  const atual = await buscarTarefa(usuarioId, id);
  const data = preparar(dados);
  if (data.situacao === "EM_ANDAMENTO" && atual.situacao !== "EM_ANDAMENTO") await verificarLimite(usuarioId, data.situacao);
  return taskModel.atualizar(atual.id, data);
}

export async function excluirTarefa(usuarioId, id) {
  const atual = await buscarTarefa(usuarioId, id);
  await taskModel.excluir(atual.id);
}
