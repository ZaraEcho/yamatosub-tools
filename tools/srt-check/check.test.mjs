import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import test from 'node:test';
import { checkSrt } from './check.mjs';

test('reports overlapping cues with the correct line number', async () => {
  const source = await readFile(new URL('examples/overlap.srt', import.meta.url), 'utf8');
  assert.deepEqual(checkSrt(source), {
    cueCount: 2,
    issues: [{ line: 6, message: 'Cue 2: overlaps cue 1.', error: false }],
  });
});

test('touching cues are valid', () => {
  const source = '1\n00:00:01,000 --> 00:00:02,000\nOne\n\n2\n00:00:02,000 --> 00:00:03,000\nTwo\n';
  assert.deepEqual(checkSrt(source), { cueCount: 2, issues: [] });
});

test('detects bad indexes, reversed intervals, and missing body text', () => {
  const source = '3\n00:00:02,000 --> 00:00:01,000\nOne\n\n2\n00:00:04,000 --> 00:00:05,000\n';
  const result = checkSrt(source);
  assert.equal(result.cueCount, 0);
  assert.deepEqual(result.issues.map(issue => [issue.line, issue.error]), [[1, false], [2, true], [6, true]]);
});

test('detects out-of-order starts and overlaps with nonadjacent cues', () => {
  const source = '1\n00:00:01,000 --> 00:00:09,000\nLong\n\n2\n00:00:05,000 --> 00:00:06,000\nLater\n\n3\n00:00:03,000 --> 00:00:04,000\nEarlier\n';
  const { issues } = checkSrt(source);
  assert.ok(issues.some(issue => issue.message === 'Cue 3: starts before the preceding valid cue.'));
  assert.ok(issues.some(issue => issue.message === 'Cue 3: overlaps cue 1.'));
});
