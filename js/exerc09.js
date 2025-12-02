// Exercício 09: Solicite ao usuário que insira 10 números e conte quantos são positivos, negativos e neutros. Exiba os resultados.
let pos = 0, neg = 0;

for (let i = 0; i < 10; i++) {
    let n = Number(prompt("Digite um número:"));
    if (n > 0) pos++;
    else if (n < 0) neg++;
}

document.write("Positivos: " + pos + "<br>");
document.write("Negativos: " + neg);
document.write("Neutros: " + (10 - pos - neg));