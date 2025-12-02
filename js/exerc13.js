// Exercício 13: Solicite ao usuário que insira 10 números e conte quantos estão no intervalo entre 10 e 50 (inclusive). Exiba o resultado.
let qtd = 0;

for (let i = 0; i < 10; i++) {
    let n = Number(prompt("Digite um número:"));
    if (n >= 10 && n <= 50) qtd++;
}

document.write("Quantidade entre 10 e 50: " + qtd);
