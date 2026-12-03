const timestamp = '(\\d{2,}):([0-5]\\d):([0-5]\\d),(\\d{3})';
const timing = new RegExp(`^([ \t]*)${timestamp}([ \t]+-->[ \t]+)${timestamp}([ \t]*)$`);

function milliseconds([hours, minutes, seconds, fraction]) {
  return ((BigInt(hours) * 60n + BigInt(minutes)) * 60n + BigInt(seconds)) * 1000n
    + BigInt(fraction);
}

export function formatTime(time) {
  const hours = String(time / 3600000n).padStart(2, '0');
  const minutes = String(time / 60000n % 60n).padStart(2, '0');
  const seconds = String(time / 1000n % 60n).padStart(2, '0');
  const fraction = String(time % 1000n).padStart(3, '0');
  return `${hours}:${minutes}:${seconds},${fraction}`;
}

export function parseSrt(source) {
  const lines = source.replace(/^\uFEFF/, '').replace(/\r\n?/g, '\n').split('\n');
  const cues = [];
  const issues = [];
  let position = 0;
  let expected = 0;
  while (position < lines.length) {
    if (!lines[position].trim()) {
      position++;
      continue;
    }
    const index = position;
    // A block ends at a blank line or end of file.
    while (position < lines.length && lines[position].trim()) position++;
    const cue = ++expected;
    if (!/^\d+$/.test(lines[index].trim())) {
      issues.push({ line: index + 1, message: `Cue ${cue}: expected a numeric index.`, error: true });
      continue;
    }
    if (BigInt(lines[index].trim()) !== BigInt(cue)) {
      issues.push({ line: index + 1, message: `Cue ${cue}: expected index ${cue}.`, error: false });
    }
    const match = position > index + 1 ? timing.exec(lines[index + 1]) : null;
    if (!match) {
      issues.push({ line: index + 2, message: `Cue ${cue}: expected SRT timing (HH:MM:SS,mmm --> HH:MM:SS,mmm).`, error: true });
      continue;
    }
    if (position <= index + 2) {
      issues.push({ line: index + 2, message: `Cue ${cue}: missing subtitle text.`, error: true });
      continue;
    }
    const start = milliseconds(match.slice(2, 6));
    const end = milliseconds(match.slice(7, 11));
    if (end <= start) {
      issues.push({ line: index + 2, message: `Cue ${cue}: end must be later than start.`, error: true });
      continue;
    }
    cues.push({ cue, line: index + 2, start, end, prefix: match[1], arrow: match[6], suffix: match[11] });
  }
  if (!expected) issues.push({ line: 1, message: 'No subtitle cues found.', error: true });
  return { lines, cues, issues };
}
