// api/routes/tarefasRoutes.js
const express = require('express');
const {
  criarTarefa,
  listarTarefas,
  obterTarefa,
  atualizarTarefa,
  deletarTarefa,
} = require('../controllers/tarefasController');

const router = express.Router();

router
  .route('/')
  .post(criarTarefa)
  .get(listarTarefas);

router
  .route('/:objectId')
  .get(obterTarefa)
  .put(atualizarTarefa)
  .delete(deletarTarefa);

module.exports = router;
