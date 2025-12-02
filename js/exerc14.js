// Exercício 14: Peça ao usuário para digitar 7 números e armazene-os em um array. Em seguida, exiba os números pares e ímpares separadamente.
let nums = [];

for (let i = 0; i < 7; i++) {
    nums.push(Number(prompt("Digite um número:")));
}

document.write("<h3>Números pares:</h3>");
nums.forEach(n => {
    if (n % 2 === 0) document.write(n + "<br>");
});
document.write("<h3>Números ímpares:</h3>");
nums.forEach(n => {
    if (n % 2 !== 0) document.write(n + "<br>");
}); 