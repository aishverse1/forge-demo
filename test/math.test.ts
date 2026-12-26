import { test } from 'node:test';
import assert from 'node:assert/strict';
import { add, divide, multiply, subtract } from '../src/math.js';
import { percent } from '../src/stats.js';

test('add, subtract, multiply', () => {
  assert.equal(add(2, 3), 5);
  assert.equal(subtract(2, 3), -1);
  assert.equal(multiply(4, 2.5), 10);
});

test('divide', () => {
  assert.equal(divide(10, 4), 2.5);
  assert.equal(divide(-9, 3), -3);
});

test('divide by zero throws RangeError', () => {
  assert.throws(() => divide(1, 0), RangeError);
  assert.throws(() => divide(0, 0), RangeError);
  assert.throws(() => divide(1, -0), RangeError);
});

test('percent of a zero total throws RangeError', () => {
  assert.throws(() => percent(5, 0), RangeError);
});
