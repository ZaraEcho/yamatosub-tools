import { readFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import { parseSrt } from '../../lib/srt.mjs';

export function checkSrt(source) {
  const { cues, issues } = parseSrt(source);
  for (let index = 1; index < cues.length; index++) {
    const cue = cues[index];
    if (cue.start < cues[index - 1].start) {
      issues.push({ line: cue.line, message: `Cue ${cue.cue}: starts before the preceding valid cue.`, error: false });
    }
  }
  const byStart = [...cues].sort((a, b) => a.start < b.start ? -1 : a.start > b.start ? 1 : 0);
  let latestEnding;
  for (const cue of byStart) {
    if (latestEnding && cue.start < latestEnding.end) {
      issues.push({ line: cue.line, message: `Cue ${cue.cue}: overlaps cue ${latestEnding.cue}.`, error: false });
    }
    if (!latestEnding || cue.end > latestEnding.end) latestEnding = cue;
  }
  return { cueCount: cues.length, issues: issues.sort((a, b) => a.line - b.line) };
}

if (process.argv[1] && import.meta.url === pathToFileURL(resolve(process.argv[1])).href) {
  try {
    const [input, ...extra] = process.argv.slice(2);
    if (!input || extra.length) throw new Error('Usage: node check.mjs input.srt');
    const source = new TextDecoder('utf-8', { fatal: true }).decode(await readFile(input));
    const { cueCount, issues } = checkSrt(source);
    for (const issue of issues) {
      console.log(`Line ${issue.line}: ${issue.error ? 'error' : 'warning'}: ${issue.message}`);
    }
    console.log(`${cueCount} valid cue(s), ${issues.length} issue(s).`);
    if (issues.length) process.exitCode = 1;
  } catch (error) {
    console.error(error.message);
    process.exitCode = 2;
  }
}
