// Exercício 06: Peça ao usuário para digitar 10 números, armazene-os em um array, e exiba os números em ordem crescente e decrescente.
let nums = [];

for (let i = 0; i < 10; i++) {
    nums.push(Number(prompt("Digite um número:")));
}

nums.sort((a, b) => a - b);

document.write("Ordem crescente:<br>" + nums.join("<br>"));
document.write("<br>Ordem decrescente:<br>" + nums.reverse().join("<br>"));