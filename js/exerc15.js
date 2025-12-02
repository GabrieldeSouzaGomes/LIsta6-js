// Exercício 15: Solicite ao usuário que insira 5 nomes, armazene-os em um array e exiba os nomes em ordem alfabética.
let nomes = [];

for (let i = 0; i < 5; i++) {
    nomes.push(prompt("Digite um nome:"));
}

nomes.sort();

document.write("Nomes em ordem alfabética:<br>");
document.write(nomes.join("<br>"));
