# 如何把整份 SRT 字幕统一提前或延后？

如果每条字幕都比声音早 1.5 秒，统一加 `1500` 毫秒。字幕比声音晚时使用负数提前。工具按同一个偏移量修改每条字幕的开始和结束时间，保留编号、正文和每条字幕的时长。输出采用 UTF-8 和 LF 换行。

[大和字幕在线时间轴调整](https://www.yamatosub.com/tools/subtitle-timeline-shift) · [English](README.en.md)

## 本地使用

需要 Node.js 22 或更高版本，无需安装依赖。从仓库根目录运行：

```sh
node tools/srt-shift/shift.mjs tools/srt-shift/examples/input.srt 1500 shifted.srt
```

[输入示例](examples/input.srt) 的第一条从 `00:00:01,250` 开始，延后 1500 毫秒后变为 `00:00:02,750`，可与[预期输出](examples/delayed.srt)对比。目标路径必须是新文件。如果提前会让任何一条字幕早于零，命令会报错，可改用较小的偏移量。

如果字幕越到后面偏得越多，固定偏移只能校准其中一段。这种情况应检查帧率、剪辑版本或分段对齐。
