const linhas = 3;
const colunas = 3;


let A = [];
for (let i = 0; i < linhas; i++) {
    A[i] = [];
    for (let j = 0; j < colunas; j++) {
        A[i][j] = Math.floor(Math.random() * 10); // 0 a 9
    }
}


let B = [];
for (let i = 0; i < linhas; i++) {
    B[i] = [];
    for (let j = 0; j < colunas; j++) {
        B[i][j] = Math.floor(Math.random() * 10);
    }
}


let C = [];
for (let i = 0; i < linhas; i++) {
    C[i] = [];
    for (let j = 0; j < colunas; j++) {
        C[i][j] = A[i][j] + B[i][j];
    }
}


console.log("Matriz A:");
A.forEach(linha => console.log(linha.join("\t")));

console.log("\nMatriz B:");
B.forEach(linha => console.log(linha.join("\t")));

console.log("\nMatriz Soma (A + B):");
C.forEach(linha => console.log(linha.join("\t")));
