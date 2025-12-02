// Exercício 11: Solicite ao usuário que insira 10 números e calcule a soma dos números positivos e a soma dos números negativos. Exiba os resultados.
let somaPos = 0, somaNeg = 0;

for (let i = 0; i < 10; i++) {
    let n = Number(prompt("Digite um número:"));
    if (n > 0) somaPos += n;
    else if (n < 0) somaNeg += n;
}

document.write("Soma dos positivos: " + somaPos + "<br>");
document.write("Soma dos negativos: " + somaNeg);
