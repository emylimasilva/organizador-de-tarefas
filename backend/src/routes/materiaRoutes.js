import fs from "node:fs";
import path from "node:path";
import { Router } from "express";
import multer from "multer";
import { authMiddleware } from "../middlewares/authMiddleware.js";
import { listar, criar, excluir, enviarArquivo, baixarArquivo } from "../controllers/materiaController.js";

const router = Router();
const pastaUploads = path.resolve("uploads");
fs.mkdirSync(pastaUploads, { recursive: true });

const upload = multer({
  storage: multer.diskStorage({
    destination: pastaUploads,
    filename: (req, file, callback) => callback(null, `${Date.now()}-${file.originalname.replace(/[^a-zA-Z0-9_.-]/g, "_")}`)
  }),
  limits: { fileSize: 10 * 1024 * 1024 },
  fileFilter: (req, file, callback) => callback(null, file.mimetype === "application/pdf")
});

router.use(authMiddleware);
router.get("/", listar);
router.post("/", criar);
router.delete("/:id", excluir);
router.post("/:id/arquivos", upload.single("arquivo"), enviarArquivo);
router.get("/arquivos/:id/download", baixarArquivo);

export default router;
