import * as materiaModel from "../models/materiaModel.js";
import * as materialModel from "../models/materialModel.js";

const materiasEscolares = [
  ["Língua Portuguesa", "#7468db"], ["Literatura", "#8a72c7"], ["Redação", "#d06f91"],
  ["Matemática", "#557fd0"], ["Física", "#4d91be"], ["Química", "#4ba49b"],
  ["Biologia", "#62a873"], ["História", "#c68a52"], ["Geografia", "#8da35b"],
  ["Filosofia", "#9b7dba"], ["Sociologia", "#af6d82"], ["Inglês", "#648fd1"],
  ["Espanhol", "#d48b5d"], ["Artes", "#c66f9f"], ["Educação Física", "#6cae80"],
  ["Projeto de Vida", "#747bd1"], ["Ensino Religioso", "#b49b67"]
];

export async function listarMaterias(usuarioId) {
  await materiaModel.garantirMateriasPadrao(usuarioId, materiasEscolares);
  return materiaModel.listarDoUsuario(usuarioId);
}

export function criarMateria(usuarioId, dados) {
  if (!dados.nome?.trim()) {
    throw Object.assign(new Error("Informe o nome da matéria."), { status: 400 });
  }
  return materiaModel.criar(usuarioId, dados.nome.trim(), dados.cor || "#7468db");
}

export async function buscarMateria(usuarioId, id, incluirArquivos = false) {
  const materia = await materiaModel.buscarDoUsuario(usuarioId, id, incluirArquivos);
  if (!materia) throw Object.assign(new Error("Matéria não encontrada."), { status: 404 });
  return materia;
}

export async function excluirMateria(usuarioId, id) {
  const materia = await buscarMateria(usuarioId, id, true);
  await materiaModel.excluir(materia.id);
  return materia;
}

export async function salvarArquivo(usuarioId, materiaId, arquivo) {
  const materia = await buscarMateria(usuarioId, materiaId);
  return materialModel.criar({
    nome: arquivo.originalname,
    nomeArq: arquivo.filename,
    tipo: arquivo.mimetype,
    tamanho: arquivo.size,
    materiaId: materia.id
  });
}

export async function buscarArquivo(usuarioId, id) {
  const arquivo = await materialModel.buscarDoUsuario(usuarioId, id);
  if (!arquivo) throw Object.assign(new Error("Arquivo não encontrado."), { status: 404 });
  return arquivo;
}
