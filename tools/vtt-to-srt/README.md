# WebVTT 转 SRT 会保留哪些信息？

WebVTT 转 SRT 通常会保留每条字幕的开始时间、结束时间和正文。SRT 没有与 WebVTT 样式表、区域定义和定位参数等价的标准字段，因此转换后应检查字幕的屏幕位置和外观。

[用大和字幕在线转换 VTT 和 SRT](https://www.yamatosub.com/tools/srt-vtt-converter) · [English guide](README.en.md)

## 在本地运行

需要 Node.js 22 或更高版本。命令在本地读取 UTF-8 WebVTT 文件并写出一个新文件，输出已存在时会报错。工具忽略注释、样式块、区域定义和定位参数。字幕正文中的标记原样保留，含 WebVTT 专用标记的字幕应在目标播放器中检查。

```sh
node tools/vtt-to-srt/convert.mjs tools/vtt-to-srt/examples/sample.vtt ./sample.srt
node --test tools/vtt-to-srt/convert.test.mjs
```

## 输入输出示例

| 文件 | 第一条字幕的时间戳 | 条目标识 |
| --- | --- | --- |
| [WebVTT 输入](examples/sample.vtt) | `00:01.250 --> 00:03.500` | 可选的字幕标识符 |
| [SubRip 输出](examples/sample.srt) | `00:00:01,250 --> 00:00:03,500` | 从 1 开始的序号 |

两种时间戳都表示从 1.250 秒到 3.500 秒。SRT 写出小时字段，并用逗号分隔秒和毫秒。这个示例还展示了多行字幕和第二条字幕的编号。

## 常见问题

**可以直接把 .vtt 后缀改成 .srt 吗？** 改名只会改变文件名。播放器仍会读到 WebVTT 文件头和 WebVTT 时间戳，可能无法识别。

**为什么转换后字幕位置变了？** 例如 `align:start` 是 WebVTT 的定位指令。SRT 播放器通常按照自己的设置摆放字幕。

**转换会改变音视频吗？** 这个示例只转换独立字幕文件。音视频文件和字幕时间点都保持原样。

格式参考：[W3C WebVTT](https://www.w3.org/TR/webvtt1/) · [美国国会图书馆 SubRip 格式说明](https://www.loc.gov/preservation/digital/formats/fdd/fdd000569.shtml)
