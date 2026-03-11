import { Nullable } from '../../../shared/types/data.types';

// This interval function should know nothing about business logic and domain-related stuff. This is why it just is responsible for managing the interval timer and this is why getTimeout function must be passed from outside.
export const interval = (getTimeout: () => number) => {
  let intervalId: Nullable<number> = null;

  const startInterval = (callback: VoidFunction) => {
    intervalId = setInterval(callback, getTimeout());
  };

  const stopInterval = () => {
    intervalId && clearInterval(intervalId);
    intervalId = null;
  };

  return { startInterval, stopInterval };
};
