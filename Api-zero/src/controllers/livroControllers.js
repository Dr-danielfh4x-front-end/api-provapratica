import express from "express";
import livroModel from "../models/livroModel.js";


export const listarTodosLivros = async (req, res) => {
  try {
    const livros = await livroModel.findAll();
    res.status(200).json({ mensagem: "Livros listados com sucesso", livros });
  } catch (error) {
    res.status(500).json({ mensagem: "Erro interno no servidor", erro: error.message });
  }
};

export const cadastrarLivro = async (req, res) => {
  const { nome, nomeAutor, nomeDaCapa } = req.body;

  if (!nome || !nomeAutor || !nomeDaCapa) {
    return res.status(400).json({ mensagem: "Todos os campos (nome, nomeAutor, nomeDaCapa) são obrigatórios" });
  }

  try {
    const livroNovo = await livroModel.create({ nome, nomeAutor, nomeDaCapa });
    res.status(201).json({ mensagem: "Livro cadastrado com sucesso", livro: livroNovo });
  } catch (error) {
    res.status(500).json({ mensagem: "Erro interno no servidor ao cadastrar", erro: error.message });
  }
};

export const atualizarLivro = async (req, res) => {
  const { id } = req.params;
  const { nome, nomeAutor, nomeDaCapa } = req.body;

  if (!id) {
    return res.status(400).json({ mensagem: "ID inválido" });
  }

  try {
    const [atualizados] = await livroModel.update(
      { nome, nomeAutor, nomeDaCapa },
      { where: { id } }
    );

    if (atualizados === 0) {
      return res.status(404).json({ mensagem: "Livro não encontrado" });
    }

    const livroAtualizado = await livroModel.findByPk(id);
    res.status(200).json({ mensagem: "Livro atualizado com sucesso", livro: livroAtualizado });
  } catch (error) {
    res.status(500).json({ mensagem: "Erro interno no servidor ao atualizar", erro: error.message });
  }
};

export const deletarLivro = async (req, res) => {
  const { id } = req.params;

  if (!id) {
    return res.status(400).json({ mensagem: "ID inválido" });
  }

  try {
    const livro = await livroModel.findByPk(id);

    if (!livro) {
      return res.status(404).json({ mensagem: "Livro não encontrado" });
    }

    await livro.destroy();
    res.status(200).json({ mensagem: "Livro deletado com sucesso" });
  } catch (error) {
    res.status(500).json({ mensagem: "Erro interno no servidor ao deletar", erro: error.message });
  }
};
