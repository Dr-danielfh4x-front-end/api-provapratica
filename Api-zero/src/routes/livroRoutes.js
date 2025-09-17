import { Router } from "express";
import { listarTodosLivros, cadastrarLivro, atualizarLivro, deletarLivro } from "../controllers/livroControllers.js";

const router = Router();

router.get("/livros", listarTodosLivros);
router.post("/livros", cadastrarLivro);
router.put("/livros/:id", atualizarLivro);
router.delete("/livros/:id", deletarLivro);

export default router;
