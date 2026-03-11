import { Cell, Grid } from '../app/game/models/game-rules.models';
import { expect } from 'vitest';

export const getAliveCellsCount = (grid: Grid): number =>
  grid.reduce(
    (totalAliveCountForGrid, row) =>
      row.reduce(
        (aliveCountForRow, cell) => (cell === Cell.ALIVE ? aliveCountForRow + 1 : aliveCountForRow),
        totalAliveCountForGrid,
      ),
    0,
  );

/**
 * Asserts valid state for each cell to ensure only 1 and 0s can be values. */
export const expectGridCellsToHaveValidValues = (grid: Grid): void => {
  expect(grid.every((row) => row.every((cell) => cell === Cell.DEAD || cell === Cell.ALIVE))).toBe(
    true,
  );
};
