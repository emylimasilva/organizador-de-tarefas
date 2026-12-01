import "dotenv/config";
import express from "express";
import cors from "cors";
import authRoutes from "./routes/authRoutes.js";
import taskRoutes from "./routes/taskRoutes.js";
import materiaRoutes from "./routes/materiaRoutes.js";
import { errorHandler } from "./middlewares/errorHandler.js";

const app = express();
app.use(cors({ origin: process.env.FRONTEND_URL || "http://localhost:5173" }));
app.use(express.json());

app.get("/api", (req, res) => res.json({ status: "Nubia API ativa" }));
app.use("/api/auth", authRoutes);
app.use("/api/tarefas", taskRoutes);
app.use("/api/materias", materiaRoutes);
app.use(errorHandler);

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => console.log(`Nubia API rodando em http://localhost:${PORT}`));
