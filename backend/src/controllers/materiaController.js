import fs from "node:fs";
import path from "node:path";
import * as materiaService from "../services/materiaService.js";

const pastaUploads = path.resolve("uploads");

export async function listar(req, res, next) {
  try { res.json(await materiaService.listarMaterias(req.userId)); }
  catch (error) { next(error); }
}

export async function criar(req, res, next) {
  try { res.status(201).json(await materiaService.criarMateria(req.userId, req.body)); }
  catch (error) { next(error); }
}

export async function excluir(req, res, next) {
  try {
    const materia = await materiaService.excluirMateria(req.userId, req.params.id);
    for (const arquivo of materia.arquivos) {
      const caminho = path.join(pastaUploads, arquivo.nomeArq);
      if (fs.existsSync(caminho)) fs.unlinkSync(caminho);
    }
    res.status(204).end();
  } catch (error) { next(error); }
}

export async function enviarArquivo(req, res, next) {
  try {
    if (!req.file) return res.status(400).json({ message: "Envie um arquivo PDF válido (máximo 10 MB)." });
    const arquivo = await materiaService.salvarArquivo(req.userId, req.params.id, req.file);
    res.status(201).json(arquivo);
  } catch (error) {
    if (req.file && fs.existsSync(req.file.path)) fs.unlinkSync(req.file.path);
    next(error);
  }
}

export async function baixarArquivo(req, res, next) {
  try {
    const arquivo = await materiaService.buscarArquivo(req.userId, req.params.id);
    res.download(path.join(pastaUploads, arquivo.nomeArq), arquivo.nome);
  } catch (error) { next(error); }
}
