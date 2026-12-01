import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import * as userModel from "../models/userModel.js";

const materiasEscolares = [
  ["Língua Portuguesa", "#7468db"], ["Literatura", "#8a72c7"], ["Redação", "#d06f91"],
  ["Matemática", "#557fd0"], ["Física", "#4d91be"], ["Química", "#4ba49b"],
  ["Biologia", "#62a873"], ["História", "#c68a52"], ["Geografia", "#8da35b"],
  ["Filosofia", "#9b7dba"], ["Sociologia", "#af6d82"], ["Inglês", "#648fd1"],
  ["Espanhol", "#d48b5d"], ["Artes", "#c66f9f"], ["Educação Física", "#6cae80"],
  ["Projeto de Vida", "#747bd1"], ["Ensino Religioso", "#b49b67"]
];

export async function cadastrarUsuario({ nome, email, senha }) {
  if (!nome?.trim() || !email?.trim() || !senha) {
    throw Object.assign(new Error("Preencha todos os campos."), { status: 400 });
  }
  if (senha.length < 6) throw Object.assign(new Error("A senha deve ter pelo menos 6 caracteres."), { status: 400 });

  const emailNormalizado = email.trim().toLowerCase();
  const existente = await userModel.buscarPorEmail(emailNormalizado);
  if (existente) throw Object.assign(new Error("Este e-mail já está cadastrado."), { status: 409 });

  const hash = await bcrypt.hash(senha, 10);
  const usuario = await userModel.criarComMaterias({
    nome: nome.trim(), email: emailNormalizado, senha: hash, materias: materiasEscolares
  });
  return criarRespostaLogin(usuario);
}

export async function loginUsuario({ email, senha }) {
  if (!email?.trim() || !senha) throw Object.assign(new Error("Informe e-mail e senha."), { status: 400 });
  const usuario = await userModel.buscarPorEmail(email.trim().toLowerCase());
  if (!usuario || !(await bcrypt.compare(senha, usuario.senha))) {
    throw Object.assign(new Error("E-mail ou senha incorretos."), { status: 401 });
  }
  const seguro = { id: usuario.id, nome: usuario.nome, email: usuario.email, criadoEm: usuario.criadoEm };
  return criarRespostaLogin(seguro);
}

export async function obterUsuario(id) {
  const usuario = await userModel.buscarPublicoPorId(id);
  if (!usuario) throw Object.assign(new Error("Usuário não encontrado."), { status: 404 });
  return usuario;
}

function criarRespostaLogin(usuario) {
  const token = jwt.sign({ userId: usuario.id }, process.env.JWT_SECRET, { expiresIn: process.env.JWT_EXPIRES_IN || "7d" });
  return { token, usuario };
}
