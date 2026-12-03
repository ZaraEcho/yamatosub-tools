import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import test from 'node:test';
import { shiftSrt } from './shift.mjs';

test('matches the published delay example', async () => {
  const read = (file) => readFile(new URL(`examples/${file}.srt`, import.meta.url), 'utf8');
  assert.equal(shiftSrt(await read('input'), '1500'), await read('delayed'));
  assert.equal(shiftSrt(await read('delayed'), '-1500'), await read('input'));
});

test('handles time rollover and preserves text and arrow spacing', () => {
  assert.equal(shiftSrt('\uFEFF7\r\n00:59:59,995  -->  01:00:00,996\r\n本文  \r\n', '+5'),
    '7\n01:00:00,000  -->  01:00:01,001\n本文  \n');
});

test('accepts a cue that moves to exactly zero', () => {
  assert.match(shiftSrt('1\n00:00:01,000 --> 00:00:02,000\nText', '-1000'), /00:00:00,000 --> 00:00:01,000/);
});

test('rejects negative starts, bad offsets, and malformed files', () => {
  const source = '1\n00:00:01,000 --> 00:00:02,000\nText';
  assert.throws(() => shiftSrt(source, '-1001'), /before zero/);
  assert.throws(() => shiftSrt(source, '1.5'), /integer/);
  assert.throws(() => shiftSrt('1\n00:00:01.000 --> 00:00:02.000\nText', '0'), /expected SRT timing/);
});
