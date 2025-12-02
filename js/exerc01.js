// Exercício 01: Solicite ao usuário que digite 5 números e armazene-os em um array. Em seguida, exiba os números na ordem inversa.
let nums = [];

for (let i = 0; i < 5; i++) {
    nums.push(Number(prompt("Digite um número:")));
}

document.write("<h3>Ordem inversa:</h3>");
for (let i = nums.length - 1; i >= 0; i--) {
    document.write(nums[i] + "<br>");
}
