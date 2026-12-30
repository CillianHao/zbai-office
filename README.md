<div align="center">

<img src="website/assets/brand/logo-dark-flat-round.svg" width="88" height="88" alt="知白办公 zbai office" />

# 知白办公 · zbai office

**知其白，守其黑 — 本地优先的 AI 原生离线办公与创作工作台**

[![Version](https://img.shields.io/badge/version-v0.19.3-3b82f6.svg)](CHANGELOG.md)
[![macOS](https://img.shields.io/badge/macOS-13%2B%20(arm64%20%7C%20x64)-111626.svg)](http://www.zbaidoc.com/#download)
[![Windows](https://img.shields.io/badge/Windows-10%2F11%20(x64)-111626.svg)](http://www.zbaidoc.com/#download)
[![Privacy](https://img.shields.io/badge/隐私-0%20字节文档上传-10b981.svg)](legal/PRIVACY.md)
[![Website](https://img.shields.io/badge/官网-zbaidoc.com-2563eb.svg)](http://www.zbaidoc.com)

[官方网站](http://www.zbaidoc.com) · [快速上手](docs/quick-start.md) · [使用手册](docs/README.md) · [更新日志](CHANGELOG.md) · [联系我们](CONTACT.md) · [问题反馈](https://github.com/CillianHao/zbai-office/issues)

</div>

> **仓库说明**：本公开仓库用于维护知白办公的**产品介绍、使用手册、静态官网、更新日志、协议申明与问题反馈**，**不包含任何应用程序源代码**。安装包请仅从官方渠道 [zbaidoc.com](http://www.zbaidoc.com) 下载，并在 [CHANGELOG.md](CHANGELOG.md) 中核对 SHA-256 校验值。

---

## 核心亮点

- **7 大原生编辑器 + 图片轻处理工作台**：将 Word（`.docx`/`.doc`）、Excel（`.xlsx`/`.xls`）、PPT（`.pptx`/`.ppt`）、PDF、画板 / Visio（`.whiteboard`/`.vsdx`/`.vsdm`，支持思维导图与表格数据绘图）、Markdown、HTML 以及本地图片轻处理工作台收进同一窗口；文本/日志大文件内置虚拟滚动「极速视图」，支持 GB18030 / GBK / Big5 / UTF-16 / Shift_JIS / EUC-KR 等多编码自动识别与无损保存。
- **65 种真实支持文件格式**：覆盖主流 Office 文档、PDF 与画板、电子书与标记文档、12 种图片格式及 34 种文本/配置/代码格式，本地秒开。
- **AI 工坊**：一句话生成 Word / Excel / PPT / 画板，选中原位修订追踪，跨文档 `@` 引用与页码溯源问答；支持 OpenAI Responses 协议、**42 项开箱 AI 专业技能**与内置插件热插拔，可在官方 AI 额度、**41+ 自定义模型（BYO API Key，含腾讯混元 Hy4 与 Ling 3.x）** 与 **本地 Ollama** 之间自由切换。
- **19 项离线 PDF 专业工具箱**：涵盖格式转换（6）、页面整理（5）、端侧智能（3）与安全脱敏（5），全部在本地完成，零文件上传。
- **端侧离线语音工坊（sherpa-onnx）**：实时双录转写、说话人分离、4 套纪要模板、有声书渲染、声音克隆与自定义发音词典，音频全程不离本机。
- **通用 Agent & Harness 集成**：内置无头 `zbai` CLI 与双协议 MCP（stdio + HTTP `:10225`），兼容 DeepSeek Harness、ChatGPT、Claude Code / Desktop、Cursor、OpenAI Codex、Gemini CLI、GitHub Copilot、OpenCode、Antigravity 等支持 CLI / Skill / MCP 的智能体。
- **隐私与性能底座**：文档 0 字节上传、Rust 原生宿主 + 标签页休眠与固定（闲置自动释放内存）、Keychain / DPAPI 凭据加密、Ed25519 离线签名许可、模板加密、无遥测 / 无广告 / 无埋点，搭配极简卡片与胶囊开关设置页。
- **知白 Light / 守黑 Dark 双主题 & 22 种语言（含 RTL）**：原子无闪烁主题切换，支持传统节日皮肤与离线中文 PPT 模板库。
- **小说家模式（开发中）**：可选开启的独立长篇创作扩展（AI 5 步开书 / 三级大纲 / 交互关系图谱 / 沉浸码字台），关闭时对日常办公零残留。

---

## 真实界面一览

| 文档中心（守黑 Dark） | 文档中心（知白 Light） |
| :---: | :---: |
| ![文档中心深色](website/assets/shots/home-dark.webp) | ![文档中心浅色](website/assets/shots/home-light.webp) |

| Word 原生编辑 & AI 修订追踪 | Excel 表格 & Rust 公式引擎 |
| :---: | :---: |
| ![Word 编辑器](website/assets/shots/editor-docx.webp) | ![Excel 编辑器](website/assets/shots/editor-xlsx.webp) |

| 画板 / Visio（6 种护眼画布） | 图片轻处理工作台（离线 OCR / 打码 / 漂白） |
| :---: | :---: |
| ![画板编辑器](website/assets/shots/editor-whiteboard-dark.webp) | ![图片轻处理](website/assets/shots/editor-image.webp) |

| PDF 双栏阅读与批注 | 19 项离线 PDF 专业工具箱 |
| :---: | :---: |
| ![PDF 阅读器](website/assets/shots/editor-pdf.webp) | ![PDF 工具箱](website/assets/shots/pdf-tools.webp) |

| 跨文档 AI 溯源问答 | 42 项开箱 AI 专业技能 |
| :---: | :---: |
| ![跨文档 AI](website/assets/shots/ai-ask.webp) | ![AI 专业技能](website/assets/shots/ai-skills.webp) |

| 端侧离线语音工坊 | 设置 → 集成（一键安装 Skill 与 MCP） |
| :---: | :---: |
| ![语音工坊](website/assets/shots/voice-workshop.webp) | ![Agent 与 MCP 集成](website/assets/shots/settings-integration.webp) |

---

## 下载与平台矩阵

| 平台 | 架构 / 要求 | 状态 | 官方下载 |
| :--- | :--- | :---: | :--- |
| **macOS** | Apple Silicon (M 系列) · macOS 13+ | 已发布 | [前往官网下载 .dmg](http://www.zbaidoc.com/?os=mac-arm64#download) |
| **macOS** | Intel (x64) · macOS 13+ | 已发布 | [前往官网下载 .dmg](http://www.zbaidoc.com/?os=mac-intel#download) |
| **Windows** | 64-bit (x64) · Windows 10 / 11 | 已发布 | [前往官网下载 .exe](http://www.zbaidoc.com/?os=win#download) |
| **Android** | APK | 筹备中 | 敬请期待 |
| **HarmonyOS NEXT** | 鸿蒙原生 HAP | 筹备中 | 敬请期待 |
| **iOS / iPadOS** | App Store | 规划中 | 敬请期待 |
| **Linux** | AppImage / .deb | 规划中 | 敬请期待 |

> 点击后将自动定位到官网对应系统的下载卡片（避免浏览器拦截 HTTPS 页面下的 HTTP 文件直链）；如需终端直下与核验 SHA-256，请查看 [CHANGELOG.md](CHANGELOG.md)。

---

## 定价方案

| 方案 | 价格 | 核心权益 |
| :--- | :--- | :--- |
| **免费版** | **¥0 / 永久** | 无需注册离线可用；65 种格式阅读、7 大编辑器（含画板）与语音、图片轻处理、PDF 基础整理；OCR 10 页/日、PDF 转 Word 3 次/日；赠官方 AI 2 万 tokens + 41+ 自配 API Key |
| **知白会员** | **¥12/月 · ¥30/季 · ¥99/年** | 包含免费版全部本地能力；官方 AI 200 万 tokens、联网搜索不限；OCR、转 Word/Excel 与批量队列不限次；20 GB 云存储与全部中文 PPT 模板 |
| **知白 Pro 永久版** | **¥299 / 一次买断** | 全部会员权益与专业工具永久有效（Ed25519 离线签名许可，断网照常验证）；官方 AI 500 万 tokens + 100 GB 云存储；桌面端后续大版本免费升级 |
| **AI 加油包** | **¥9.9 / 100 万 · ¥39 / 500 万** | 一次性入账，永久有效不过期 |

---

## 文档导航

| 目录 / 文件 | 说明 |
| :--- | :--- |
| [docs/README.md](docs/README.md) | 使用手册总目录与阅读路线 |
| [docs/quick-start.md](docs/quick-start.md) | 快速上手：安装校验、双主题与 22 种语言、书架与在线文档 |
| [docs/editors.md](docs/editors.md) | 7 大原生编辑器、65 种支持格式与图片轻处理工作台 |
| [docs/ai-and-skills.md](docs/ai-and-skills.md) | AI 工坊、42 项技能、自定义模型（BYO Key）与本地 Ollama |
| [docs/pdf-and-voice.md](docs/pdf-and-voice.md) | 19 项离线 PDF 工具箱与端侧语音工坊（sherpa-onnx） |
| [docs/cli-and-mcp.md](docs/cli-and-mcp.md) | `zbai` CLI 与 stdio / HTTP MCP（`:10225`）Agent 集成手册 |
| [docs/faq.md](docs/faq.md) | 常见问题解答（许可、离线验签、计费、数据清理、排障） |
| [CHANGELOG.md](CHANGELOG.md) | 版本更新日志与安装包 SHA-256 校验值 |
| [website/](website/README.md) | 静态官网镜像（零构建，支持 GitHub Pages 自动部署） |
| [legal/EULA.md](legal/EULA.md) | 最终用户许可协议（EULA） |
| [legal/PRIVACY.md](legal/PRIVACY.md) | 隐私政策 |
| [legal/MEMBERSHIP.md](legal/MEMBERSHIP.md) | 会员服务条款 |
| [legal/THIRD-PARTY-NOTICES.md](legal/THIRD-PARTY-NOTICES.md) | 第三方开源组件声明 |
| [legal/DISCLAIMER.md](legal/DISCLAIMER.md) | 公开仓库声明、版权商标与防假冒下载说明 |
| [CONTACT.md](CONTACT.md) | 官方联系方式、客服微信与商务合作入口 |

---

## 联系与反馈

- **官方网站**：[http://www.zbaidoc.com](http://www.zbaidoc.com)
- **官方邮箱**（客服 / 隐私 / 退款 / 发票 / 商务）：[support@zbaidoc.com](mailto:support@zbaidoc.com)
- **客服微信**：`zbaidoc_support`
- **问题反馈与功能建议**：[GitHub Issues](https://github.com/CillianHao/zbai-office/issues) 或桌面端「建议与反馈」入口

<img src="website/assets/brand/wechat-qr.webp" width="128" height="128" alt="知白办公客服微信二维码" />
