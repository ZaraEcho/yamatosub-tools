# How to delay or advance an entire SRT subtitle file

If every subtitle appears 1.5 seconds before the audio, add `1500` milliseconds. If subtitles appear late, use a negative offset. The CLI adjusts each start and end time by the same amount and preserves cue numbers, text, and durations. Output uses UTF-8 with LF line endings.

[YamatoSub online subtitle timing tool](https://www.yamatosub.com/en/tools/subtitle-timeline-shift) · [简体中文](README.md)

## Run locally

Use Node.js 22 or later. There are no dependencies to install. From the repository root:

```sh
node tools/srt-shift/shift.mjs tools/srt-shift/examples/input.srt 1500 shifted.srt
```

The first cue in the [sample input](examples/input.srt) starts at `00:00:01,250`. After delaying it by 1500 ms, it starts at `00:00:02,750` in the [expected output](examples/delayed.srt). Choose a new output filename. If an offset would move any cue before zero, the command fails so you can choose a smaller offset.

If the mismatch grows over time, a constant offset can align only part of the file. Check the frame rate, video edit, or segment alignment.
