// Exercício 12: Peça ao usuário para digitar 5 números, armazene-os em um array, e exiba os números em ordem crescente e decrescente.
let nums = [];

for (let i = 0; i < 5; i++) {
    nums.push(Number(prompt("Digite um número:")));
}

nums.sort((a, b) => b - a);

document.write("Ordem decrescente:<br>" + nums.join("<br>"));
document.write("<br>Ordem crescente:<br>" + nums.reverse().join("<br>"));