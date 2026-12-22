# 知白办公（zbai office）隐私政策

最后更新：2026 年 12 月
适用版本：知白桌面端 v0.19.1 及相关版本

## 核心承诺

知白默认**在本机完成所有文档、画板、图片轻处理、19 项 PDF 工具、OCR 与语音处理**。只有你主动使用「AI 对话」功能、登录账户使用云端额度、主动打开在线文档链接，或展开首页今日天气卡片时，才会发生对应的网络请求。

我们不收集使用统计，不接入广告或行为分析 SDK，没有崩溃上报。

---

## 一、完全不离开设备的数据

| 数据 | 处理方式 | 存放位置 |
| :--- | :--- | :--- |
| PDF / Word / Excel / PPT / 画板（`.whiteboard` / `.vsdx` / `.vsdm`）/ Markdown / HTML / SQL / 代码等文档内容 | 本机解析、编辑与渲染 | 原文件所在位置 |
| 图片轻处理（裁剪、打码、漂白、水印、EXIF 清理）与离线 OCR 结果 | 本机处理（macOS Vision / Windows WinRT） | 原文件或你选择保存的路径 |
| 阅读进度、最近文档、分组、书架与设置 | 本机读写 | `~/Library/Application Support/知白/data/`（macOS）或 `%APPDATA%\知白\data\`（Windows） |
| 语音朗读的合成音频 | 本机模型推理（sherpa-onnx） | `…/知白/voice-cache/`（上限 256 MB，LRU 淘汰） |
| 语音转写用的音频 | 本机解码 + 本机模型推理 | 不落盘（仅在内存中处理） |
| 转写出的文字 | 本机 | 你选择保存时才写入 `…/知白/transcripts/` |
| 有声书渲染的音频与章节清单 | 本机 | `…/知白/audiobooks/<书名>-<id>/` |
| 声音克隆的参考录音与文本 | 本机 | `…/知白/voice-profiles/` |
| 自定义发音词条 | 本机 | `…/知白/voice-dictionary.json` |

语音相关能力全部使用本地模型，**音频不会上传到任何服务器**，包括朗读、转写、克隆三种场景。

---

## 二、仅在主动操作时联网的 4 种情况

### 1. AI 对话与写作

- **触发条件**：只有你在对话框里发送消息时才会发起请求。
- **发送内容**：你的提问、对话历史，以及你**主动附带或 `@` 引用**的纯文本（附带时界面会显示附件名）。
- **发往哪里**：你在「设置 → AI」里配置的服务地址；如果你改用本地 Ollama（如 `http://127.0.0.1:11434/v1`），数据完全不离本机。
- **不发送**：没有附带、也没有被引用的文档不会被读取或上传；文档二进制原件永不上传。

### 2. 账户与云端额度

- **触发条件**：你注册、登录，或使用需要账户的云端额度/会员同步功能时。
- **发送内容**：手机号/邮箱等登录凭据、应用生成的随机设备标识（非硬件序列号）、平台标识（macOS / Windows）、以及 AI 用量计数（用于额度结算）。
- **发往哪里**：知白后端服务（`http://www.zbaidoc.com`）。
- **不发送**：你的文档内容、画板、图片、语音与转写结果都不会进入这套账户体系。

### 3. 打开在线文档

- **触发条件**：只有你在「打开在线文档」中主动输入或粘贴 `http://` / `https://` 链接时才会发起请求。
- **发往哪里**：直接由你的设备连接你所输入的文档链接所在服务器，**不经过知白后端中转或存储**。
- **数据存放**：下载保存到本地的文件与普通本地文档一致；在隔离网页视图中预览第三方在线文档时产生的站点 Cookie 与登录态保存在本机独立隔离分区中，不会上传到知白服务器，可在「设置 → 在线文档登录态与浏览缓存」中一键清除。

### 4. 首页今日天气卡片

- **触发条件**：当你在文档中心首页展开概览卡片时，每 30 分钟最多刷新一次当日天气与空气质量；若手动选择地区，则仅在切换或缓存过期时请求对应城市预报。
- **发送内容**：仅发送你选定的城市名/经纬度（未手动指定时，使用当次网络出口 IP 做城市级粗定位），**绝不附带任何本地文档、用户信息或账号凭据**。
- **发往哪里**：通过知白后端天气代理接口按城市缓存 30 分钟，离线时展示最近一次本地缓存结果。

### 凭据如何保存

- 访问令牌（access token）只存在内存里，退出应用即消失。
- 刷新令牌（refresh token）用系统钥匙串加密后落盘（macOS Keychain / Windows DPAPI）；系统不支持加密时只保存占位标记，不保存明文令牌。

---

## 三、我们不收集什么

- 不收集使用统计、点击行为、功能使用频次。
- 不接入广告 SDK、行为分析 SDK、崩溃上报服务。
- 不读取与当前操作无关的文件；文件访问仅发生在你打开、拖入或选择的路径上。
- 不采集硬件序列号、MAC 地址、剪贴板内容。

---

## 四、你可以随时清除的数据

| 想清除 | 怎么做 |
| :--- | :--- |
| 语音合成缓存 | 设置 → 语音朗读 → 语音缓存 → 清空 |
| 自定义发音词条 | 语音工具 → 发音词典 → 逐条删除 |
| 克隆声音（含参考录音） | 语音工具 → 声音克隆 → 删除 |
| 有声书渲染结果 | 语音工具 → 有声书 → 删除（一并删除输出目录） |
| 在线文档浏览缓存 | 设置 → 在线文档登录态与浏览缓存 → 一键清除 |
| 最近文档 / 分组 / 设置 | 设置 → 数据 → 打开数据目录，删除对应文件 |
| 登录状态 | 设置 → 账户 → 退出登录（同时清除本机保存的刷新令牌） |
| 全部本地数据 | 删除 `~/Library/Application Support/知白/`（macOS）或 `%APPDATA%\知白\`（Windows） |

删除后不可恢复，请在删除前自行备份需要的产物。

---

## 五、数据保存期限

本机数据没有自动过期时间，随你保留或删除。语音缓存超过 256 MB 时按最近使用时间自动淘汰。服务端的账户与用量记录按知白后端的留存策略处理，退出登录不会删除服务端记录；如需删除账户数据，请通过下方邮箱提出。

## 六、儿童

知白不是面向儿童设计的产品，我们不会主动收集儿童的个人信息。

## 七、政策变更

本政策更新时，会随应用版本及本公开仓库同步发布，并在顶部标注「最后更新」日期。涉及数据处理方式的重大变更，会在应用内提示。

## 八、联系我们

隐私相关问题、数据删除请求：[support@zbaidoc.com](mailto:support@zbaidoc.com)

---

## English Summary

zbai office processes documents, whiteboards, images, OCR, PDF tools, and speech **locally** on your device. No telemetry, no analytics SDK, no crash reporting, and no ad SDKs.

Network requests happen only in four explicit cases: (1) AI chat sending your prompt and explicitly attached plain text to your configured endpoint (or local Ollama); (2) account sign-in and cloud quota sync (refresh tokens encrypted via Keychain / DPAPI); (3) direct preview of an online document URL inside an isolated partition; and (4) optional city-level weather card on the Home screen with zero document or account data attached.

Speech synthesis, transcription, and voice cloning run on local models; audio never leaves your device.

You can clear all local data from Settings, or by deleting `~/Library/Application Support/知白/` (macOS) / `%APPDATA%\知白\` (Windows).

Contact: [support@zbaidoc.com](mailto:support@zbaidoc.com)
