import { createArray } from '../../shared/utils/data.utils';
import { Cell, Grid } from '../models/game-rules.models';

export const stampPattern = (rows: number, cols: number, cells: [number, number][]): Grid => {
  const grid: Grid = createArray(rows, () => createArray(cols, () => Cell.DEAD));
  const offsetRow = Math.floor(rows / 2 - Math.max(...cells.map(([row]) => row)) / 2);
  const offsetCol = Math.floor(cols / 2 - Math.max(...cells.map(([, col]) => col)) / 2);

  for (const [currentRow, currentCol] of cells) {
    const gridRow = currentRow + offsetRow;
    const gridCol = currentCol + offsetCol;

    if (gridRow >= 0 && gridRow < rows && gridCol >= 0 && gridCol < cols) {
      grid[gridRow][gridCol] = Cell.ALIVE;
    }
  }

  return grid;
};
