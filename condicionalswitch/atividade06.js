import leia from 'readline-sync';

let nome = leia.question("Nome do colaborador: ");
let codigo = leia.questionInt("Codigo do cargo: ");
let salario = leia.questionFloat("Salario: ");

let cargo = "";
let percentual = 0;

if (codigo === 1) {
  cargo = "Gerente";
  percentual = 0.10;
} else if (codigo === 2) {
  cargo = "Vendedor";
  percentual = 0.07;
} else if (codigo === 3) {
  cargo = "Supervisor";
  percentual = 0.09;
} else if (codigo === 4) {
  cargo = "Motorista";
  percentual = 0.06;
} else if (codigo === 5) {
  cargo = "Estoquista";
  percentual = 0.05;
} else if (codigo === 6) {
  cargo = "Tecnico de TI";
  percentual = 0.08;
} else {
  console.log("Codigo invalido");
}

let novoSalario = salario + (salario * percentual);

if (cargo !== "") {
  console.log("Nome do colaborador:", nome);
  console.log("Cargo:", cargo);
  console.log("Salario reajustado: R$", novoSalario.toFixed(2));
}