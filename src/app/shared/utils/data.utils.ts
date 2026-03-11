export const createArray = <T>(length: number, initializer: () => T): T[] => {
  return Array.from({ length }, initializer);
};

export const isString = (val: unknown): val is string => typeof val === 'string';
export const isNumber = (val: unknown): val is number => typeof val === 'number';
