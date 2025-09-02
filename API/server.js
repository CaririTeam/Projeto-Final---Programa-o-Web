const express = require("express");
const cors = require("cors");
const app = express();
const port = 3000;

app.use(cors());
app.use(express.json());

// Lista em memória (dados de exemplo)
let contatos = [
  { id: 1, nome: "João", email: "joao@email.com", telefone: "88988500123" },
  { id: 2, nome: "Maria", email: "maria@email.com", telefone: "88987653214" }
];
let idSeq = 3;

// Buscar todos
app.get("/contatos", (req, res) => {
  res.json(contatos);
});

// Buscar por id
app.get("/contatos/:id", (req, res) => {
  const dado = contatos.find(d => d.id === parseInt(req.params.id));
  if (!dado) return res.status(404).json({ msg: "Não encontrado" });
  res.json(dado);
});

// Criar
app.post("/contatos", (req, res) => {
  const novo = { id: idSeq++, ...req.body };
  contatos.push(novo);
  res.status(201).json(novo);
});

// Atualizar
app.put("/contatos/:id", (req, res) => {
  const index = contatos.findIndex(d => d.id === parseInt(req.params.id));
  if (index === -1) return res.status(404).json({ msg: "Não encontrado" });
  contatos[index] = { id: parseInt(req.params.id), ...req.body };
  res.json(contatos[index]);
});

// Deletar
app.delete("/contatos/:id", (req, res) => {
  contatos = contatos.filter(d => d.id !== parseInt(req.params.id));
  res.json({ msg: "Removido com sucesso" });
});

app.listen(port, () => {
  console.log(`Servidor rodando em http://localhost:${port}`);
});
