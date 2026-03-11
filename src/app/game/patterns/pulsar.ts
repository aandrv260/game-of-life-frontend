import { PatternStrategy } from '../models/patterns';
import { stampPattern } from './stampPattern';

export const pulsar: PatternStrategy = (rows, cols) => {
  const offsets: [number, number][] = [];
  const template = [
    [2, 0],
    [3, 0],
    [4, 0],
    [0, 2],
    [0, 3],
    [0, 4],
    [2, 6],
    [3, 6],
    [4, 6],
    [6, 2],
    [6, 3],
    [6, 4],
  ];

  for (const [row, col] of template) {
    offsets.push([row, col]);
    offsets.push([row, 12 - col]);
    offsets.push([12 - row, col]);
    offsets.push([12 - row, 12 - col]);
  }

  const unique = [
    ...new Set(offsets.map(([currentRow, currentCol]) => `${currentRow},${currentCol}`)),
  ].map((stringCoordinates) => stringCoordinates.split(',').map(Number) as [number, number]);

  return stampPattern(rows, cols, unique);
};
