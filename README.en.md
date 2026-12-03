<a href="https://www.yamatosub.com/en/"><img src="assets/yamatosub-logo.png" alt="大和字幕 YamatoSub" width="306" height="99"></a>

# YamatoSub · Subtitle Translation and Tools

YamatoSub is an online subtitle platform for video creators, translators, and editors. It covers the workflow from transcribing video to translating, editing, and exporting subtitles.

[Official website](https://www.yamatosub.com/en/) · [Online tools](https://www.yamatosub.com/en/tools) · [简体中文](README.md)

## Products

| Tool | What it does |
| --- | --- |
| [Subtitle translation](https://www.yamatosub.com/en/translate) | Translate an existing SRT or VTT file while retaining its timing for further editing or bilingual subtitles. |
| [Audio and video transcription](https://www.yamatosub.com/en/speech) | Transcribe speech from audio or video into timed subtitles and export SRT or VTT. |
| [AI subtitle review](https://www.yamatosub.com/en/subtitle-ai-optimizer) | Review existing subtitles, inspect AI suggestions, and choose which edits to apply. |

## Free online tools

| Tool | What it does |
| --- | --- |
| [Subtitle format converter](https://www.yamatosub.com/en/tools/srt-vtt-converter) | Convert between SRT, WebVTT, ASS, and SSA. Check positioning, styles, and effects after conversion. |
| [Subtitle timing shift](https://www.yamatosub.com/en/tools/subtitle-timeline-shift) | Move every cue in an SRT or VTT file forward or backward by the same offset. |
| [Bilingual subtitle merge](https://www.yamatosub.com/en/tools/bilingual-subtitle-merge) | Combine two matching cue lists as upper and lower lines, using the upper file's timing. |
| [Subtitle checker](https://www.yamatosub.com/en/tools/subtitle-checker) | Check subtitle formatting and timing before delivery. |
| [Subtitle editor](https://www.yamatosub.com/en/tools/subtitle-editor) | Open subtitles in your browser, edit text and timings, then export the file. |
| [Video to audio](https://www.yamatosub.com/en/tools/video-to-audio) | Extract audio from a video file for transcription or further processing. |

## Open-source tools in this repository

- [WebVTT to SRT CLI](tools/vtt-to-srt/README.en.md) converts local subtitle files with Node.js. The guide shows what conversion preserves, what it drops, and a reproducible input/output example.
- [SRT checker](tools/srt-check/README.en.md) reports formatting, numbering, timing order, and overlaps with file line numbers.
- [SRT timing shift](tools/srt-shift/README.en.md) moves every cue by a fixed millisecond offset while preserving the text and duration.

The CLI is available under the [MIT License](LICENSE). The YamatoSub logo identifies the project and is outside the software license.
