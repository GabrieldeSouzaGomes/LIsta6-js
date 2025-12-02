// Exercício 07: Solicite ao usuário que insira 10 números e conte quantos são positivos e quantos são negativos. Exiba os resultados.
let positivos = 0;

for (let i = 0; i < 10; i++) {
    if (Number(prompt("Digite um número:")) > 0) {
        positivos++;
    }
}

document.write("Positivos: " + positivos);
document.write("<br>Negativos: " + (10 - positivos));