import { add, divide } from './math.js';

/** Arithmetic mean. An empty list has no mean. */
export function mean(values: number[]): number {
  if (values.length === 0) throw new RangeError('mean of an empty list');
  return divide(values.reduce(add, 0), values.length);
}

/** part as a percentage of total, e.g. percent(1, 4) === 25. */
export function percent(part: number, total: number): number {
  return divide(part * 100, total);
}
