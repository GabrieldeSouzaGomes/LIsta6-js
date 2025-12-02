// Exercício 05: Solicite ao usuário que insira 5 números e determine o maior e o menor número entre eles. Exiba os resultados.
let nums = [];

for (let i = 0; i < 5; i++) {
    nums.push(Number(prompt("Digite um número:")));
}

let maior = Math.max(...nums);
let menor = Math.min(...nums);

document.write("Maior: " + maior + "<br>");
document.write("Menor: " + menor);
