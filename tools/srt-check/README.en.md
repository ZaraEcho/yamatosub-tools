# How to check SRT subtitle formatting and timing

This CLI checks UTF-8 SRT files for cue numbering, timestamp syntax, empty cues, end times at or before start times, out-of-order cues, and overlaps. Reports include file line numbers. Some overlaps are intentional, so review warnings in the context of playback.

[YamatoSub online subtitle checker](https://www.yamatosub.com/en/tools/subtitle-checker) · [简体中文](README.md)

## Run locally

Use Node.js 22 or later. There are no dependencies to install. Run this command from the repository root, replacing the sample path with your subtitle file as needed.

```sh
node tools/srt-check/check.mjs tools/srt-check/examples/overlap.srt
```

In the [example](examples/overlap.srt), the second cue starts at 2.5 seconds and the first ends at 3 seconds. The checker reports their overlap on line 6. Adjacent cues may share an end and start time.

An exit code of `0` means no issues were found, `1` means the file has errors or warnings, and `2` means the arguments were invalid or the file could not be read or decoded. The checker reads the file without modifying it.
