# 大和字幕 YamatoSub · 字幕工具与格式指南

大和字幕（YamatoSub）提供字幕翻译、格式转换和字幕编辑。本仓库汇总格式指南、可复现示例和对应的在线工具入口。

- [大和字幕官网](https://www.yamatosub.com/)
- [在线字幕工具](https://www.yamatosub.com/tools)
- [English README](README.en.md)

## 字幕格式转换

**如何把 WebVTT（.vtt）转成 SubRip（.srt）？** 将字幕条目的时间戳改成 SRT 格式，在每条字幕前加上从 1 开始的序号，并用空行分隔。WebVTT 中的样式、定位等信息需要单独处理。[查看转换规则、输入输出示例与常见问题](tools/vtt-to-srt/README.md) · [在线转换 SRT 与 VTT](https://www.yamatosub.com/tools/srt-vtt-converter)

字幕转换后显示异常？可以用[在线字幕检查器](https://www.yamatosub.com/tools/subtitle-checker)查看时间轴和格式问题。
