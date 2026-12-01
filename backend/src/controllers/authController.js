import * as authService from "../services/authService.js";

export async function cadastrar(req, res, next) {
  try { res.status(201).json(await authService.cadastrarUsuario(req.body)); }
  catch (error) { next(error); }
}

export async function login(req, res, next) {
  try { res.json(await authService.loginUsuario(req.body)); }
  catch (error) { next(error); }
}

export async function me(req, res, next) {
  try { res.json(await authService.obterUsuario(req.userId)); }
  catch (error) { next(error); }
}
