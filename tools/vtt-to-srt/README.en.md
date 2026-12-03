# What survives conversion from WebVTT to SRT?

Converting WebVTT to SRT typically preserves cue start times, end times, and subtitle text. SRT has no standard equivalents for WebVTT style sheets, region definitions, or positioning settings. Check how the subtitles look in your target player after conversion.

[Convert VTT and SRT online with YamatoSub](https://www.yamatosub.com/en/tools/srt-vtt-converter) · [简体中文](README.md)

## Run locally

Requires Node.js 22 or newer. The CLI reads a local UTF-8 WebVTT file and writes a new file. It reports an error if the destination already exists. It skips comments, style blocks, regions, and cue settings. Inline cue markup is copied as-is, so check subtitles containing WebVTT-specific markup in your target player.

```sh
node tools/vtt-to-srt/convert.mjs tools/vtt-to-srt/examples/sample.vtt ./sample.srt
node --test tools/vtt-to-srt/convert.test.mjs
```

## Example input and output

| File | First cue timing | Cue identifier |
| --- | --- | --- |
| [WebVTT input](examples/sample.vtt) | `00:01.250 --> 00:03.500` | Optional cue identifier |
| [SubRip output](examples/sample.srt) | `00:00:01,250 --> 00:00:03,500` | Sequential number starting at 1 |

Both cues run from 1.250 to 3.500 seconds. SRT includes the hours field and uses a comma before milliseconds. The example also shows a multiline cue and a second numbered cue.

## Frequently asked questions

**Can I rename a .vtt file to .srt?** Renaming changes the filename. The player still sees a WebVTT header and WebVTT timestamps and may reject the file.

**Why did the subtitle position change?** WebVTT allows settings such as `align:start`. SRT players usually place subtitles according to their own display settings.

**Does conversion change the audio or video?** This example converts a separate subtitle file. The media and cue timings stay the same.

Format references: [W3C WebVTT](https://www.w3.org/TR/webvtt1/) · [Library of Congress SubRip format description](https://www.loc.gov/preservation/digital/formats/fdd/fdd000569.shtml)
