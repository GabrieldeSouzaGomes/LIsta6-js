// Exercício 08: Peça ao usuário para digitar 5 números e calcule a média dos números pares e a média dos números ímpares. Exiba os resultados.
let somaP = 0, qtdP = 0;
let somaI = 0, qtdI = 0;

for (let i = 0; i < 5; i++) {
    let n = Number(prompt("Digite um número:"));
    if (n % 2 === 0) {
        somaP += n;
        qtdP++;
    } else {
        somaI += n;
        qtdI++;
    }
}

document.write("Média dos pares: " + (qtdP ? somaP / qtdP : 0) + "<br>");
document.write("Média dos ímpares: " + (qtdI ? somaI / qtdI : 0));
