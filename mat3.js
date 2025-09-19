
const linhas = 3;
const colunas = 4;

let matrizOriginal = [];
for (let i = 0; i < linhas; i++) {
    matrizOriginal[i] = [];
    for (let j = 0; j < colunas; j++) {
        matrizOriginal[i][j] = Math.floor(Math.random() * 100); // números inteiros de 0 a 99
    }
}

let matrizTransposta = [];
for (let i = 0; i < colunas; i++) {
    matrizTransposta[i] = [];
    for (let j = 0; j < linhas; j++) {
        matrizTransposta[i][j] = matrizOriginal[j][i];
    }
}


console.log("Matriz Original:");
matrizOriginal.forEach(linha => console.log(linha.join("\t")));

console.log("\nMatriz Transposta:");
matrizTransposta.forEach(linha => console.log(linha.join("\t")));
