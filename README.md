<a href="https://www.yamatosub.com/"><img src="assets/yamatosub-logo.png" alt="大和字幕 YamatoSub" width="306" height="99"></a>

# 大和字幕 YamatoSub · 字幕翻译与制作工具

大和字幕（YamatoSub）是面向视频创作者、译者和字幕编辑者的在线字幕平台，覆盖从语音转字幕、翻译到编辑和导出的流程。

[大和字幕官网](https://www.yamatosub.com/) · [在线工具](https://www.yamatosub.com/tools) · [English](README.en.md)

## 产品功能

| 产品或工具 | 功能与适用场景 |
| --- | --- |
| [字幕翻译](https://www.yamatosub.com/translate) | 翻译已有的 SRT 或 VTT 字幕，沿用原时间轴，便于继续编辑和制作双语字幕。 |
| [音视频转字幕](https://www.yamatosub.com/speech) | 从音频或视频识别语音，生成带时间轴的原文字幕，可导出 SRT 或 VTT。 |
| [字幕 AI 优化](https://www.yamatosub.com/subtitle-ai-optimizer) | 审阅已有字幕，查看 AI 建议并选择需要采纳的修改。 |

## 免费在线工具

| 产品或工具 | 功能与适用场景 |
| --- | --- |
| [字幕格式转换](https://www.yamatosub.com/tools/srt-vtt-converter) | 在 SRT、WebVTT、ASS 和 SSA 之间转换。跨格式时请检查位置、样式和特效。 |
| [字幕时间轴调整](https://www.yamatosub.com/tools/subtitle-timeline-shift) | 按毫秒将整份 SRT 或 VTT 统一提前或延后。 |
| [双语字幕合并](https://www.yamatosub.com/tools/bilingual-subtitle-merge) | 将条数和顺序对应的两份字幕按上下行合并，沿用上行文件的时间轴。 |
| [字幕检查](https://www.yamatosub.com/tools/subtitle-checker) | 检查字幕格式和时间轴问题，适合在交付前核对文件。 |
| [字幕编辑器](https://www.yamatosub.com/tools/subtitle-editor) | 在浏览器中打开字幕，修改正文和时间轴，再导出文件。 |
| [视频转音频](https://www.yamatosub.com/tools/video-to-audio) | 从视频中提取音频，方便后续转写等处理。 |

## 仓库内的开源工具

- [WebVTT 转 SRT 命令行工具](tools/vtt-to-srt/README.md) 使用 Node.js 转换本地字幕文件。指南列出了转换保留与丢失的信息，并提供可复现的输入、输出样例。
- [SRT 字幕检查](tools/srt-check/README.md) 检查格式、编号、字幕乱序和时间重叠，并报告问题行号。
- [SRT 时间轴平移](tools/srt-shift/README.md) 按毫秒将整份字幕提前或延后，保留字幕文本和时长。

命令行工具采用 [MIT 许可证](LICENSE)。大和字幕 Logo 用于标识品牌，不在软件许可证的授权范围内。
