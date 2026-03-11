import { createArray } from '../../shared/utils/data.utils';
import { Cell } from '../models/game-rules.models';
import { PatternStrategy } from '../models/patterns';

export const custom: PatternStrategy = (rows, cols) =>
  createArray(rows, () => createArray(cols, () => Cell.DEAD));
