import { test } from 'node:test';
import assert from 'node:assert/strict';
import { add, divide, multiply, subtract } from '../src/math.js';

test('add, subtract, multiply', () => {
  assert.equal(add(2, 3), 5);
  assert.equal(subtract(2, 3), -1);
  assert.equal(multiply(4, 2.5), 10);
});

test('divide', () => {
  assert.equal(divide(10, 4), 2.5);
  assert.equal(divide(-9, 3), -3);
});
