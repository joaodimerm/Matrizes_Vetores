const tamanho = 50;
let matriz = [];
let diagonal = [];


for (let i = 0; i < tamanho; i++) {
    matriz[i] = [];
    for (let j = 0; j < tamanho; j++) {
        
        matriz[i][j] = parseFloat((Math.random() * 100).toFixed(2));
    }
}


for (let i = 0; i < tamanho; i++) {
    diagonal.push(matriz[i][i]);
}

// Exibindo o vetor da diagonal principal
console.log("Vetor da diagonal principal:");
console.log(diagonal);
