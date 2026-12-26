import { test } from 'node:test';
import assert from 'node:assert/strict';
import { mean, percent } from '../src/stats.js';

test('mean', () => {
  assert.equal(mean([1, 2, 3, 4]), 2.5);
  assert.throws(() => mean([]), RangeError);
});

test('mean does not overflow on large finite values', () => {
  assert.equal(mean([1e308, 1e308]), 1e308);
  assert.equal(mean([-1e308, -1e308]), -1e308);
  assert.equal(mean([Number.MAX_VALUE, Number.MAX_VALUE]), Number.MAX_VALUE);
});

test('percent', () => {
  assert.equal(percent(1, 4), 25);
});
