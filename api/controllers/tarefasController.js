// api/controllers/tarefasController.js
const { v4: uuidv4 } = require('uuid');
const Tarefa = require('../models/Tarefa');

const repositorio = new Map();

const inserir = (id, entidade) => repositorio.set(id, { objectId: id, ...entidade });
const obterPorId = (id) => repositorio.get(id);
const remover = (id) => repositorio.delete(id);
const todos = () => Array.from(repositorio.values());

// POST /tarefas
const criarTarefa = (req, res) => {
  const payload = req.body ?? {};
  const bruteDesc = payload.descricao;

  if (typeof bruteDesc !== 'string' || !bruteDesc.trim()) {
    return res.status(400).json({
      error: 'Descrição é obrigatória e deve ser uma string não vazia.',
    });
  }

  const concluidaFlag = Boolean(payload.concluida);
  const entidade = new Tarefa(bruteDesc.trim(), concluidaFlag);

  const objectId = uuidv4();
  inserir(objectId, entidade);

  return res.status(201).json({ objectId, ...entidade });
};

// GET /tarefas
const listarTarefas = (_req, res) => {
  return res.json(todos());
};

// GET /tarefas/:objectId
const obterTarefa = (req, res) => {
  const { objectId } = req.params;
  const registro = obterPorId(objectId);

  if (!registro) {
    return res.status(404).json({ error: 'Tarefa não encontrada.' });
  }

  return res.json(registro);
};

// PUT /tarefas/:objectId
const atualizarTarefa = (req, res) => {
  const { objectId } = req.params;
  const existente = obterPorId(objectId);

  if (!existente) {
    return res.status(404).json({ error: 'Tarefa não encontrada.' });
  }

  const { descricao, concluida } = req.body ?? {};

  if (descricao !== undefined) {
    if (typeof descricao !== 'string' || !descricao.trim()) {
      return res.status(400).json({ error: 'Descrição deve ser uma string não vazia.' });
    }
    existente.descricao = descricao.trim();
  }

  if (concluida !== undefined) {
    existente.concluida = Boolean(concluida);
  }

  existente.updatedAt = new Date().toISOString();

  inserir(objectId, existente);

  return res.json(existente);
};

// DELETE /tarefas/:objectId
const deletarTarefa = (req, res) => {
  const { objectId } = req.params;

  if (!obterPorId(objectId)) {
    return res.status(404).json({ error: 'Tarefa não encontrada.' });
  }

  remover(objectId);
  return res.status(204).send();
};

module.exports = {
  criarTarefa,
  listarTarefas,
  obterTarefa,
  atualizarTarefa,
  deletarTarefa,
};
