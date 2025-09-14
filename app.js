const express = require("express");
const path = require("path");

const app = express();
const PORT = 3000;

// Configurações
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));
app.use(express.static(path.join(__dirname, "public")));
app.use(express.urlencoded({ extended: true }));

// Middleware para logar data, hora e rota
app.use((req, res, next) => {
  const dataHora = new Date().toLocaleString("pt-BR");
  console.log(`[${dataHora}] Rota acessada: ${req.method} ${req.url}`);
  next();
});

// Rotas
app.get("/", (req, res) => {
  res.render("index");
});

app.get("/sobre", (req, res) => {
  res.render("sobre");
});

app.get("/seu_problema", (req, res) => {
  res.render("formulario");
});

app.post("/resposta_problema", (req, res) => {
  const { peso, altura } = req.body;

  if (!peso || !altura) {
    return res.status(400).send("Por favor, preencha todos os campos!");
  }

  const imc = (peso / (altura * altura)).toFixed(2);
  let classificacao = "";

  if (imc < 18.5) classificacao = "Abaixo do peso";
  else if (imc < 24.9) classificacao = "Peso normal";
  else if (imc < 29.9) classificacao = "Sobrepeso";
  else classificacao = "Obesidade";

  res.render("resposta", { imc, classificacao });
});

// Middleware 404
app.use((req, res, next) => {
  res.status(404).send("Erro 404 - Página não encontrada");
});

// Middleware para erros gerais
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).send("Erro interno no servidor");
});

app.listen(PORT, () => {
  console.log(`Servidor rodando em http://localhost:${PORT}`);
});
