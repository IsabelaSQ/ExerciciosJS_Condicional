import leia from 'readline-sync';

let codigo = leia.questionInt("Codigo do Produto: ");
let quantidade = leia.questionInt("Quantidade: ");

let produto = "";
let preco = 0;

if (codigo === 1) {
  produto = "Cachorro Quente";
  preco = 10.00;
} else if (codigo === 2) {
  produto = "X-Salada";
  preco = 15.00;
} else if (codigo === 3) {
  produto = "X-Bacon";
  preco = 18.00;
} else if (codigo === 4) {
  produto = "Bauru";
  preco = 12.00;
} else if (codigo === 5) {
  produto = "Refrigerante";
  preco = 8.00;
} else if (codigo === 6) {
  produto = "Suco de Laranja";
  preco = 13.00;
} else {
  console.log("Codigo invalido");
}

let total = quantidade * preco;

if (produto !== "") {
  console.log("Produto:", produto);
  console.log("Valor total: R$", total.toFixed(2));
}