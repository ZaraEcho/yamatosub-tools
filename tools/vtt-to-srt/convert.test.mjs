import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import test from 'node:test';
import { convertWebVtt } from './convert.mjs';

test('matches the published bilingual example', async () => {
  const readExample = (file) => readFile(new URL(`examples/${file}`, import.meta.url), 'utf8');
  assert.equal(convertWebVtt(await readExample('sample.vtt')), await readExample('sample.srt'));
});

test('accepts BOM, Windows line endings, and hour timestamps', () => {
  assert.equal(convertWebVtt('\uFEFFWEBVTT\r\n\r\n01:02:03.004 --> 01:02:04.005\r\nText\r\n'),
    '1\n01:02:03,004 --> 01:02:04,005\nText\n');
});

test('ignores comments, styles, and regions', () => {
  const source = 'WEBVTT\n\nNOTE ignore\n\nSTYLE\n::cue { color: red }\n\nREGION\nid:example\n\n00:01.000 --> 00:02.000\nText';
  assert.equal(convertWebVtt(source), '1\n00:00:01,000 --> 00:00:02,000\nText\n');
});

test('rejects inverted intervals and timestamps with out-of-range seconds', () => {
  assert.throws(() => convertWebVtt('WEBVTT\n\n00:02.000 --> 00:01.000\nText'), /Invalid interval/);
  assert.throws(() => convertWebVtt('WEBVTT\n\n00:01.000 --> 00:60.000\nText'), /Invalid timing/);
});

test('rejects missing headers and empty cue lists', () => {
  assert.throws(() => convertWebVtt('00:01.000 --> 00:02.000\nText'), /header/);
  assert.throws(() => convertWebVtt('WEBVTT\n'), /No subtitle cues/);
});
