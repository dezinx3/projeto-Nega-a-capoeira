const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());

const projetos = [
  {
    nome: "Capoeira na Escola",
    descricao: "Projeto social que leva a capoeira para escolas públicas, promovendo disciplina, respeito e cultura afro-brasileira.",
    imagem: "https://images.unsplash.com/photo-1607746882042-944635dfe10e"
  },
  {
    nome: "Roda Comunitária",
    descricao: "Rodas abertas em praças públicas para fortalecer a cultura e integrar a comunidade.",
    imagem: "https://images.unsplash.com/photo-1599058917212-d750089bc07c"
  }
];

const eventos = [
  {
    titulo: "Batizado de Capoeira",
    data: "20/04/2026",
    local: "Ginásio Municipal",
    imagem: "https://images.unsplash.com/photo-1547045662-4c2c4b8f5e6d"
  },
  {
    titulo: "Roda Cultural Aberta",
    data: "05/05/2026",
    local: "Praça Central",
    imagem: "https://images.unsplash.com/photo-1520975916090-3105956dac38"
  }
];

app.get("/api/projetos", (req, res) => {
  res.json(projetos);
});

app.get("/api/eventos", (req, res) => {
  res.json(eventos);
});

app.get("/api/info", (req, res) => {
  res.json({
    nome: "Capoeira Viva",
    missao: "Promover cultura, inclusão social e educação através da capoeira."
  });
});

app.listen(3000, () => {
  console.log("Servidor rodando em http://localhost:3000");
});
