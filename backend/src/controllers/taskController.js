import * as taskService from "../services/taskService.js";

export async function listar(req, res, next) {
  try { res.json(await taskService.listarTarefas(req.userId, req.query)); }
  catch (error) { next(error); }
}
export async function criar(req, res, next) {
  try { res.status(201).json(await taskService.criarTarefa(req.userId, req.body)); }
  catch (error) { next(error); }
}
export async function buscar(req, res, next) {
  try { res.json(await taskService.buscarTarefa(req.userId, req.params.id)); }
  catch (error) { next(error); }
}
export async function atualizar(req, res, next) {
  try { res.json(await taskService.atualizarTarefa(req.userId, req.params.id, req.body)); }
  catch (error) { next(error); }
}
export async function excluir(req, res, next) {
  try { await taskService.excluirTarefa(req.userId, req.params.id); res.status(204).end(); }
  catch (error) { next(error); }
}
