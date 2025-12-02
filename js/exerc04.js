// Exercício 04: Peça ao usuário para digitar 5 números e conte quantos são pares e quantos são ímpares. Exiba os resultados.
let pares = 0;

for (let i = 0; i < 5; i++) {
    if (Number(prompt("Digite um número:")) % 2 === 0) {
        pares++;
    }
}

document.write("Quantidade de pares: " + pares);
document.write("<br>Quantidade de ímpares: " + (5 - pares));