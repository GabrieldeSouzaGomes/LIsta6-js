// Exercício 03: Solicite ao usuário que insira 7 números, calcule a soma e a média desses números, e exiba os resultados.
let soma = 0;

for (let i = 0; i < 7; i++) {
    soma += Number(prompt("Digite um número:"));
}

document.write("Média = " + (soma / 7));
document.write("<br>Soma = " + soma);