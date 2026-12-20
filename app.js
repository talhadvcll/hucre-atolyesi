(function () {
  "use strict";

  const SIZE = 24;
  const board = document.querySelector("#board");
  const populationDisplay = document.querySelector("#population");
  const generationDisplay = document.querySelector("#generation");
  const playButton = document.querySelector("#play-button");
  const playLabel = document.querySelector("#play-label");
  const runStatus = document.querySelector("#run-status");
  const speedInput = document.querySelector("#speed");
  const speedValue = document.querySelector("#speed-value");
  let grid = LifeGame.createGrid(SIZE, SIZE);
  let generation = 0;
  let timer = null;
  let running = false;
  const cells = [];

  function updateCell(row, column) {
    const cell = cells[row][column];
    const alive = grid[row][column];
    cell.classList.toggle("is-alive", alive);
    cell.setAttribute("aria-pressed", String(alive));
    cell.setAttribute("aria-label", `Satır ${row + 1}, sütun ${column + 1}: ${alive ? "canlı" : "ölü"}`);
  }

  function render() {
    for (let row = 0; row < SIZE; row += 1) {
      for (let column = 0; column < SIZE; column += 1) updateCell(row, column);
    }
    populationDisplay.textContent = String(LifeGame.population(grid));
    generationDisplay.textContent = String(generation);
  }

  function createBoard() {
    const fragment = document.createDocumentFragment();
    for (let row = 0; row < SIZE; row += 1) {
      cells[row] = [];
      for (let column = 0; column < SIZE; column += 1) {
        const cell = document.createElement("button");
        cell.type = "button";
        cell.className = "cell";
        cell.tabIndex = row === 0 && column === 0 ? 0 : -1;
        cell.setAttribute("aria-pressed", "false");
        cell.dataset.row = String(row);
        cell.dataset.column = String(column);
        cell.addEventListener("click", () => {
          setActiveCell(row, column);
          grid[row][column] = !grid[row][column];
          updateCell(row, column);
          populationDisplay.textContent = String(LifeGame.population(grid));
        });
        cells[row][column] = cell;
        fragment.append(cell);
      }
    }
    board.append(fragment);
  }

  function setActiveCell(row, column) {
    cells.forEach((cellRow) => cellRow.forEach((cell) => { cell.tabIndex = -1; }));
    cells[row][column].tabIndex = 0;
  }

  function setRunning(value) {
    running = value;
    playButton.setAttribute("aria-label", running ? "Simülasyonu duraklat" : "Simülasyonu başlat");
    playLabel.textContent = running ? "Duraklat" : "Başlat";
    playButton.querySelector(".button-icon").textContent = running ? "Ⅱ" : "▶";
    runStatus.textContent = running ? "ÇALIŞIYOR" : "DURAKLATILDI";
    runStatus.parentElement.classList.toggle("is-running", running);
    if (timer !== null) window.clearInterval(timer);
    timer = running ? window.setInterval(step, 1000 / Number(speedInput.value)) : null;
  }

  function step() {
    grid = LifeGame.nextGeneration(grid);
    generation += 1;
    render();
  }

  playButton.addEventListener("click", () => setRunning(!running));
  document.querySelector("#step-button").addEventListener("click", step);
  speedInput.addEventListener("input", () => {
    speedValue.value = `${speedInput.value} adım/sn`;
    speedValue.textContent = speedValue.value;
    if (running) setRunning(true);
  });

  document.querySelectorAll("[data-pattern]").forEach((button) => {
    button.addEventListener("click", () => {
      grid = LifeGame.placePreset(grid, button.dataset.pattern);
      render();
    });
  });
  document.querySelector("#random-button").addEventListener("click", () => {
    grid = LifeGame.randomGrid(SIZE, SIZE);
    generation = 0;
    render();
  });
  document.querySelector("#clear-button").addEventListener("click", () => {
    grid = LifeGame.createGrid(SIZE, SIZE);
    generation = 0;
    render();
  });

  board.addEventListener("keydown", (event) => {
    const movements = {
      ArrowUp: [-1, 0], ArrowDown: [1, 0],
      ArrowLeft: [0, -1], ArrowRight: [0, 1]
    };
    const movement = movements[event.key];
    if (!movement) return;
    const activeCell = event.target.closest(".cell");
    if (!activeCell) return;
    event.preventDefault();
    const row = Number(activeCell.dataset.row);
    const column = Number(activeCell.dataset.column);
    const nextRow = Math.max(0, Math.min(SIZE - 1, row + movement[0]));
    const nextColumn = Math.max(0, Math.min(SIZE - 1, column + movement[1]));
    setActiveCell(nextRow, nextColumn);
    cells[nextRow][nextColumn].focus();
  });
  document.addEventListener("keydown", (event) => {
    if (event.code !== "Space" || event.repeat ||
        (event.target instanceof Element && event.target.matches("button, input, textarea, select, [contenteditable=true]"))) return;
    event.preventDefault();
    setRunning(!running);
  });

  createBoard();
  render();
})();
