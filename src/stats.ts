import { add, divide } from './math.js';

/** Arithmetic mean. An empty list has no mean. */
export function mean(values: number[]): number {
  if (values.length === 0) throw new RangeError('mean of an empty list');
  const sum = values.reduce(add, 0);
  if (Number.isFinite(sum) || !values.every(Number.isFinite)) return divide(sum, values.length);

  // The sum of finite values overflowed: add them scaled down, then scale the mean back up.
  // A power of two keeps the scaling itself free of rounding error for large values.
  let scale = 1;
  while (scale < values.length) scale *= 2;
  const scaledSum = values.reduce((total, value) => add(total, value / scale), 0);
  const result = divide(scaledSum, values.length) * scale;
  // Rounding must not push a mean of values near the limit past it.
  return Math.max(-Number.MAX_VALUE, Math.min(Number.MAX_VALUE, result));
}

/** part as a percentage of total, e.g. percent(1, 4) === 25. */
export function percent(part: number, total: number): number {
  return divide(part * 100, total);
}
