import { expectGridCellsToHaveValidValues, getAliveCellsCount } from '../../../../test-utils/grid';
import { TestBed } from '@angular/core/testing';
import { Cell, Grid } from '../../models/game-rules.models';
import { GameRulesService } from './game-rules';

// Those are helper functions so I can easily assert the exact state of the cells
const expectCellsToBeAlive = (grid: Grid, cells: Array<[number, number]>): void => {
  cells.forEach(([row, col]) => {
    expect(grid[row][col]).toBe(Cell.ALIVE);
  });
};

const expectCellsToBeDead = (grid: Grid, cells: Array<[number, number]>): void => {
  cells.forEach(([row, col]) => {
    expect(grid[row][col]).toBe(Cell.DEAD);
  });
};

describe('GameRulesService', () => {
  let service: GameRulesService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(GameRulesService);
  });

  it('creates an empty grid with requested dimensions', () => {
    // Arrange
    const rows = 4;
    const cols = 6;

    // Act
    const grid = service.createEmptyGrid(rows, cols);

    // Assert
    expect(grid).toHaveLength(rows);
    expect(grid.every((row) => row.length === cols)).toBe(true);
    expect(getAliveCellsCount(grid)).toBe(0);
    expectGridCellsToHaveValidValues(grid);
  });

  it('creates a custom pattern grid with only dead cells', () => {
    // Act
    const grid = service.createPatternGrid('custom', 5, 5);

    // Assert
    expect(grid).toHaveLength(5);
    expect(grid.every((row) => row.length === 5)).toBe(true);
    expect(getAliveCellsCount(grid)).toBe(0);
    expectGridCellsToHaveValidValues(grid);
  });

  it('creates a glider pattern grid with alive cells', () => {
    // Act
    const grid = service.createPatternGrid('glider', 10, 10);

    // Assert
    expect(grid).toHaveLength(10);
    expect(grid.every((row) => row.length === 10)).toBe(true);
    expect(getAliveCellsCount(grid)).toBe(5);
    expectCellsToBeAlive(grid, [
      [4, 5],
      [5, 6],
      [6, 4],
      [6, 5],
      [6, 6],
    ]);

    expectCellsToBeDead(grid, [
      [4, 4],
      [5, 5],
      [4, 6],
    ]);

    expectGridCellsToHaveValidValues(grid);
  });

  it('creates a pulsar pattern grid correctly', () => {
    // Act
    const grid = service.createPatternGrid('pulsar', 20, 20);

    // Assert
    expect(grid).toHaveLength(20);
    expect(grid.every((row) => row.length === 20)).toBe(true);
    expect(getAliveCellsCount(grid)).toBeGreaterThan(0);
    expectCellsToBeAlive(grid, [
      [6, 4],
      [4, 6],
      [6, 10],
      [10, 6],
      [14, 10],
    ]);

    expectCellsToBeDead(grid, [
      [10, 10],
      [9, 9],
      [5, 5],
    ]);

    expectGridCellsToHaveValidValues(grid);
  });

  it('creates a gosper-gun pattern grid correctly', () => {
    // Act
    const grid = service.createPatternGrid('gosper-gun', 40, 40);

    // Assert
    expect(grid).toHaveLength(40);
    expect(grid.every((row) => row.length === 40)).toBe(true);
    expect(getAliveCellsCount(grid)).toBeGreaterThan(0);
    expectCellsToBeAlive(grid, [
      [16, 26],
      [17, 24],
      [20, 2],
      [21, 2],
      [24, 14],
    ]);

    expectCellsToBeDead(grid, [
      [0, 0],
      [10, 10],
      [39, 39],
    ]);

    expectGridCellsToHaveValidValues(grid);
  });

  it('keeps a 2x2 block stable in the next generation', () => {
    // Arrange
    const currentGrid: Grid = [
      [Cell.DEAD, Cell.DEAD, Cell.DEAD, Cell.DEAD],
      [Cell.DEAD, Cell.ALIVE, Cell.ALIVE, Cell.DEAD],
      [Cell.DEAD, Cell.ALIVE, Cell.ALIVE, Cell.DEAD],
      [Cell.DEAD, Cell.DEAD, Cell.DEAD, Cell.DEAD],
    ];

    // Act
    const nextGrid = service.getNextGeneration(currentGrid);

    // Assert
    expect(nextGrid).toEqual(currentGrid);
    expectGridCellsToHaveValidValues(nextGrid);
  });

  it('applies underpopulation and overpopulation rules correctly', () => {
    // Arrange
    const currentGrid: Grid = [
      [Cell.ALIVE, Cell.ALIVE, Cell.ALIVE],
      [Cell.DEAD, Cell.DEAD, Cell.DEAD],
      [Cell.DEAD, Cell.DEAD, Cell.DEAD],
    ];

    // Act
    const nextGrid = service.getNextGeneration(currentGrid);

    // Assert
    expect(nextGrid[0][0]).toBe(Cell.DEAD);
    expect(nextGrid[0][2]).toBe(Cell.DEAD);
    expect(nextGrid[0][1]).toBe(Cell.ALIVE);
    expectGridCellsToHaveValidValues(nextGrid);
  });

  it('applies "cell reproduction" rule correctly', () => {
    // Arrange
    const currentGrid: Grid = [
      [Cell.DEAD, Cell.ALIVE, Cell.DEAD],
      [Cell.ALIVE, Cell.DEAD, Cell.DEAD],
      [Cell.DEAD, Cell.ALIVE, Cell.DEAD],
    ];

    // Act
    const nextGrid = service.getNextGeneration(currentGrid);

    // Assert
    expect(nextGrid[1][1]).toBe(Cell.ALIVE);
    expect(nextGrid[1][0]).toBe(Cell.ALIVE);
    expectGridCellsToHaveValidValues(nextGrid);
  });

  it('handles larger grids correctly while preserving dimensions and input immutability', () => {
    // Arrange
    const rows = 100;
    const cols = 100;
    const currentGrid = service.createPatternGrid('random', rows, cols);
    const currentGridSnapshot = currentGrid.map((row) => [...row]);

    // Act
    const nextGrid = service.getNextGeneration(currentGrid);
    const nextGridSnapshot = nextGrid.map((row) => [...row]);

    // Assert
    expect(nextGrid).toHaveLength(rows);
    expect(nextGrid.every((row) => row.length === cols)).toBe(true);
    expect(currentGrid).toEqual(currentGridSnapshot);
    expectGridCellsToHaveValidValues(nextGrid);

    // Act
    const lastGrid = service.getNextGeneration(nextGrid);

    // Assert
    expect(nextGrid).toEqual(nextGridSnapshot);
    expect(lastGrid).toHaveLength(rows);
    expectGridCellsToHaveValidValues(lastGrid);
  });
});
