if (typeof document !== "undefined") {
  import("./style.css").then(() => {
    const app = document.querySelector<HTMLParagraphElement>("#app");
    if (app) {
      app.textContent = "If you can see this, Tailwind is working.";
    }
  });
}

console.log("Hello from src/main.ts");

let col: number = 10;
let row: number = 8;
let matrix: number[][] = [];

function crearMatriz(col: number, row: number, matrix: number[][]): number[][]{
  for (let i = 0; i < row; i++){
    let currentRow: number[] = []
    for (let j = 0; j < col; j++){
      currentRow[j] = 0; 
    }
    matrix.push(currentRow);
  }

  return matrix;
}

function mostrarMatriz(matrix: number[][]): string[][]{
  let col: number = 10;
  let row: number = 8;
  let newMatrix: string[][] = [];
  for (let i = 0; i < row; i++){
    let currentRow: string[] = [];
    for (let j = 0; j < col; j++){
      if (matrix[i][j] === 0) currentRow.push("L");
      if (matrix[i][j] === 1) currentRow.push("X");
    }
    newMatrix.push(currentRow); 
  }
  return newMatrix;
}

function reservarAsiento(col: number, row: number, matrix: number[][]):string | number[][]{
  if (matrix[row][col] === 1) return "Asiento ocupado, elija otro.";
  if (typeof matrix[row][col] === "undefined") return "El asiento elegido no existe";
  if (matrix[row][col] === 0) {
    matrix[row][col] = 1;
    console.log("Asiento reservado exitosamente");
  } 

  return matrix;
}

function contarAsientos(matrix: number[][]): string{
  let col = 10;
  let row = 8;

  let asientosLibres = 0
  let asientosOcupados = 0

  for (let i = 0; i < row; i++){
    for (let j = 0; j < col; j++){
      if (matrix[i][j] === 1) asientosOcupados++;
      if (matrix[i][j] === 0) asientosLibres++;
    }
  }
  return "Asientos libres: " + asientosLibres + " Asientos ocupados: " + asientosOcupados;
}

function buscarAsientosLibresContiguos(matrix: number[][]){
  let row = matrix.length;
  let col = matrix[0].length;

  for (let i = 0; i < row; i++){
    for (let j = 0; j < col - 1; j++){
      let actual = (matrix[i][j] === 0);
      let siguiente = (matrix[i][j + 1] === 0);
      if (actual && siguiente) return "Primera coincidencia en Fila " + (i) + " Asientos en columnas " + j + " y " + (j + 1);
    }
  }
  return "No se encontraron dos asientos contiguos";
}

matrix = crearMatriz(col, row, matrix);

// let newMatrix: string[][] = mostrarMatriz(matrix);

reservarAsiento(0, 1, matrix);
reservarAsiento(0, 2, matrix);
reservarAsiento(0, 3, matrix);
reservarAsiento(0, 4, matrix);
reservarAsiento(1, 1, matrix);
reservarAsiento(2, 1, matrix);
reservarAsiento(3, 2, matrix);
reservarAsiento(4, 2, matrix);
reservarAsiento(4, 3, matrix);
reservarAsiento(4, 4, matrix);
reservarAsiento(0, 0, matrix);
reservarAsiento(1, 0, matrix);
reservarAsiento(3, 0, matrix);
reservarAsiento(5, 0, matrix);
reservarAsiento(7, 0, matrix);
reservarAsiento(9, 0, matrix);
// console.table(reservarAsiento(1, 1, matrix));

console.table(matrix);
console.log(buscarAsientosLibresContiguos(matrix));

export {};
