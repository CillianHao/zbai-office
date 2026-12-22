# 知白办公静态官网（zbai office）

零构建步骤、零外部 CDN / 零 Google Fonts 的纯静态官网镜像，可直接部署到 [http://www.zbaidoc.com](http://www.zbaidoc.com)，也可通过本仓库的 GitHub Actions 工作流（`.github/workflows/pages.yml`）一键发布至 GitHub Pages。

> 本目录仅包含静态网页展示资源与脱敏后的公开产品介绍，不包含任何知白客户端或服务端源代码。

## 核心特性

- **鲜亮宝石蓝夜色 + 流云 Hero + 光感 Dock**：以 `#111626` 深邃宝石蓝为基底，支持 `hero-sky.webp` + 无缝平铺积云层 `hero-clouds.webp`（离屏自动暂停，完整兼容 `prefers-reduced-motion`）。
- **19 张真实桌面端与原型截图**：含文档中心深/浅双主题、Word / Excel / PDF 编辑器、画板 / Visio 三套护眼主题、图片轻处理工作台、跨文档 AI 问答、42 项 AI 技能、19 项离线 PDF 工具箱、PPT 模板库、端侧语音工坊、设置集成，以及小说家模式（开发中）4 张原型截图。
- **中英文实时切换**：顶部导航与移动端抽屉支持 `中文 | EN` 即时切换。
- **系统自适应下载**：自动识别 macOS（区分 Apple Silicon arm64 / Intel x64）、Windows、Android、HarmonyOS NEXT、iOS 与 Linux。线上部署在 `zbaidoc.com` 时自动读取 `/download/latest.json` 动态同步最新版本与体积；在 GitHub Pages 等独立静态托管环境下会自动回退到 `http://www.zbaidoc.com/download/` 官方直链。
- **站内双语协议弹窗**：隐私政策、会员服务条款、第三方开源组件声明均可直接在页面内弹窗阅读。

## 本地预览

在仓库根目录执行：

```bash
python3 -m http.server 8767 --directory website
# 访问 http://127.0.0.1:8767/
```

> 本地静态预览下请求 `/download/latest.json` 返回 404 属正常现象，页面会自动回退至内置官方直链配置。

## 开启 GitHub Pages

1. 进入本仓库 **Settings → Pages**。
2. 在 **Build and deployment → Source** 中选择 **GitHub Actions**。
3. 当 `main` 分支的 `website/**` 更新（或在 **Actions** 中手动触发 `Deploy GitHub Pages`）时，将自动构建并部署本目录。

## 目录结构

- `index.html` — 单页主文档
- `assets/site.css` — 视觉样式与动效
- `assets/site.js` — 双语引擎、OS/芯片检测、下载同步、灯箱与弹窗逻辑
- `assets/brand/` — 知白品牌 SVG 图标与客服微信二维码
- `assets/editorial/` — Hero 晴空流云与卡片底图 WebP
- `assets/shots/` — 19 张真实界面与原型截图 WebP
