# 如何检查 SRT 字幕的格式和时间轴？

这个命令行工具检查 UTF-8 SRT 的序号、时间戳格式、空字幕、结束时间早于或等于开始时间，以及条目乱序和时间重叠。输出会注明文件行号。重叠有时是有意设计，可根据播放需求判断是否修改。

[大和字幕在线字幕检查器](https://www.yamatosub.com/tools/subtitle-checker) · [English](README.en.md)

## 本地使用

需要 Node.js 22 或更高版本，无需安装依赖。从仓库根目录运行下面的命令。将示例路径换成你的字幕文件即可。

```sh
node tools/srt-check/check.mjs tools/srt-check/examples/overlap.srt
```

[示例字幕](examples/overlap.srt) 的第二条从 2.5 秒开始，第一条到 3 秒结束，因此第 6 行会报告两条字幕重叠。上一条结束时间等于下一条开始时间时，工具允许两条紧接。

退出码 `0` 表示没有发现问题，`1` 表示有错误或警告，`2` 表示命令参数错误或文件无法读取或解码。检查只读取文件。
