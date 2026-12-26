import { test } from 'node:test';
import assert from 'node:assert/strict';
import { mean, percent } from '../src/stats.js';

test('mean', () => {
  assert.equal(mean([1, 2, 3, 4]), 2.5);
  assert.throws(() => mean([]), RangeError);
});

test('percent', () => {
  assert.equal(percent(1, 4), 25);
});

test('percent of a zero total throws RangeError', () => {
  assert.throws(() => percent(5, 0), RangeError);
});
