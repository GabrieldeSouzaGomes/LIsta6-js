// Exercício 10: Peça ao usuário para digitar 5 números e verifique se algum deles é zero. Exiba uma mensagem indicando se existe ou não um número zero entre os digitados.
let temZero = false;

for (let i = 0; i < 5; i++) {
    if (Number(prompt("Digite um número:")) === 0) {
        temZero = true;
    }
}

document.write(temZero ? "Existe zero." : "Não existe zero.");
