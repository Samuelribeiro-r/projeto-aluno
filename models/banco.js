// inportando o sequelize ma biblioteca
import { Sequelize } from "sequelize";

export const sequelize = new Sequelize("db_produtos", "root", "", {
  host: "localhost",
  dialect: "mysql",
});

sequelize

  .authenticate()

 // Se der certo → executa o .then()
  .then(function () {
    console.log("banco de dados conectado com sucesso!");
  })

  //Se der erro → executa o .catch()
  .catch(function (erro) {
    console.log("Erro ao conectar com banco: " + erro);
  });
