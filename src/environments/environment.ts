import { AppEnvironment } from './environment.types';

export const environment = {
  API_URL: 'http://localhost:3000',
} as const satisfies AppEnvironment;
