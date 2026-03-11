import { isSignal, isWritableSignal, Signal } from '@angular/core';

export const isReadonlySignal = (signal: Signal<unknown>): boolean =>
  isSignal(signal) && !isWritableSignal(signal);
