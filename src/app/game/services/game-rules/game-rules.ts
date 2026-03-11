import { Injectable } from '@angular/core';
import { Cell, Grid } from '../../models/game-rules.models';
import { PatternId } from '../../models/patterns';
import { createArray } from '../../../shared/utils/data.utils';
import { PATTERN_STRATEGIES } from '../../patterns/pattern-strategies';

// A global singleton defining the rules of the game. Must be pure and testable without any mocks as it's pure business (or game) logic without any external dependencies. This the game rules can be controlled from one place and not be coupled to UI as they by themselves have nothing to do with the UI.
@Injectable({ providedIn: 'root' })
export class GameRulesService {
  public createEmptyGrid(rows: number, cols: number): Grid {
    return createArray(rows, () => createArray(cols, () => Cell.DEAD));
  }

  public createPatternGrid(patternId: PatternId, rows: number, cols: number): Grid {
    const createGrid = PATTERN_STRATEGIES[patternId];
    return createGrid(rows, cols);
  }

  public getNextGeneration(currentGrid: Grid): Grid {
    return currentGrid.map((row, rowIndex) =>
      row.map((cell, columnIndex) => {
        const neighbors = this.getNeighboursCount(currentGrid, rowIndex, columnIndex);
        const shouldCellLive = neighbors === 3 || (cell === Cell.ALIVE && neighbors === 2);

        return shouldCellLive ? Cell.ALIVE : Cell.DEAD;
      }),
    );
  }

  private getNeighboursCount(grid: Grid, row: number, column: number): number {
    const rowStart = Math.max(0, row - 1);
    const rowEnd = Math.min(grid.length - 1, row + 1);
    const colStart = Math.max(0, column - 1);
    const colEnd = Math.min(grid[0].length - 1, column + 1);
    let count = 0;

    for (let currentRow = rowStart; currentRow <= rowEnd; currentRow++) {
      for (let currentColumn = colStart; currentColumn <= colEnd; currentColumn++) {
        count += grid[currentRow][currentColumn];
      }
    }

    return count - grid[row][column];
  }
}
