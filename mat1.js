
const linhas = 10;
const colunas = 15;
let MAT = [];


for (let i = 0; i < linhas; i++) {
    MAT[i] = [];
    for (let j = 0; j < colunas; j++) {
        MAT[i][j] = Math.floor(Math.random() * 101); // 0 a 100
    }
}


console.log("Matriz MAT:");
for (let i = 0; i < linhas; i++) {
    console.log(MAT[i].join("\t"));
}


console.log("\n--- Soma das Linhas ---");
for (let i = 0; i < linhas; i++) {
    let somaLinha = 0;
    for (let j = 0; j < colunas; j++) {
        somaLinha += MAT[i][j];
    }
    let tipo = somaLinha % 2 === 0 ? "PAR" : "ÍMPAR";
    console.log(`Linha ${i}: Soma = ${somaLinha} → ${tipo}`);
}

// Soma das colunas
console.log("\n--- Soma das Colunas ---");
for (let j = 0; j < colunas; j++) {
    let somaColuna = 0;
    for (let i = 0; i < linhas; i++) {
        somaColuna += MAT[i][j];
    }
    let tipo = somaColuna % 2 === 0 ? "PAR" : "ÍMPAR";
    console.log(`Coluna ${j}: Soma = ${somaColuna} → ${tipo}`);
}
