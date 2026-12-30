# 知白办公官网（zbai office · v0.19.20）

零构建步骤、零外部 CDN / 零 Google Fonts 的静态官网目录，可直接部署到 `zbaidoc.com`。

## 核心特性

- **鲜亮宝石蓝夜色 + Origin 风写实流云 Hero + 沉浸光感 Dock**：以 `#111626` 深邃宝石蓝为基底，移除板块之间的生硬分割线，改用通透渐变自然衔接；参考 Origin 的静谧晴空（`hero-sky.webp` + 无缝平铺写实积云层 `hero-clouds.webp`，单一 GPU 合成层平移并在离屏时自动暂停）。首屏默认置顶并展示 **「文档中心」** 实拍画面，顶部悬浮导航及全平台下载下拉菜单均采用鸿蒙 7 风格**沉浸光感晶体材质**（通透折射、弧面高光倒角、底部焦散回光、色散边缘光与桌面端鼠标点光源跟随）；Hero 主按钮精简为纯白单键系统直下，多平台下拉菜单集中于顶栏 Dock（完整兼容 `prefers-reduced-motion`）。
- **100% 真实 v0.19.1 界面截图（19 张 WebP + 高清放大灯箱，零虚构示意）**：
  - **12 张 v0.19.1 桌面端实拍图**（全部重截自已编译 `v0.19.1` 桌面端，`1680×1102` 统一比例）：文档中心深/浅双主题、跨文档 AI 问答、42 项 AI 技能、19 项离线 PDF 工具箱、PPT 模板库、端侧语音工坊、设置集成、**真实 `ImageViewer` 图片轻处理工作台**，以及内嵌合成的 Word / Excel / PDF 编辑器画面。
  - **3 张桌面端内嵌画板实拍图**（护眼深灰 / 护眼暖纸 / 护眼淡绿实时切换）。
  - **4 张小说家模式交互原型 2× Retina 深色全屏截图**（`2160×1350`，`q=92`）：AI 5 步开书 / 三级大纲 / 关系图谱 / 沉浸码字台，清晰标注「开发中」。
- **中英文实时切换**：顶部悬浮玻璃 Dock 与移动端抽屉支持 `中文 | EN` 切换，同步更新浏览器标签页标题（`知白办公` ↔ `zbai office`）、全部文案、AI 演示、PDF 工具清单、CLI/MCP 示例与弹窗。
- **精确格式口径**：依据桌面端源码核实为 **65 种真实支持文件格式**。
- **通用 Agent & Harness**：展示无头 `zbai` CLI、`zbai whiteboard`、stdio MCP 与 HTTP MCP（`:10225`），兼容 DeepSeek Harness、ChatGPT、Claude Code / Desktop、Cursor、OpenAI Codex、Gemini CLI、GitHub Copilot、OpenCode、Antigravity 等所有智能体。
- **系统自适应下载**：自动识别访问者 OS 与 macOS 芯片架构（通过 `User-Agent Client Hints` + WebGL 渲染器自动区分 **Intel x64** 与 **Apple Silicon arm64**，支持 `?os=mac-intel|mac-arm64|win|android|harmony|ios|linux` 与 `?arch=x64|arm64`），Hero 区域为简洁纯白单键直下按钮，顶部 Dock 保留白色分体下载胶囊与鸿蒙风沉浸光感全平台下拉面板；底部 `#download` 默认聚焦当前系统卡片并可展开全平台矩阵。保留 `/download/latest.json` 线上同步契约与 `/api/v1/stats/downloads` 静默统计。
- **协议与隐私**：页脚三项（隐私政策 / 会员服务条款 / 第三方许可声明）均为完整站内双语弹窗，**零外部私有仓库（GitHub）链接**。

## 本地预览

```bash
python3 -m http.server 8767 --directory .
# 访问 http://127.0.0.1:8767/website/
```

> 注：本地静态预览下请求 `/download/latest.json` 返回 404 属正常现象，页面会自动回退至内置直链配置。

## 目录结构

- `index.html` — 单页主文档（`?v=0.19.20` 缓存参数）
- `assets/site.css` — 鲜亮深色主题、写实流云层与轻快 GPU 动效样式
- `assets/site.js` — 双语引擎、OS 检测、下载同步、灯箱、滚动显现、离屏暂停云层与弹窗逻辑
- `assets/brand/` — 知白品牌 SVG 图标（透明自适应标签页图标 `favicon.svg`、顶栏/页脚透明底 `logo-dark-flat-round.svg` 与客服微信二维码 `wechat-qr.webp`）
- `assets/editorial/` — 晴空背景（`hero-sky.webp`）、无缝写实积云层（`hero-clouds.webp`）及功能卡片实景写真底图 WebP
- `assets/shots/` — 19 张真实 v0.19.1 界面与原型截图 WebP
