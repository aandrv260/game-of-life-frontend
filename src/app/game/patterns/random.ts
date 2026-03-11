import { createArray } from '../../shared/utils/data.utils';
import { Cell } from '../models/game-rules.models';
import { PatternStrategy } from '../models/patterns';

export const random: PatternStrategy = (rows, cols) =>
  createArray(rows, () =>
    createArray(cols, () => (Math.random() > Math.random() ? Cell.ALIVE : Cell.DEAD)),
  );
