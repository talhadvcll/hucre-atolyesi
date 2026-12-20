(function (root, factory) {
  const game = factory();
  if (typeof module === "object" && module.exports) module.exports = game;
  if (root) root.LifeGame = game;
})(typeof globalThis === "object" ? globalThis : this, function () {
  "use strict";

  const PRESETS = {
    block: [[0, 0], [0, 1], [1, 0], [1, 1]],
    blinker: [[0, -1], [0, 0], [0, 1]],
    glider: [[-1, 0], [0, 1], [1, -1], [1, 0], [1, 1]]
  };

  function createGrid(rows, columns, alive = false) {
    if (!Number.isInteger(rows) || !Number.isInteger(columns) || rows < 1 || columns < 1) {
      throw new RangeError("Satır ve sütun sayısı pozitif tam sayı olmalıdır.");
    }
    return Array.from({ length: rows }, () => Array(columns).fill(Boolean(alive)));
  }

  function nextGeneration(grid) {
    const rows = grid.length;
    const columns = rows ? grid[0].length : 0;
    const next = createGrid(rows, columns);

    for (let row = 0; row < rows; row += 1) {
      for (let column = 0; column < columns; column += 1) {
        let neighbors = 0;
        for (let rowOffset = -1; rowOffset <= 1; rowOffset += 1) {
          for (let columnOffset = -1; columnOffset <= 1; columnOffset += 1) {
            if (rowOffset === 0 && columnOffset === 0) continue;
            const neighborRow = row + rowOffset;
            const neighborColumn = column + columnOffset;
            if (neighborRow >= 0 && neighborRow < rows &&
                neighborColumn >= 0 && neighborColumn < columns &&
                grid[neighborRow][neighborColumn]) neighbors += 1;
          }
        }
        next[row][column] = neighbors === 3 || (grid[row][column] && neighbors === 2);
      }
    }
    return next;
  }

  function population(grid) {
    return grid.reduce((total, row) => total + row.reduce((count, cell) => count + Number(Boolean(cell)), 0), 0);
  }

  function placePreset(grid, name, centerRow = Math.floor(grid.length / 2), centerColumn = Math.floor((grid[0] || []).length / 2)) {
    const pattern = PRESETS[name];
    if (!pattern) throw new RangeError(`Bilinmeyen örüntü: ${name}`);
    const next = grid.map((row) => row.slice());
    for (const [rowOffset, columnOffset] of pattern) {
      const row = centerRow + rowOffset;
      const column = centerColumn + columnOffset;
      if (row >= 0 && row < next.length && column >= 0 && column < (next[row] || []).length) {
        next[row][column] = true;
      }
    }
    return next;
  }

  function randomGrid(rows, columns, density = 0.28, random = Math.random) {
    if (!Number.isInteger(rows) || !Number.isInteger(columns) || rows < 1 || columns < 1) {
      throw new RangeError("Satır ve sütun sayısı pozitif tam sayı olmalıdır.");
    }
    if (!Number.isFinite(density) || density < 0 || density > 1) throw new RangeError("Yoğunluk 0 ile 1 arasında olmalıdır.");
    return Array.from({ length: rows }, () =>
      Array.from({ length: columns }, () => random() < density));
  }

  return { PRESETS, createGrid, nextGeneration, population, placePreset, randomGrid };
});
