import { readFile, writeFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';

const timestamp = '(?:(\\d{2,}):)?([0-5]\\d):([0-5]\\d)\\.(\\d{3})';
const timing = new RegExp(`^${timestamp}[ \t]+-->[ \t]+${timestamp}(?:[ \t]+.*)?$`);
const metadata = /^(?:NOTE(?:[ \t]|$)|(?:STYLE|REGION)[ \t]*$)/;

function parseTime(parts) {
  const [hours = '00', minutes, seconds, milliseconds] = parts;
  const total = ((BigInt(hours) * 60n + BigInt(minutes)) * 60n + BigInt(seconds)) * 1000n
    + BigInt(milliseconds);
  return { total, srt: `${hours}:${minutes}:${seconds},${milliseconds}` };
}

export function convertWebVtt(source) {
  const blocks = source.replace(/^\uFEFF/, '').replace(/\r\n?/g, '\n')
    .split(/\n(?:[ \t]*\n)+/);
  const header = blocks.shift().split('\n')[0];
  if (!/^WEBVTT(?:[ \t][^\n]*)?$/.test(header)) {
    throw new Error('Expected a WEBVTT header.');
  }

  const cues = [];
  for (const block of blocks) {
    if (!block.trim()) continue;
    const lines = block.trimEnd().split('\n');
    if (metadata.test(lines[0])) continue;
    const timingIndex = lines[0].includes('-->') ? 0 : 1;
    const match = timing.exec(lines[timingIndex] ?? '');
    const text = lines.slice(timingIndex + 1).join('\n');
    if (!match || !text) throw new Error(`Invalid timing or missing text in cue ${cues.length + 1}.`);

    const start = parseTime(match.slice(1, 5));
    const end = parseTime(match.slice(5, 9));
    if (end.total <= start.total) throw new Error(`Invalid interval in cue ${cues.length + 1}.`);
    cues.push(`${cues.length + 1}\n${start.srt} --> ${end.srt}\n${text}`);
  }
  if (!cues.length) throw new Error('No subtitle cues found.');
  return cues.join('\n\n') + '\n';
}

if (process.argv[1] && import.meta.url === pathToFileURL(resolve(process.argv[1])).href) {
  try {
    const [input, output, ...extra] = process.argv.slice(2);
    if (!input || !output || extra.length) throw new Error('Usage: node convert.mjs input.vtt output.srt');
    const source = await readFile(input, 'utf8');
    await writeFile(output, convertWebVtt(source), { flag: 'wx' });
  } catch (error) {
    console.error(error.message);
    process.exitCode = 1;
  }
}
