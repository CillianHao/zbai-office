# 7 大原生编辑器与 65 种支持格式

知白办公将 7 大原生办公与创作编辑器以及图片轻处理工作台统一收进一个桌面窗口，全部在本地解析与渲染。

## 1. 真实支持的 65 种文件格式

| 类别 | 数量 | 支持格式示例 |
| :--- | :---: | :--- |
| **Office 文档** | 6+ | `.docx`、`.doc`、`.xlsx`、`.xls`、`.pptx`、`.ppt` |
| **PDF 与画板** | 4 | `.pdf`、`.whiteboard`、`.vsdx`、`.vsdm` |
| **标记语言与电子书** | 6+ | `.md`、`.html`、`.epub`、`.odt`、`.rtf`、`.stl` |
| **图片格式** | 12 | `PNG`、`JPG`、`WebP`、`SVG`、`AVIF`、`HEIC` 等 |
| **文本、配置与代码** | 34 | `SQL`、`JSON`、`YAML`、`PY`、`TS`、`GO`、`RS` 等 |

---

## 2. 7 大原生编辑器

### ① Word 编辑器（`.docx` / `.doc`）

- 原生排版与表格编辑，支持崩溃恢复条与自动保存。
- 与 AI 写作深度结合：选中段落即可原位润色、扩写或改写，并保留**红绿修订追踪痕迹**，支持逐条接受或驳回。
- 支持一键插入来自画板或图片轻处理工作台的图形与图片。

![Word 原生编辑器](../website/assets/shots/editor-docx.webp)

### ② Excel 编辑器（`.xlsx` / `.xls`）

- 内置 **Rust 高速公式与解析引擎**，大表打开与公式重算响应迅速。
- 支持多工作表管理、条件格式、数据校验、筛选排序、公式批注与导出。
- 支持通过 AI 或 `zbai` CLI 从 CSV/JSON 快速生成结构化工作簿。

![Excel 表格编辑器](../website/assets/shots/editor-xlsx.webp)

### ③ PPT 演示编辑器（`.pptx` / `.ppt`）

- 内置**中文 PPT 模板库**（多套高清商务与汇报模板），离线一键套用。
- 支持 AI 根据大纲或文档内容自动拆解章节、匹配商务模板并分批填充多页幻灯片。
- 支持插入画板导出的矢量图/高清图与图片工作台处理结果。

![中文 PPT 模板库](../website/assets/shots/ppt-library.webp)

### ④ PDF 阅读与批注编辑器（`.pdf`）

- 支持双栏阅读、智能深色模式、高亮批注与侧边 AI 伴读。
- 与「19 项离线 PDF 专业工具箱」无缝联动，详情见 [19 项离线 PDF 工具与语音工坊](pdf-and-voice.md)。

![PDF 阅读与批注](../website/assets/shots/editor-pdf.webp)

### ⑤ 画板 / Visio 编辑器（`.whiteboard` / `.vsdx` / `.vsdm`）

- 原生绘制流程图、架构图与白板草图，兼容查看与编辑 Visio（`.vsdx` / `.vsdm`）。
- 内置 **6 种护眼画布主题**（含深灰、暖纸、淡绿等），可实时切换。
- 支持导入 **Mermaid / draw.io / Excalidraw** 内容。
- 支持导出 **PNG / SVG / PDF / `.vsdx`**，并支持一键插入 Word 与 PPT。
- 支持通过无头 `zbai whiteboard` CLI 与 MCP 创建和查看画板文件。

| 深灰主题 | 暖纸主题 | 淡绿主题 |
| :---: | :---: | :---: |
| ![画板深灰主题](../website/assets/shots/editor-whiteboard-dark.webp) | ![画板暖纸主题](../website/assets/shots/editor-whiteboard-warm.webp) | ![画板淡绿主题](../website/assets/shots/editor-whiteboard-sage.webp) |

### ⑥ Markdown 编辑器（`.md`）

- 实时预览与目录大纲定位，支持数学公式（KaTeX）与图表（Mermaid）。
- 可与 Word / TXT 互相转换（含 `zbai convert` 命令行）。

### ⑦ HTML 编辑器（`.html`）

- 基于 CodeMirror 的源码编辑与实时预览联动，适合查看与修改本地网页报表、原型文档与静态说明页。

---

## 3. 图片轻处理工作台

打开任意受支持的图片格式即可进入本地图片轻处理工作台，全部操作均在本机完成：

- **秒开预览与裁剪改尺寸**：内置 **9 种常用裁剪比例**与自由裁剪。
- **隐私脱敏与标注**：支持区域打码、文字/箭头标注、平铺水印以及 **EXIF 隐私元数据清理**。
- **扫描件漂白**：优化手机拍照文档的纸面底色与文字对比度。
- **离线 OCR 识字**：macOS 使用系统 Vision OCR，Windows 使用 WinRT OCR，无须上传图片。
- **导出与联动**：支持多格式导出、单页 PDF 导出，以及一键插入 Word / PPT / 画板或交给 AI 协作分析。

![图片轻处理工作台](../website/assets/shots/editor-image.webp)

---

## 4. 小说家模式（开发中）

小说家模式是面向长篇网络文学与严肃创作的**独立可选扩展**（默认关闭，关闭时对日常办公工作台零残留）。当前处于开发阶段，以下为交互原型预览：

- **AI 5 步开书流水线**：选类型文风 → 故事大纲 → 全书总纲 → 章纲 → 细纲试写。
- **三级大纲工作台**：总纲世界观、卷章列表与场景节拍字数精准控盘。
- **交互式人物关系图谱**：按卷切换时间切片，AI 校验关系一致性。
- **沉浸码字台**：自动装配上下文、去 AI 味精修与防吃书审校。

| AI 5 步开书 | 三级大纲工作台 |
| :---: | :---: |
| ![AI 5 步开书](../website/assets/shots/novelist-wizard.webp) | ![三级大纲工作台](../website/assets/shots/novelist-outline.webp) |

| 交互关系图谱 | 沉浸码字台 |
| :---: | :---: |
| ![交互关系图谱](../website/assets/shots/novelist-graph.webp) | ![沉浸码字台](../website/assets/shots/novelist-writer.webp) |
