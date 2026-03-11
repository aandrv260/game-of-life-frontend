import { Grid } from './game-rules.models';

export type PatternId = 'random' | 'glider' | 'pulsar' | 'gosper-gun' | 'custom';

export interface Pattern {
  id: PatternId;
  name: string;
}

export type PatternStrategy = (rows: number, cols: number) => Grid;

export const PATTERNS: Pattern[] = [
  { id: 'random', name: 'Random' },
  { id: 'glider', name: 'Glider' },
  { id: 'pulsar', name: 'Pulsar' },
  { id: 'gosper-gun', name: 'Gosper Gun' },
  { id: 'custom', name: 'Custom' },
];
