import express from "express";
import cors from 'cors';
import { Produto } from "./models/Produtos.js";

const app = express();

const port = 3000;

app.use(express.json());
app.use(cors());
app.use(express.urlencoded({extended: true}));


// Rota De Criação
app.post("/cadastro", function (req, res) {
  const { nome, preco, descricao } = req.body;

  // validar

  if (!nome || !preco || !descricao) {
    return res.status(400).json({ erro: "Preencha todos os campos" });
  }

  Produto.create({ nome, preco, descricao })
    .then((produto) => {
      res

        .status(201)

        .json({
          mensagem: "Produto cadastrado com sucesso",

          produto,
        });
    })
    .catch(() => {
      res.status(500).json({ erro: "Erro ao cadastrar o produtos" });
    });
});

// Rota De deletar
app.delete("/delete/:id", function (req, res) {
  
  Produto.destroy({ where: { id: req.params.id } })

    .then((linhasAfetadas) => {
      if (linhasAfetadas === 0) {
        return res.status(404).json({ erro: "Produto não encontrado" });
      }

      res.status(200).send();
    })

    .catch(() => {
      res.status(500).json({ erro: "Erro ao apagar o produto" });
    });
});

// Rota de Atualização

app.patch("/atualizar/:id", function (req, res) {
  Produto.update(
    {
      nome: req.body.nome,
      preco: req.body.preco,
      descricao: req.body.descricao,
    },

    { where: { id: req.params.id } },
  )

    .then(([linhasAfetadas]) => {
      if (linhasAfetadas === 0) {
        return res.status(404).json({ erro: "Produto não encontrado" });
      }

      res.status(200).json({ mensagem: "Produto atualizado com sucesso" });
    })

    .catch(() => {
      res.status(500).json({ erro: "Erro ao atualizar o produto" });
    });
});

// ROTA DE LEITURA

app.get("/", function (req, res) {
  Produto.findAll()
    .then((produtos) => {
      res.status(200).json(produtos);
    })

    .catch(() => {
      res.status(500).json({ erro: "Erro ao buscar os produtos" });
    });
});

// escutar

app.listen(port, function () {
  console.log("Servidor rodando");
});

