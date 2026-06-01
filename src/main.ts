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

// ==========================================
// CONFIGURACIÓN DE LOS DATOS DE PRUEBA
// ==========================================

// 1. Inicializamos la matriz por única vez
matrix = crearMatriz(col, row, matrix);

// 2. Ejecutamos tus reservas iniciales de prueba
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

// ==========================================
// CÓDIGO DE LA INTERFAZ GRÁFICA (HTML/TAILWIND)
// ==========================================

function renderizarInterfaz() {
  const app = document.querySelector<HTMLDivElement>("#app");
  if (!app) return;

  // Inyectamos la estructura HTML limpia con clases de Tailwind
  app.className = "p-6 w-full max-w-4xl mx-auto font-sans text-slate-800";
  app.innerHTML = `
    <h1 class="text-3xl font-bold mb-6 text-center text-indigo-600">Sistema de Reserva de Asientos</h1>
    
    <div class="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8 w-full">
      <button id="btn-contar" class="bg-indigo-500 hover:bg-indigo-600 text-white font-semibold py-2 px-4 rounded-xl shadow transition">
        📊 Contar Asientos
      </button>
      <button id="btn-buscar-contiguos" class="bg-emerald-500 hover:bg-emerald-600 text-white font-semibold py-2 px-4 rounded-xl shadow transition">
        🔍 Buscar Contiguos Libres
      </button>
      <button id="btn-reiniciar" class="bg-rose-500 hover:bg-rose-600 text-white font-semibold py-2 px-4 rounded-xl shadow transition">
        🔄 Reiniciar Sala
      </button>
    </div>

    <div id="pantalla-consola" class="bg-slate-900 text-emerald-400 p-3 rounded-xl font-mono text-sm mb-6 min-h-[48px] flex items-center shadow-inner">
      » Selecciona una acción o haz clic en un asiento para reservarlo.
    </div>

    <div class="bg-white p-6 rounded-2xl shadow-md border border-slate-200 w-full">
      <div class="w-full bg-slate-300 text-slate-600 text-center font-bold py-1 rounded-md mb-8 text-xs tracking-widest uppercase">
        PANTALLA / ESCENARIO
      </div>
      
      <div id="mapa-asientos" class="grid gap-2 justify-center overflow-x-auto pb-4"></div>
    </div>
  `;

  const mapaAsientos = document.getElementById("mapa-asientos")!;
  const pantallaConsola = document.getElementById("pantalla-consola")!;
  const btnContar = document.getElementById("btn-contar")!;
  const btnBuscar = document.getElementById("btn-buscar-contiguos")!;
  const btnReiniciar = document.getElementById("btn-reiniciar")!;

  function actualizarMapaVisual() {
    const matrizVisual = mostrarMatriz(matrix);
    
    mapaAsientos.innerHTML = "";
    mapaAsientos.style.gridTemplateColumns = `repeat(${col}, minmax(0, 1fr))`;

    for (let r = 0; r < row; r++) {
      for (let c = 0; c < col; c++) {
        const estado = matrizVisual[r][c];
        
        const botonAsiento = document.createElement("button");
        botonAsiento.innerText = `${r},${c}`;
        botonAsiento.className = `w-12 h-12 rounded-lg text-[10px] font-bold border transition flex flex-col items-center justify-center shadow-sm
          ${estado === "L" 
            ? "bg-indigo-50 border-indigo-200 text-indigo-600 hover:bg-indigo-500 hover:text-white" 
            : "bg-slate-200 border-slate-300 text-slate-400 cursor-not-allowed"
          }`;

        botonAsiento.onclick = () => {
          if (estado === "X") {
            pantallaConsola.innerText = "» El asiento ya está ocupado.";
            return;
          }
          
          const resultado = reservarAsiento(c, r, matrix);
          
          if (typeof resultado === "string") {
            pantallaConsola.innerText = `» ${resultado}`;
          } else {
            pantallaConsola.innerText = `» ¡Asiento [Fila ${r}, Columna ${c}] reservado exitosamente!`;
            actualizarMapaVisual();
          }
        };

        mapaAsientos.appendChild(botonAsiento);
      }
    }
  }

  btnContar.onclick = () => {
    pantallaConsola.innerText = `» ${contarAsientos(matrix)}`;
  };

  btnBuscar.onclick = () => {
    pantallaConsola.innerText = `» ${buscarAsientosLibresContiguos(matrix)}`;
  };

  btnReiniciar.onclick = () => {
    matrix = [];
    matrix = crearMatriz(col, row, matrix);
    pantallaConsola.innerText = "» Sala reiniciada. Todos los asientos están libres (L).";
    actualizarMapaVisual();
  };

  actualizarMapaVisual();
}

// ==========================================
// INICIALIZACIÓN ASÍNCRONA SEGURA
// ==========================================
if (typeof document !== "undefined") {
  // 1. Cargamos estilos e inicializamos al tener listo el DOM
  document.addEventListener("DOMContentLoaded", () => {
    import("./style.css")
      .then(() => {
        renderizarInterfaz();
        console.log("Tailwind y UI listos de forma correcta.");
      })
      .catch((err) => {
        console.error("Error al cargar el CSS, iniciando UI básica:", err);
        renderizarInterfaz();
      });
  });
}

console.log("Hello from src/main.ts");
export {};