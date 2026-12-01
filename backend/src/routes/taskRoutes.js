import { Router } from "express";
import { authMiddleware } from "../middlewares/authMiddleware.js";
import { listar, criar, buscar, atualizar, excluir } from "../controllers/taskController.js";

const router = Router();
router.use(authMiddleware);
router.get("/", listar);
router.post("/", criar);
router.get("/:id", buscar);
router.put("/:id", atualizar);
router.delete("/:id", excluir);

export default router;
