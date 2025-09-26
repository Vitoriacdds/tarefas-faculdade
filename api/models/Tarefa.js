// api/models/Tarefa.js
class Tarefa {
  constructor(descricao, concluida = false) {
    this.descricao = String(descricao).trim();
    this.concluida = Boolean(concluida);
    this.createdAt = new Date().toISOString();
  }
}

module.exports = Tarefa;
