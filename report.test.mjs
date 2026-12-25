import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { refundRate } from './report.mjs';

const sample = readFileSync(new URL('./orders.csv', import.meta.url), 'utf8').trim();
const expected = '2 / 4 paid orders refunded (50.0%)';
test('four fictional orders', () => assert.equal(refundRate(sample), expected));
test('repeat refunds count once', () => assert.equal(refundRate(sample + '\nA,yes'), expected));
test('any refund qualifies', () => assert.equal(refundRate('order_id,refunded\r\nA,no\r\nA,yes'), '1 / 1 paid orders refunded (100.0%)'));
test('no paid orders', () => assert.equal(refundRate('order_id,refunded'), '0 / 0 paid orders refunded (N/A)'));
test('reject unknown flags', () => assert.throws(() => refundRate(sample + '\nE,maybe'), /Invalid/));
