# 第三方开源组件声明（THIRD-PARTY-NOTICES）

知白办公（zbai office）集成了若干第三方开源软件组件、原生库与字体/词库数据，各自适用其原始开源许可协议。

> **完整清单随包分发**：每位用户在安装知白办公桌面客户端后，均可直接在安装目录内查阅精确到具体依赖版本与许可证全文的 `THIRD-PARTY-NOTICES.md` 与 `LICENSES.chromium.html`，无需访问任何外部代码仓库。

## 模块层级与主要开源组件

| 模块层级 | 主要组件 | 许可协议 |
| :--- | :--- | :--- |
| **办公内核（7 套编辑器）** | Docs / Sheets / Slides / PDF / HTML / Markdown / Whiteboard & Visio 及相关核心解析/渲染组件（已做品牌与本地适配修改） | Apache-2.0 |
| **桌面与界面层** | Electron（含 Chromium）、React、CodeMirror 6、TipTap、Univer、Konva、KaTeX、Mermaid、Fluent UI System Icons | MIT / Apache-2.0 |
| **文档与 PDF 引擎** | PDF.js（`pdfjs-dist`）、`@embedpdf/pdfium`、`pdf-lib`、`docx`、`jszip`、`fast-xml-parser`、`officecrypto-tool` | Apache-2.0 / MIT |
| **Rust 原生引擎** | 表格高速公式引擎（`xlsx-sidecar`）与 Rust 原生宿主（含 `calamine`、`ironcalc`、`quick-xml`、`serde` 等 111 个 crate） | 见各自 crate 声明 |
| **Agent 与 MCP 协议** | `@modelcontextprotocol/sdk`、`zod`、`undici` | MIT |
| **端侧语音与编码** | `sherpa-onnx-node`（本地语音推理）；MP3 编码组件 `@breezystack/lamejs` 独立分发 | Apache-2.0 / LGPL-3.0 |
| **字体与参考数据** | 开源字体子集（Carlito、Liberation、Sarabun、DMSans、Noto CJK 等）、Unicode Character Database 17.0.0、WordNet 3.0 | 各自对应开源协议 |

## LGPL-3.0 组件说明

MP3 编码组件 `@breezystack/lamejs` 以 **LGPL-3.0** 协议授权，并作为独立可替换模块随安装包提供于 `node_modules/@breezystack/lamejs`。你可以在不修改知白主程序其他部分的前提下替换它。如果你希望完全避免使用 LGPL 编码组件，可以在有声书输出设置中选择 **WAV** 格式。

## 上游致谢与合规联系

我们衷心感谢上述开源项目及其维护者。如发现任何署名、许可文本遗漏或合规疑问，请随时联系：[support@zbaidoc.com](mailto:support@zbaidoc.com)。
