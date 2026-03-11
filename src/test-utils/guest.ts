import { Guest } from '../app/auth/models/Guest';

export const createGuest = (id = 'some-guest-for-testing-1'): Guest => ({
  id,
  settings: {
    rows: 20,
    cols: 30,
    speed: 120,
  },
});
