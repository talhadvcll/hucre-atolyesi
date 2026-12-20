"use strict";

const test = require("node:test");
const assert = require("node:assert/strict");
const { createGrid, nextGeneration, population, placePreset, randomGrid } = require("../game.js");

function aliveAt(grid, coordinates) {
  for (const [row, column] of coordinates) grid[row][column] = true;
  return grid;
}

test("grid starts empty and counts live cells", () => {
  const grid = createGrid(4, 5);
  assert.equal(population(grid), 0);
  grid[1][3] = true;
  grid[2][4] = true;
  assert.equal(population(grid), 2);
});

test("a block is a stable still life", () => {
  const grid = placePreset(createGrid(6, 6), "block", 3, 3);
  assert.equal(population(grid), 4);
  assert.deepEqual(nextGeneration(grid), grid);
});

test("a blinker alternates orientation in simultaneous steps", () => {
  const grid = aliveAt(createGrid(5, 5), [[2, 1], [2, 2], [2, 3]]);
  const vertical = nextGeneration(grid);
  assert.deepEqual(
    vertical.flatMap((row, r) => row.flatMap((cell, c) => cell ? [[r, c]] : [])),
    [[1, 2], [2, 2], [3, 2]]
  );
  assert.deepEqual(nextGeneration(vertical), grid);
});

test("finite boundaries do not wrap around the grid", () => {
  const grid = aliveAt(createGrid(5, 5), [[0, 0], [0, 1], [1, 0]]);
  assert.equal(nextGeneration(grid)[4][4], false);
  assert.equal(nextGeneration(grid)[0][0], true);
});

test("presets clip cells that fall outside the finite board", () => {
  const grid = placePreset(createGrid(3, 3), "glider", 0, 0);
  assert.equal(population(grid), 3);
  assert.throws(() => placePreset(grid, "missing"), /Bilinmeyen örüntü/);
});

test("random grids use the requested density and validate it", () => {
  const randomValues = [0.1, 0.4, 0.2, 0.9];
  const grid = randomGrid(2, 2, 0.3, () => randomValues.shift());
  assert.deepEqual(grid, [[true, false], [true, false]]);
  assert.throws(() => randomGrid(1, 1, 1.1), /Yoğunluk/);
  assert.throws(() => randomGrid(0, 1), RangeError);
});

test("grid dimensions must be positive integers", () => {
  assert.throws(() => createGrid(0, 2), RangeError);
  assert.throws(() => createGrid(2, 1.5), RangeError);
});
