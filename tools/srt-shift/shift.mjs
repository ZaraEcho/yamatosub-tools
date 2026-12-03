import { readFile, writeFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import { formatTime, parseSrt } from '../../lib/srt.mjs';

export function shiftSrt(source, offsetMs) {
  if (!/^[+-]?\d+$/.test(offsetMs)) throw new Error('Offset must be an integer in milliseconds.');
  const offset = BigInt(offsetMs);
  const { lines, cues, issues } = parseSrt(source);
  const invalid = issues.find(issue => issue.error);
  if (invalid) throw new Error(`Line ${invalid.line}: ${invalid.message}`);

  for (const { cue, line, start, end, prefix, arrow, suffix } of cues) {
    const shiftedStart = start + offset;
    if (shiftedStart < 0n) throw new Error(`Cue ${cue}: offset moves the start before zero.`);
    lines[line - 1] = prefix + formatTime(shiftedStart) + arrow + formatTime(end + offset) + suffix;
  }
  return lines.join('\n');
}

if (process.argv[1] && import.meta.url === pathToFileURL(resolve(process.argv[1])).href) {
  try {
    const [input, offset, output, ...extra] = process.argv.slice(2);
    if (!input || !offset || !output || extra.length) {
      throw new Error('Usage: node shift.mjs input.srt offset-ms output.srt');
    }
    const source = new TextDecoder('utf-8', { fatal: true }).decode(await readFile(input));
    await writeFile(output, shiftSrt(source, offset), { flag: 'wx' });
  } catch (error) {
    console.error(error.message);
    process.exitCode = 1;
  }
}
