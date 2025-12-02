// Exercício 02: Peça ao usuário para digitar 10 números, calcule a soma e a média desses números, e exiba os resultados.
let soma = 0;

for (let i = 0; i < 10; i++) {
    soma += Number(prompt("Digite um número:"));
}

document.write("Soma = " + soma);
document.write("<br>Média = " + (soma / 10));