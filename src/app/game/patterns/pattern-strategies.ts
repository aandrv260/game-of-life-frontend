import { PatternId, PatternStrategy } from '../models/patterns';
import { custom } from './custom';
import { glider } from './glider';
import { gosperGun } from './gosperGun';
import { pulsar } from './pulsar';
import { random } from './random';

export const PATTERN_STRATEGIES = {
  random,
  glider,
  pulsar,
  custom,
  'gosper-gun': gosperGun,
} as const satisfies Record<PatternId, PatternStrategy>;
