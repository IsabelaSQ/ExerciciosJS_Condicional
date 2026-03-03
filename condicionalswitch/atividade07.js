import leia from 'readline-sync';

let numero1 = leia.questionFloat("Digite o 1º numero: ");
let numero2 = leia.questionFloat("Digite o 2º numero: ");
let operacao = leia.questionInt("Operacao (1-Soma, 2-Sub, 3-Mult, 4-Div): ");

if (operacao === 1) {
  console.log(`${numero1} + ${numero2} = ${numero1 + numero2}`);
} else if (operacao === 2) {
  console.log(`${numero1} - ${numero2} = ${numero1 - numero2}`);
} else if (operacao === 3) {
  console.log(`${numero1} * ${numero2} = ${numero1 * numero2}`);
} else if (operacao === 4) {
  console.log(`${numero1} / ${numero2} = ${numero1 / numero2}`);
} else {
  console.log("Operacao invalida!");
}