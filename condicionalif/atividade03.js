import leia from 'readline-sync'

let nome = leia.question("Digite o Nome do doador: ");
let idade = leia.questionInt("Digite a Idade do doador: ");
let primeiraDoacao = leia.question("Primeira doacao de sangue? (true/false): ").toLowerCase() === "true";

let apto = false;

// Regras de aptidão
if (idade >= 18 && idade <= 69) {
  if (idade >= 60 && idade <= 69) {
    if (primeiraDoacao === false) {
      apto = true;
    } else {
      apto = false;
    }
  } else {
    apto = true;
  }
} else {
  apto = false;
}

// Saída
if (apto) {
  console.log(`${nome} está apto para doar sangue!`);
} else {
  console.log(`${nome} não está apto para doar sangue!`);
}

