import { PatternStrategy } from '../models/patterns';
import { stampPattern } from './stampPattern';

export const glider: PatternStrategy = (rows, cols) =>
  stampPattern(rows, cols, [
    [0, 1],
    [1, 2],
    [2, 0],
    [2, 1],
    [2, 2],
  ]);
