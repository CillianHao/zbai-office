# 更新日志（CHANGELOG）

本文档记录知白办公（zbai office）桌面端的公开发布历史与官方安装包校验值。

> 请仅通过官方域名 [http://www.zbaidoc.com](http://www.zbaidoc.com) 下载安装包，并在安装前核对 SHA-256 校验值。

---

## v0.19.3（2026-12-29）

### 主要更新

1. **新增文本/日志大文件「极速视图」**：大文件秒开虚拟滚动浏览，工具栏支持一键切换完整编辑模式。
2. **新增多编码自动识别与无损保存**：支持 GB18030 / GBK / Big5 / UTF-16 / Shift_JIS / EUC-KR 等常见编码，告别中文乱码。
3. **新增标签页休眠与固定功能**：后台标签自动休眠释放内存，支持固定常用标签与打开文档后停留首页设置。
4. **办公与 AI 能力升级**：画板新增思维导图与表格数据绘图能力，AI 模型中心补齐腾讯混元 Hy4 与 Ling 3.x 支持。
5. **界面焕新**：设置页升级为极简卡片与胶囊开关，新增底部快捷键提示条开关及「关于知白办公」弹窗。
6. **问题修复与优化**：修复若干 bug，优化主题配色、多语言、窗口缩放及各编辑器使用体验。

### 官方安装包与 SHA-256 校验

| 平台 | 文件名 | 大小 | SHA-256 | 下载 |
| :--- | :--- | :---: | :--- | :--- |
| macOS (Apple Silicon) | `zhibai-0.19.3-mac-arm64.dmg` | 210 MB | `83f9bf4136d271bb312bef527bb95607651d76c9af57ac339174b9a95859026e` | [前往官网下载](http://www.zbaidoc.com/?os=mac-arm64#download) |
| macOS (Intel) | `zhibai-0.19.3-mac-x64.dmg` | 219 MB | `b3c889130b454d35361a06a550eddfe8a7370560a16718997be15cbac59a4520` | [前往官网下载](http://www.zbaidoc.com/?os=mac-intel#download) |
| Windows (64-bit) | `zhibai-0.19.3-win-x64-setup.exe` | 175 MB | `10a59cf1370c27b4500cfab73518d2fd4ec211a6ba72ce5cbc3c53a4720e096c` | [前往官网下载](http://www.zbaidoc.com/?os=win#download) |

终端直下与校验示例：

```bash
# macOS (Apple Silicon)
curl -LO http://www.zbaidoc.com/download/zhibai-0.19.3-mac-arm64.dmg
shasum -a 256 zhibai-0.19.3-mac-arm64.dmg

# macOS (Intel)
curl -LO http://www.zbaidoc.com/download/zhibai-0.19.3-mac-x64.dmg
shasum -a 256 zhibai-0.19.3-mac-x64.dmg

# Windows (PowerShell)
curl.exe -LO http://www.zbaidoc.com/download/zhibai-0.19.3-win-x64-setup.exe
Get-FileHash .\zhibai-0.19.3-win-x64-setup.exe -Algorithm SHA256
```

---

## v0.19.2（2026-12-24）

1. **Rust 原生宿主与包体瘦身**：用 Rust 原生宿主替代独立 Node 24 sidecar，移除 LOK 残留，落地离线验签与模板加密。
2. **自定义 AI 支持 OpenAI Responses 协议**：打通桌面端自定义端点配置到内嵌办公编辑器 AI 面板的协议透传。
3. **办公内核全面升级**：升级内嵌编辑器 AI 交互（会话管理、回滚点、Pages 风格功能区），增强 PDF 增量保存、白板 AI 生图与崩溃保护，并新增内置插件热插拔运行时。
4. **问题修复**：修复表格中文按拼音排序、HTML 转 DOCX 纯浮动容器内容丢失、`file://` URI 启动打开文档失败、macOS 暗色瓦片色差与 AI 侧栏拖拽抖动、更新弹窗日志区间及长对话 SSE 流式超时中断等问题。

---

## v0.19.1（2026-12-16）

### 主要更新

1. **进程与内存占用深度优化**：办公引擎与 Skill Host 全面按需懒加载，闲置 10 分钟自动回收子进程，显著降低日常运行与后台内存占用；落地 Rust 原生宿主、Ed25519 离线验签与模板加密。
2. **启动与界面流畅度升级**：重构开屏 Logo 动效调度告别启动掉帧，优化浅/深色主题原子切换彻底消除文字闪隐，并提升窗口缩放与全屏切换时的跟手度。
3. **交互与稳定性修复**：优化标签栏、在线文档弹窗与 AI 对话区视觉及交互细节，修复打包态沙箱工作目录与多编辑器 IPC 通道偶发覆盖问题。

### 官方安装包与 SHA-256 校验

| 平台 | 文件名 | 大小 | SHA-256 | 下载 |
| :--- | :--- | :---: | :--- | :--- |
| macOS (Apple Silicon) | `zhibai-0.19.1-mac-arm64.dmg` | 262 MB | `5557454ca36a1921f1930822a0ce77998d3ba3a28c231a0ec988c1631c084fc8` | [前往官网下载](http://www.zbaidoc.com/?os=mac-arm64#download) |
| macOS (Intel) | `zhibai-0.19.1-mac-x64.dmg` | 271 MB | `af1eab05821670b46b9dd2e700742ef7d0cd2519a996f41daa3eb6b03d13a1f7` | [前往官网下载](http://www.zbaidoc.com/?os=mac-intel#download) |
| Windows (64-bit) | `zhibai-0.19.1-win-x64-setup.exe` | 194 MB | `29e3715001f56e38233ada982ee60f8dfea75fd31e21c4793b49a9c365bef177` | [前往官网下载](http://www.zbaidoc.com/?os=win#download) |

终端直下与校验示例：

```bash
# macOS (Apple Silicon)
curl -LO http://www.zbaidoc.com/download/zhibai-0.19.1-mac-arm64.dmg
shasum -a 256 zhibai-0.19.1-mac-arm64.dmg

# macOS (Intel)
curl -LO http://www.zbaidoc.com/download/zhibai-0.19.1-mac-x64.dmg
shasum -a 256 zhibai-0.19.1-mac-x64.dmg

# Windows (PowerShell)
curl.exe -LO http://www.zbaidoc.com/download/zhibai-0.19.1-win-x64-setup.exe
Get-FileHash .\zhibai-0.19.1-win-x64-setup.exe -Algorithm SHA256
```

---

## v0.19.0（2026-12-15）

1. **新增「画板」与 Visio 编辑器**：支持 `.whiteboard` / `.vsdx` / `.vsdm` 本地绘制与查看，内置 6 种护眼画布主题，并支持跨文档插入 Word / PPT 及 CLI / MCP 调用。
2. **新增本地图片轻处理工作台**：支持主流图片格式秒开预览、裁剪/改尺寸、打码标注、扫描件漂白、平铺水印、EXIF 隐私清理、多格式/单页 PDF 导出、离线 OCR 识字（macOS Vision / Windows WinRT），以及一键插入 Office 文档与 AI 协作。
3. **办公内核与底层引擎升级**：同步升级 Office 核心组件、Rust 表格引擎与 Electron 43.9.2；新增崩溃恢复条、全局度量单位、文档分组一键收藏及更多 AI 模型与推理强度配置。
4. **视觉统一与多项修复**：统一全编辑器品牌视觉、保存提示与 AI 侧栏交互；重点修复 PDF 智能深色模式、矢量编辑重影残留、保存重载闪烁及 Markdown 目录定位等问题。

---

## v0.18.4（2026-12-13）

1. 新增首页鎏金流光公告栏与顶栏消息中心，支持公告 / 广告 / 个人消息分类及外链一键跳转浏览器。
2. 新增工作台侧栏「访问官网」快捷入口，直达知白官方网站。
3. 升级更新提醒弹窗，支持跨版本合并展示历史更新日志并滚动浏览。
4. 全面补齐桌面端多语言覆盖，涵盖首页天气签到、公告、反馈、设置集成、个人中心、收银台及语音纪要。

---

## v0.18.3（2026-12-13）

1. **新增「建议与反馈」入口**：支持按问题类型提交反馈，登录用户可查看处理进度与官方回复。
2. **搜索模型配置升级**：网络搜索服务商支持自定义接口地址，留空自动使用内置默认地址。
3. **修复语音录音回音复读与转写错乱**：解决冷启动重入导致的重录问题，并修复润色失败字数清零与「AI 深聊」异常。
4. **修复 AI 文档编辑长度截断**：提升输出上限、支持多页模板分批填充与长回复自动续写。

---

## v0.18.x 里程碑

- 上线通用无头 `zbai` CLI 与双协议 MCP（stdio + HTTP `:10225`）实时编辑，支持任意 AI Agent / Harness 接入。
- 上线 22 种界面语言（含 RTL）与离线中文 PPT 模板库。
- 完善端侧离线语音工坊（sherpa-onnx）与 19 项离线 PDF 工具箱。
