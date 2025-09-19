
const linhasA = 2;
const colunasA = 3;
const linhasB = 3;
const colunasB = 2;

if (colunasA !== linhasB) {
    console.log("Não é possível multiplicar: colunas de A ≠ linhas de B.");
} else {
  
    let A = [];
    for (let i = 0; i < linhasA; i++) {
        A[i] = [];
        for (let j = 0; j < colunasA; j++) {
            A[i][j] = Math.floor(Math.random() * 10); // números de 0 a 9
        }
    }

 
    let B = [];
    for (let i = 0; i < linhasB; i++) {
        B[i] = [];
        for (let j = 0; j < colunasB; j++) {
            B[i][j] = Math.floor(Math.random() * 10);
        }
    }

    
    let resultado = [];
    for (let i = 0; i < linhasA; i++) {
        resultado[i] = [];
        for (let j = 0; j < colunasB; j++) {
            resultado[i][j] = 0;
            for (let k = 0; k < colunasA; k++) {
                resultado[i][j] += A[i][k] * B[k][j];
            }
        }
    }

    // Mostrar as matrizes
    console.log("Matriz A:");
    A.forEach(linha => console.log(linha.join("\t")));

    console.log("\nMatriz B:");
    B.forEach(linha => console.log(linha.join("\t")));

    console.log("\nMatriz Resultado (A x B):");
    resultado.forEach(linha => console.log(linha.join("\t")));
}
