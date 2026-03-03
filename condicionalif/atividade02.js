import leia from 'readline-sync'
 
let numero = leia.questionInt('Digite um número: ')

let parOuImpar;
let negativoPositivo;

if (numero % 2 === 0) {
  parOuImpar = "par";
} else {
  parOuImpar = "ímpar";
}

if (numero >= 0) {
  negativoPositivo = "positivo";
} else {
  negativoPositivo = "negativo";
}

console.log(`O Número ${numero} é ${parOuImpar} e ${negativoPositivo}!`);