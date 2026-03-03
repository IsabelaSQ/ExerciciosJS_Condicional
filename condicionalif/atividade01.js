import leia from 'readline-sync';

let numeroA = leia.questionInt('Digite o número A: ');
let numeroB = leia.questionInt('Digite o número B: ');
let numeroC = leia.questionInt('Digite o numero C: ');

let soma = numeroA + numeroB;

if (soma > numeroC) {
    console.log(`${numeroA} + ${numeroB} = ${soma} > ${numeroC} `);
    console.log('A soma de A + B é Maior do que C');
} else if (soma < numeroC) {
  console.log(`${numeroA} + ${numeroB} = ${soma} < ${numeroC}`);
  console.log("A Soma de A + B é Menor do que C");
} else {
  console.log(`${numeroA} + ${numeroB} = ${soma} = ${numeroC}`);
  console.log("A Soma de A + B é Igual a C");
}