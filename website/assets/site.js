/* ============================================================================
   知白办公 · 交互与双语引擎（v0.19.4）
   - 鲜亮宝石蓝夜色主题 + 18 张真实桌面/画板/小说家原型截图 + 放大灯箱
   - 完整中文 / 英文实时切换（浏览器标题：知白办公 ↔ zbai office）
   - 自动识别操作系统（支持 ?os=mac|win|android|harmony|ios|linux）
   - 白色分体下载胶囊 + 全平台下拉菜单 + 单系统聚焦下载卡片
   - 保留 /download/latest.json 同步契约与 /api/v1/stats/downloads 静默统计
   - 零外部私有 GitHub 链接，协议与隐私 3 项内置站内双语弹窗
   ============================================================================ */

(() => {
  'use strict';

  /* ---------- 下载直链配置（线上优先读取 /download/latest.json） ---------- */
  const DOWNLOAD_URLS = {
    'mac-arm64': 'http://www.zbaidoc.com/download/zhibai-mac-arm64.dmg',
    'mac-x64': 'http://www.zbaidoc.com/download/zhibai-mac-x64.dmg',
    'win-x64': 'http://www.zbaidoc.com/download/zhibai-win-x64-setup.exe',
    'android-apk': '',
    'harmony-hap': '',
    'ios-store': '',
    'linux-appimage': '',
  };
  const RELEASE_SIZES = { 'mac-arm64': '', 'mac-x64': '', 'win-x64': '', 'android-apk': '' };
  let currentVersion = '0.19.1';

  /* ---------- 双语字典 ---------- */
  const I18N = {
    zh: {
      pageTitle: '知白办公',
      brandName: '知白办公',
      navAi: 'AI 工坊',
      navWork: '功能预览',
      navNovel: '小说家模式',
      navPlanned: '开发中',
      navAgent: 'Agent / MCP',
      navPrice: '定价',
      navDl: '下载',
      navLangLabel: '语言',
      navAllDl: '全平台下载',

      heroTitle: '知其白，<em>守其黑</em>',
      heroSub: '在本地用 AI 生成、编写并理解每一份文档、画板与图片。',
      heroAgentBtn: '接入任意 AI Agent',
      trust1: '文档 0 字节上传',
      trust2: 'Rust 原生内核',
      trust3: '无需注册即用',

      tabWord: 'AI 写 Word',
      tabWb: '画板 / Visio',
      tabImg: '图片轻处理',
      tabPdfEdit: 'AI 读 PDF',
      tabExcel: 'AI 做 Excel',
      tabAsk: '跨文档 AI',
      tabHome: '文档中心',
      tabPdfTools: 'PDF 工具箱',

      realShot: '桌面实拍',
      wbBuiltShot: '真实画板引擎',
      zoomHint: '点击图片放大查看',
      wbDark: '深灰',
      wbWarm: '暖纸',
      wbSage: '淡绿',

      capDocx: 'Word 原生编辑 · AI 润色与修订追踪',
      capWb: '画板 / Visio · 6 种护眼画布主题',
      capImg: '图片轻处理 · 离线 OCR、裁剪打码与 EXIF 清理',
      capPdf: 'PDF 双栏阅读、批注与 AI 伴读',
      capXlsx: 'Excel 表格与 Rust 高速公式引擎',
      capAsk: '跨文档 @ 引用与页码溯源问答',
      capHome: '文档中心 · 书架分组与本地天气',
      capPdfTools: '19 项离线 PDF 专业工具箱',

      s1v: '7 大', s1l: '原生编辑器（含画板）',
      s2v: '65 种', s2l: '真实支持文件格式',
      s3v: '19 项', s3l: '离线 PDF 专业工具',
      s4v: '42 项', s4l: '开箱 AI 专业技能',
      fmt1: 'Office · DOCX/DOC/XLSX/XLS/PPTX/PPT',
      fmt2: 'PDF 与画板 · PDF/WHITEBOARD/VSDX/VSDM',
      fmt3: '标记与电子书 · MD/HTML/EPUB/ODT/RTF/STL',
      fmt4: '12 种图片 · PNG/JPG/WebP/SVG/AVIF/HEIC',
      fmt5: '34 种文本配置代码 · SQL/JSON/YAML/PY/TS/GO/RS',

      aiKicker: 'AI STUDIO',
      aiTitle: '一句话生成，<em>原位</em>修订。',
      aiSub: '官方 AI、41+ 自定义模型与本地 Ollama 自由切换。',
      aiM1: '01 生成文档', aiM2: '02 修订追踪', aiM3: '03 跨文档问答',
      aiKDoc: 'Word', aiKXls: 'Excel', aiKPpt: 'PPT', aiKWb: '画板',
      aiP1T: '42 项专业技能', aiP1Tags: ['合同起草', '商业计划', '财报分析', '自动取用'],
      aiP2T: '跨文档溯源', aiP2Tags: ['@ 多文档', '页码标注', '差异比对', '风控审查'],
      aiP3T: '41+ 自定义模型 & 本地 Ollama',
      provLocal: '本地 Ollama',

      bentoKicker: 'VISUAL WORKSPACE',
      bentoTitle: '看得见的<em>真实</em>界面与护眼体验。',
      bentoSub: '保留全部桌面端真实截图，点击任意画面即可高清放大。',

      wbCardK: 'WHITEBOARD & VISIO',
      wbCardT: '画板与 Visio，一窗绘制。',
      wbCardP: '6 种护眼画布 · Mermaid / draw.io / Excalidraw 导入。',
      wbCardB1: '导出 PNG / SVG / PDF / .vsdx',
      wbCardB2: '一键插入 Word 与 PPT',

      imgCardK: 'IMAGE STUDIO',
      imgCardT: '图片轻处理工作台。',
      imgCardP: '离线 OCR、9 种裁剪比例、打码漂白与 EXIF 清理。',
      imgTag1: '离线 OCR', imgTag2: '9 种裁剪比例', imgTag3: '打码漂白', imgTag4: '插入 Word / PPT / 画板',

      themeCardT: '知白 Light / 守黑 Dark',
      themeCardP: '原子无闪烁切换 · 22 种语言含 RTL · 节日皮肤。',
      tLight: '知白 Light', tDark: '守黑 Dark',

      pptCardT: '中文 PPT 模板库',
      pptCardP: '内置多套高清商务与汇报模板，离线一键套用。',

      voiceCardT: '端侧离线语音工坊',
      voiceCardP: '音频全程不离本机（sherpa-onnx）。',
      vTag1: '实时双录转写', vTag2: '说话人分离', vTag3: '4 套纪要模板', vTag4: '有声书渲染', vTag5: '声音克隆',

      privK: 'RUST NATIVE & PRIVACY',
      privT: '全部离线，零字节上传。',
      privP: 'Rust 原生宿主替代 Node 24 Sidecar，闲置 10 分钟自动回收内存。',
      privB1: 'Keychain / DPAPI 凭据加密',
      privB2: 'Ed25519 离线签名许可',
      privB3: '无遥测 · 无广告 · 无埋点',

      pdfKicker: '19 OFFLINE PDF TOOLS',
      pdfTitle: '19 项 PDF 工具，<em>零</em>上传。',
      pdfSub: '转换、整理、OCR 与物理脱敏，全部在本地完成。',
      pdfCatAll: '全部 19 项', pdfCatConv: '格式转换 6', pdfCatOrg: '页面整理 5', pdfCatSmart: '端侧智能 3', pdfCatSec: '安全脱敏 5',

      novelBadge: '开发中 · IN DEVELOPMENT',
      novelTitle: '小说家模式，<em>独立</em>创作扩展。',
      novelSub: '以下为交互原型深色全屏实拍；可选开启，关闭时办公工作台零残留。',
      novelTag: '开发中 · 原型实拍',
      novTab1: 'AI 5 步开书', novTab2: '三级大纲工作台', novTab3: '交互关系图谱', novTab4: '沉浸码字台',
      novCap1: 'AI 5 步开书流水线：选类型文风 → 故事大纲 → 全书总纲 → 章纲 → 细纲试写',
      novCap2: '三级大纲工作台：总纲世界观、卷章列表与场景节拍字数精准控盘',
      novCap3: '交互式人物关系图谱：按卷切换时间切片，AI 校验关系一致性',
      novCap4: '沉浸码字台：自动装配上下文、去 AI 味精修与防吃书审校',

      agentKicker: 'UNIVERSAL CLI & MCP',
      agentTitle: '接入<em>任意</em> AI Agent 与 Harness。',
      agentLead: '内置无头命令行 zbai 与 stdio / HTTP MCP，适配所有支持 CLI、Skill 或 MCP 的智能体与工作流。',
      copyBtn: '复制',
      copiedToast: '已复制命令到剪贴板',
      hubCore: '知白本地引擎 · zbai CLI / MCP',
      hubMore: '以及任意支持 CLI / Skill / MCP 的 Agent 与 Harness',
      agentShotCap: '设置 → 集成：一键安装 Skill 与 MCP',

      priceKicker: 'PRICING',
      priceTitle: '本地核心免费，<em>云端</em>按需。',
      pFreeN: '免费版', pFreeD: '本地阅读、7 大编辑器与自配 API Key', pFreePer: '/ 永久', pFreeM: '个人与学习零门槛上手',
      pFreeF1: '65 种格式阅读、7 大编辑器（含画板）与语音', pFreeF2: '图片轻处理、PDF 基础整理与导出图片', pFreeF3: 'OCR 10 页/日 · PDF 转 Word 3 次/日', pFreeF4: '赠官方 AI 2 万 tokens + 41+ 自配 Key',
      pFreeBtn: '免费下载客户端', pFreeNote: '无需注册，离线可用',

      pVipN: '知白会员 · 年卡', pVipD: '官方 AI 大额度、19 项 PDF 与中文模板库', pVipPer: '/ 年', pVipM: '折合月均 ¥8.3（原价 ¥216）', pVipPop: '推荐方案',
      pVipF1: '包含免费版全部本地能力', pVipF2: '官方 AI 200 万 tokens · 联网搜索不限', pVipF3: 'OCR、转 Word/Excel 与批量队列不限次', pVipF4: '20 GB 云存储与全部 PPT 模板',
      pVipBtn: '下载并在应用内升级', pVipNote: '另支持月卡 ¥12 / 季卡 ¥30',

      pProN: '知白 Pro · 永久版', pProD: '一次买断，持续享桌面端版本迭代', pProPer: '/ 一次', pProM: 'Ed25519 离线签名许可，永久有效',
      pProF1: '全部会员权益与专业工具永久有效', pProF2: '官方 AI 500 万 tokens + 100 GB 云存储', pProF3: '桌面端后续大版本免费升级', pProF4: '加油包：¥9.9 / 100 万 · ¥39 / 500 万',
      pProBtn: '下载了解 Pro', pProNote: '断网环境照常验证权益',

      dlKicker: 'DOWNLOAD',
      dlTitle: '下载知白办公',
      dlSub: '已为你自动匹配当前系统；随时可展开全平台列表。',
      dlAllOpen: '查看全平台下载（macOS / Windows / Android / 鸿蒙 / iOS / Linux）',
      dlAllClose: '收起全平台下载列表',
      dlViewLog: '查看更新日志',

      logKicker: 'CHANGELOG',
      logTitle: '持续迭代，<em>清晰</em>记录。',
      l1T: 'Rust 原生宿主、内存自动回收与双端无闪烁升级', l1P: '替代 Node 24 Sidecar，落地 Ed25519 离线验签、模板加密与闲置 10 分钟子进程回收。',
      l2T: '画板 / Visio 编辑器、本地图片轻处理与 WinRT / Vision OCR', l2P: '支持 .whiteboard / .vsdx / .vsdm 与 6 种护眼画布；升级 Electron 43.9.2 与 Rust 表格引擎。',
      l3T: '通用 zbai CLI、MCP 双协议、22 种语言与 PPT 模板库', l3P: '上线无头 CLI 与 HTTP MCP（10225）实时编辑，支持任意 Agent / Harness 接入。',

      footSlogan: '知其白，守其黑。本地优先的 AI 办公与创作工作台。',
      backTopLabel: '返回顶部',
      footCol1: '产品', footCol2: '获取', footCol3: '协议与隐私', footCol4: '联系我们',
      contactEmail: '邮箱', contactWechat: '微信', contactIssues: '反馈',
      contactQrHint: '微信扫码联系',
      contactQrCap: '知白办公客服微信 · 微信号：zbaidoc_support',
      copiedWechat: '已复制微信号：zbaidoc_support',
      footLinkNovel: '小说家模式（开发中）',
      footLinkDl: '系统专属下载', footLinkAll: '全平台下载矩阵',
      legalPrivacy: '隐私政策', legalMember: '会员服务条款', legalThird: '第三方许可声明',
      footBottomR: 'ZBAI OFFICE v0.19.1 · LOCAL FIRST · ZERO TELEMETRY',

      popDesktop: '桌面端 · 现已发布',
      popMobile: '移动与更多平台',
      popAll: '查看全部平台与更新日志',
      popCurrent: '当前系统',
      popSoon: '筹备中',
      popPlan: '规划中',
      popAndSoon: 'APK 筹备中 · 敬请期待',
      popHarSoon: '鸿蒙原生端 · 敬请期待',
      popIosSoon: 'App Store 规划中',
      popLinSoon: 'AppImage / .deb 规划中',
      osBtnMac: '下载 macOS 版',
      osBtnWin: '下载 Windows 版',
      osBtnAndroid: 'Android 筹备中',
      osBtnHarmony: 'HarmonyOS 筹备中',
      osBtnIos: 'iOS 筹备中',
      osBtnLinux: 'Linux 筹备中',
      tilePub: '已发布', tileSoon: '筹备中', tilePlan: '规划中',
    },

    en: {
      pageTitle: 'zbai office',
      brandName: 'zbai office',
      navAi: 'AI Studio',
      navWork: 'Features',
      navNovel: 'Novelist',
      navPlanned: 'IN DEV',
      navAgent: 'Agent / MCP',
      navPrice: 'Pricing',
      navDl: 'Download',
      navLangLabel: 'Language',
      navAllDl: 'All Platforms',

      heroTitle: 'Clarity in White, <em>Precision</em> in Black',
      heroSub: 'Generate, edit, and understand every document, whiteboard, and image — right on your device.',
      heroAgentBtn: 'Connect Any AI Agent',
      trust1: '0 Bytes Uploaded',
      trust2: 'Rust Native Host',
      trust3: 'No Sign-Up Needed',

      tabWord: 'Word + AI',
      tabWb: 'Whiteboard',
      tabImg: 'Image Studio',
      tabPdfEdit: 'PDF + AI',
      tabExcel: 'Excel Engine',
      tabAsk: 'Multi-Doc AI',
      tabHome: 'Library',
      tabPdfTools: 'PDF Tools',

      realShot: 'Real Capture',
      wbBuiltShot: 'Real Whiteboard',
      zoomHint: 'Click to zoom',
      wbDark: 'Dark',
      wbWarm: 'Warm',
      wbSage: 'Sage',

      capDocx: 'Native Word Editor · AI Polish & Track Changes',
      capWb: 'Whiteboard / Visio · 6 Eye-Care Canvas Themes',
      capImg: 'Image Studio · Offline OCR, Crop, Redact & EXIF Strip',
      capPdf: 'Dual-Pane PDF Reader, Annotations & AI',
      capXlsx: 'Excel Sheets with Rust Formula Engine',
      capAsk: 'Cross-Doc @ Mentions & Cited Answers',
      capHome: 'Document Library · Groups & Local Weather',
      capPdfTools: '19 Offline PDF Utilities',

      s1v: '7', s1l: 'Native Editors (incl. Whiteboard)',
      s2v: '65', s2l: 'Verified File Formats',
      s3v: '19', s3l: 'Offline PDF Tools',
      s4v: '42', s4l: 'Built-In AI Skills',
      fmt1: 'Office · DOCX/DOC/XLSX/XLS/PPTX/PPT',
      fmt2: 'PDF & Board · PDF/WHITEBOARD/VSDX/VSDM',
      fmt3: 'Markup & Books · MD/HTML/EPUB/ODT/RTF/STL',
      fmt4: '12 Images · PNG/JPG/WebP/SVG/AVIF/HEIC',
      fmt5: '34 Text & Code · SQL/JSON/YAML/PY/TS/GO/RS',

      aiKicker: 'AI STUDIO',
      aiTitle: 'Generate in one line. <em>Edit</em> inline.',
      aiSub: 'Switch freely between official AI, 41+ BYO providers, and local Ollama.',
      aiM1: '01 Generate', aiM2: '02 Track Changes', aiM3: '03 Multi-Doc Q&A',
      aiKDoc: 'Word', aiKXls: 'Excel', aiKPpt: 'PPT', aiKWb: 'Board',
      aiP1T: '42 Built-In AI Skills', aiP1Tags: ['Contracts', 'Business Plan', 'Earnings', 'Auto-Pick'],
      aiP2T: 'Cited Multi-Doc Answers', aiP2Tags: ['@ Multiple Files', 'Page Refs', 'Diff Compare', 'Risk Check'],
      aiP3T: '41+ Providers & Local Ollama',
      provLocal: 'Local Ollama',

      bentoKicker: 'VISUAL WORKSPACE',
      bentoTitle: 'Real <em>desktop</em> craft, built for focus.',
      bentoSub: 'Authentic app screenshots — click any frame to inspect full-resolution detail.',

      wbCardK: 'WHITEBOARD & VISIO',
      wbCardT: 'Whiteboard & Visio in one window.',
      wbCardP: '6 eye-care canvas themes · Mermaid / draw.io / Excalidraw import.',
      wbCardB1: 'Export PNG / SVG / PDF / .vsdx',
      wbCardB2: 'Insert into Word & PPT',

      imgCardK: 'IMAGE STUDIO',
      imgCardT: 'Lightweight Image Studio.',
      imgCardP: 'Offline OCR, 9 crop ratios, redaction, bleach & EXIF strip.',
      imgTag1: 'Offline OCR', imgTag2: '9 Crop Ratios', imgTag3: 'Redact & Bleach', imgTag4: 'Insert to Word / PPT / Board',

      themeCardT: 'Light & Dark Themes',
      themeCardP: 'Atomic flicker-free switch · 22 languages incl. RTL · Festival skins.',
      tLight: 'Light', tDark: 'Dark',

      pptCardT: 'PPT Template Library',
      pptCardP: 'Curated business & presentation decks ready offline.',

      voiceCardT: 'On-Device Voice Workshop',
      voiceCardP: 'Audio never leaves your machine (sherpa-onnx).',
      vTag1: 'Live Dual Capture', vTag2: 'Diarization', vTag3: '4 Meeting Notes', vTag4: 'Audiobooks', vTag5: 'Voice Clone',

      privK: 'RUST NATIVE & PRIVACY',
      privT: 'Offline first. Zero bytes uploaded.',
      privP: 'Rust native host replaces Node 24 sidecar with 10-min idle memory reclaim.',
      privB1: 'Keychain / DPAPI Vault',
      privB2: 'Ed25519 Offline License',
      privB3: 'Zero Telemetry · No Ads',

      pdfKicker: '19 OFFLINE PDF TOOLS',
      pdfTitle: '19 PDF tools. <em>Zero</em> uploads.',
      pdfSub: 'Convert, organize, OCR, and permanently redact — all locally.',
      pdfCatAll: 'All 19', pdfCatConv: 'Convert 6', pdfCatOrg: 'Organize 5', pdfCatSmart: 'Smart 3', pdfCatSec: 'Security 5',

      novelBadge: 'IN DEVELOPMENT · PREVIEW',
      novelTitle: 'Novelist Mode. <em>Modular</em> fiction studio.',
      novelSub: 'Captured from the interactive dark-mode prototype. Optional extension, zero clutter when off.',
      novelTag: 'In Dev · Prototype',
      novTab1: '5-Step AI Wizard', novTab2: '3-Tier Outline', novTab3: 'Relation Graph', novTab4: 'Focus Writer',
      novCap1: '5-Step AI Book Pipeline: Genre & Style → Synopsis → Master Outline → Chapters → Beats',
      novCap2: '3-Tier Outline Studio: Worldbuilding, Chapters & Scene Beat Word Targets',
      novCap3: 'Interactive Character Graph: Volume Timeline Slices & AI Consistency Check',
      novCap4: 'Focus Writer: Auto-Loaded Context, De-AI Polish & Continuity Audit',

      agentKicker: 'UNIVERSAL CLI & MCP',
      agentTitle: 'Connect <em>any</em> AI Agent or Harness.',
      agentLead: 'Headless zbai CLI plus stdio / HTTP MCP — works with every CLI, Skill, or MCP-compatible agent.',
      copyBtn: 'Copy',
      copiedToast: 'Copied to clipboard',
      hubCore: 'zbai Local Engine · CLI / MCP',
      hubMore: 'Plus any CLI, Skill, or MCP-compatible Agent & Harness',
      agentShotCap: 'Settings → Integration: One-Click Skill & MCP Setup',

      priceKicker: 'PRICING',
      priceTitle: 'Free local core. <em>Cloud</em> on demand.',
      pFreeN: 'Free', pFreeD: 'Local reading, 7 editors & BYO API keys', pFreePer: '/ forever', pFreeM: 'Zero barrier for everyday work',
      pFreeF1: '65 file types, 7 native editors (incl. Whiteboard) & voice', pFreeF2: 'Image Studio, PDF basics & image export', pFreeF3: 'OCR 10 pgs/day · PDF→Word 3/day', pFreeF4: '20k free AI tokens + 41+ BYO keys',
      pFreeBtn: 'Download Free', pFreeNote: 'No account needed, works offline',

      pVipN: 'Membership · Annual', pVipD: 'Generous AI quota, 19 PDF tools & templates', pVipPer: '/ yr', pVipM: '~¥8.3/mo (reg. ¥216)', pVipPop: 'Best Value',
      pVipF1: 'Everything in Free', pVipF2: '2M official AI tokens · unlimited web search', pVipF3: 'Unlimited OCR, Word/Excel convert & queues', pVipF4: '20 GB cloud storage & all PPT templates',
      pVipBtn: 'Download & Upgrade In-App', pVipNote: 'Also ¥12/mo · ¥30/qtr',

      pProN: 'zbai Pro · Lifetime', pProD: 'One-time purchase with major desktop updates', pProPer: '/ once', pProM: 'Ed25519 offline signed license',
      pProF1: 'All Membership features permanently', pProF2: '5M official AI tokens + 100 GB storage', pProF3: 'Free major desktop version upgrades', pProF4: 'Top-ups: ¥9.9 / 1M · ¥39 / 5M',
      pProBtn: 'Download & Explore Pro', pProNote: 'Verifies offline without internet',

      dlKicker: 'DOWNLOAD',
      dlTitle: 'Download zbai office',
      dlSub: 'Matched to your OS automatically. Expand anytime for all platforms.',
      dlAllOpen: 'Show all platforms (macOS / Windows / Android / HarmonyOS / iOS / Linux)',
      dlAllClose: 'Hide all platforms',
      dlViewLog: 'View Changelog',

      logKicker: 'CHANGELOG',
      logTitle: 'Steady shipping, <em>clear</em> notes.',
      l1T: 'Rust native host, idle memory reclaim & flicker-free upgrades', l1P: 'Replaced Node 24 sidecar with Rust host, Ed25519 offline license, encrypted templates & 10-min idle reclaim.',
      l2T: 'Whiteboard / Visio editor, Image Studio & WinRT / Vision OCR', l2P: 'Added .whiteboard / .vsdx / .vsdm with 6 eye-care canvases; upgraded to Electron 43.9.2 & Rust Sheets engine.',
      l3T: 'Universal zbai CLI, dual MCP, 22 languages & PPT library', l3P: 'Shipped headless CLI and HTTP MCP (:10225) live editing for any Agent or Harness.',

      footSlogan: 'Clarity in White, Precision in Black. Local-first AI office & creative suite.',
      backTopLabel: 'Back to top',
      footCol1: 'Product', footCol2: 'Get', footCol3: 'Legal & Privacy', footCol4: 'Contact Us',
      contactEmail: 'Email', contactWechat: 'WeChat', contactIssues: 'Issues',
      contactQrHint: 'Scan on WeChat',
      contactQrCap: 'zbai office WeChat Support · ID: zbaidoc_support',
      copiedWechat: 'Copied WeChat ID: zbaidoc_support',
      footLinkNovel: 'Novelist Mode (In Dev)',
      footLinkDl: 'Recommended Download', footLinkAll: 'All Platforms Matrix',
      legalPrivacy: 'Privacy Policy', legalMember: 'Membership Terms', legalThird: 'Third-Party Notices',
      footBottomR: 'ZBAI OFFICE v0.19.1 · LOCAL FIRST · ZERO TELEMETRY',

      popDesktop: 'Desktop · Available Now',
      popMobile: 'Mobile & More Platforms',
      popAll: 'All platforms & changelog',
      popCurrent: 'Your OS',
      popSoon: 'Soon',
      popPlan: 'Planned',
      popAndSoon: 'APK coming soon',
      popHarSoon: 'Native HarmonyOS soon',
      popIosSoon: 'App Store planned',
      popLinSoon: 'AppImage / .deb planned',
      osBtnMac: 'Download for macOS',
      osBtnWin: 'Download for Windows',
      osBtnAndroid: 'Android Coming Soon',
      osBtnHarmony: 'HarmonyOS Soon',
      osBtnIos: 'iOS Planned',
      osBtnLinux: 'Linux Planned',
      tilePub: 'Live', tileSoon: 'Soon', tilePlan: 'Planned',
    },
  };

  /* ---------- 协议与隐私站内双语弹窗（零 GitHub 外部链接） ---------- */
  function getLegalDocs(lang) {
    if (lang === 'en') {
      return {
        privacy: {
          title: 'Privacy Policy',
          html: `
            <p><b>Summary:</b> zbai office processes documents, whiteboards, images, OCR, and speech <b>locally on your device</b>. No telemetry, no analytics SDK, no ads, and no crash reporting.</p>
            <h4>1. Data that never leaves your device</h4>
            <ul>
              <li>PDF, Word, Excel, PPT, Whiteboard (.whiteboard / .vsdx), Markdown, HTML, SQL, and code files.</li>
              <li>Reading progress, groups, recent list, and app preferences.</li>
              <li>Image Studio crops, redactions, EXIF cleanup, and on-device OCR results.</li>
              <li>Voice synthesis cache, live transcription audio (memory only), audiobooks, cloned voice profiles, and custom lexicon.</li>
            </ul>
            <h4>2. Explicit network requests only</h4>
            <ul>
              <li><b>AI Chat & Writing</b>: sends only your prompt and explicitly attached plain text to the endpoint you configure (or local Ollama). Original binary files are never uploaded.</li>
              <li><b>Account & Quota</b>: sends credentials, a random app-generated ID, platform tag, and token usage counters when signed in. Refresh tokens are stored via macOS Keychain / Windows DPAPI.</li>
              <li><b>Online Document Preview</b>: connects directly to the URL you enter inside an isolated partition; cookies can be cleared in one click.</li>
              <li><b>Home Weather Card</b>: requests city-level weather via our proxy cached for 30 minutes, with zero document or account data attached.</li>
            </ul>
            <h4>3. Data deletion</h4>
            <p>Clear local caches in Settings, or delete <code>~/Library/Application Support/知白/</code> (macOS) or <code>%APPDATA%\\知白\\</code> (Windows).</p>
          `,
        },
        membership: {
          title: 'Membership & Software License Terms',
          html: `
            <p>Applies to zbai office desktop installers, Membership plans (¥12/mo, ¥30/qtr, ¥99/yr), Pro Lifetime (¥299), and AI add-on packs (¥9.9 / ¥39).</p>
            <h4>1. Software License (EULA)</h4>
            <ul>
              <li>Install and use on any number of devices you own or control for personal or commercial work.</li>
              <li>You retain <b>100% ownership</b> of all documents, whiteboards, transcripts, and audio generated with zbai office.</li>
              <li>Modifying, reverse engineering, or reselling the software as a paid online service is not permitted.</li>
            </ul>
            <h4>2. Free Local Core vs Membership</h4>
            <ul>
              <li>Local reading of 65 file types, 7 native editors (basic), Image Studio, BYO API keys, and offline voice work permanently without a subscription.</li>
              <li>Membership unlocks official cloud AI quota, unlimited OCR/PDF conversions & batch queues, full Chinese PPT template library, and cloud storage.</li>
            </ul>
            <h4>3. Quota & Offline Verification</h4>
            <ul>
              <li>Failed AI calls are never charged. Add-on AI packs never expire.</li>
              <li>Licenses use Ed25519 offline cryptographic signatures and stay valid without internet access.</li>
            </ul>
            <p>The software is provided "as is" under the laws of the People's Republic of China.</p>
          `,
        },
        thirdparty: {
          title: 'Third-Party Open-Source Notices',
          html: `
            <p>zbai office incorporates open-source software components and native libraries. Full license texts are bundled directly inside your installed application directory (<code>THIRD-PARTY-NOTICES.md</code>).</p>
            <table class="doc-table">
              <thead><tr><th>Layer</th><th>Key Components</th><th>License</th></tr></thead>
              <tbody>
                <tr><td>Office Core (7 Editors)</td><td>Docs, Sheets, Slides, PDF, HTML, Markdown, Whiteboard / Visio & 24 core packages (modified under license)</td><td>Apache-2.0</td></tr>
                <tr><td>Desktop & UI</td><td>Electron 43, React, CodeMirror 6, TipTap, Univer, Konva, KaTeX, Mermaid, Fluent UI Icons</td><td>MIT / Apache-2.0</td></tr>
                <tr><td>PDF & Docs</td><td>PDF.js, @embedpdf/pdfium, pdf-lib, docx, jszip, fast-xml-parser</td><td>Apache-2.0 / MIT</td></tr>
                <tr><td>Rust Native Engine</td><td>xlsx-sidecar & native host (111 crates incl. calamine, ironcalc, quick-xml, serde)</td><td>Per-crate</td></tr>
                <tr><td>Agent & Protocol</td><td>@modelcontextprotocol/sdk, zod, undici</td><td>MIT</td></tr>
                <tr><td>Offline Voice & Audio</td><td>sherpa-onnx-node; MP3 encoder (<code>lamejs</code>) shipped separately</td><td>Apache-2.0 / LGPL-3.0</td></tr>
              </tbody>
            </table>
            <p style="margin-top:12px"><b>LGPL-3.0 Note:</b> <code>@breezystack/lamejs</code> is shipped as an independent replaceable module under <code>node_modules/@breezystack/lamejs</code>. Choosing WAV output avoids MP3 encoding entirely.</p>
          `,
        },
      };
    }

    return {
      privacy: {
        title: '知白办公 · 隐私政策',
        html: `
          <p><b>核心承诺：</b>知白办公默认在<b>你的本机</b>完成文档解析、7 大编辑器编辑、画板绘制、图片轻处理、19 项 PDF 工具、OCR 与语音推理。我们不收集使用统计，不接入广告或行为分析 SDK，没有崩溃上报。</p>
          <h4>一、完全不离开设备的数据</h4>
          <ul>
            <li>PDF / Word / Excel / PPT / 画板（.whiteboard / .vsdx）/ Markdown / HTML / SQL 等文档内容与修改历史。</li>
            <li>阅读进度、分组、书架列表与个人设置。</li>
            <li>图片轻处理工作台的裁剪、打码、漂白、水印、EXIF 清理与双端离线 OCR 结果。</li>
            <li>语音合成缓存、实时转写音频（仅内存处理不落盘）、有声书产物、声音克隆参考样本与发音词典。</li>
          </ul>
          <h4>二、仅在主动操作时联网的 4 种场景</h4>
          <ul>
            <li><b>AI 对话与写作</b>：仅在你发送消息时，将提问与主动引用的纯文本发往你配置的模型地址（可指向本地 Ollama），文档二进制原件永不上传。</li>
            <li><b>账户与云端额度</b>：登录同步会员权益或使用官方 AI 额度时发送账号凭据、随机应用 ID、平台标识与 token 用量计数；刷新令牌经 macOS Keychain / Windows DPAPI 加密保存。</li>
            <li><b>打开在线文档</b>：由你的设备直连目标链接，站点 Cookie 保存在独立隔离分区，支持在设置中一键清除。</li>
            <li><b>首页今日天气卡片</b>：按城市粗定位每 30 分钟缓存一次天气预报，绝不附带任何文档、用户信息或账号凭据。</li>
          </ul>
          <h4>三、随时清除本地数据</h4>
          <p>可在应用「设置 → 数据」中清理，或直接删除 <code>~/Library/Application Support/知白/</code>（macOS）/ <code>%APPDATA%\\知白\\</code>（Windows）。</p>
        `,
      },
      membership: {
        title: '知白办公 · 会员服务与软件许可条款',
        html: `
          <p>本条款适用于知白办公桌面端软件、会员订阅（月卡 ¥12 / 季卡 ¥30 / 年卡 ¥99）、知白 Pro 永久版（¥299）及 AI 加油包（¥9.9 / ¥39）。</p>
          <h4>一、软件使用许可（EULA）</h4>
          <ul>
            <li>你可以在你拥有或控制的设备上安装并运行本软件，设备数量不限，可用于个人或商业用途。</li>
            <li>你使用知白办公生成的文档、画板、转写文本与有声书等<b>产出物完全归你所有</b>，可自由用于商业场景。</li>
            <li>禁止反编译、逆向工程、二次打包分发修改版或作为付费在线服务转售本软件本身。</li>
          </ul>
          <h4>二、本地免费与付费权益边界</h4>
          <ul>
            <li>65 种格式本地阅读、7 大编辑器基础能力、图片轻处理、自填 41+ 模型 API Key 与离线语音不依赖会员，断网可用。</li>
            <li>会员包含云端官方 AI 额度、全部 19 项 PDF 工具不限次使用、批量队列、中文 PPT 模板库与云存储空间。</li>
          </ul>
          <h4>三、额度规则与离线验签</h4>
          <ul>
            <li>每次 AI 调用失败不扣费；订阅额度按周期发放，加油包额度永久有效不过期。</li>
            <li>会员与永久版均采用 Ed25519 离线密码学签名许可，断网环境仍可完整验证本地专业权益。</li>
          </ul>
          <p>本软件按「现状」提供，适用中华人民共和国法律。</p>
        `,
      },
      thirdparty: {
        title: '知白办公 · 第三方开源组件声明',
        html: `
          <p>知白办公集成了以下开源组件与原生库。完整版本清单与许可证全文均随安装包本地分发（位于应用目录 <code>THIRD-PARTY-NOTICES.md</code>），无需访问任何外部代码仓库即可查阅。</p>
          <table class="doc-table">
            <thead><tr><th>模块层级</th><th>主要组件</th><th>许可协议</th></tr></thead>
            <tbody>
              <tr><td>办公内核（7 套编辑器）</td><td>Docs / Sheets / Slides / PDF / HTML / Markdown / Whiteboard &amp; Visio 及 24 个核心包（已做品牌与本地适配修改）</td><td>Apache-2.0</td></tr>
              <tr><td>桌面与界面层（112 项）</td><td>Electron 43.9.2、React、CodeMirror 6、TipTap、Univer、Konva、KaTeX、Mermaid、Fluent UI Icons</td><td>MIT / Apache-2.0</td></tr>
              <tr><td>文档与 PDF 引擎</td><td>PDF.js、@embedpdf/pdfium、pdf-lib、docx、jszip、fast-xml-parser</td><td>Apache-2.0 / MIT</td></tr>
              <tr><td>Rust 原生引擎（111 crate）</td><td>xlsx-sidecar 公式引擎与 Rust 原生宿主（calamine、ironcalc、quick-xml、serde 等）</td><td>见各自 crate 声明</td></tr>
              <tr><td>Agent 与 MCP 协议</td><td>@modelcontextprotocol/sdk、zod、undici</td><td>MIT</td></tr>
              <tr><td>端侧语音与编码</td><td>sherpa-onnx-node；MP3 编码组件 <code>lamejs</code> 独立分发</td><td>Apache-2.0 / LGPL-3.0</td></tr>
            </tbody>
          </table>
          <p style="margin-top:12px"><b>LGPL-3.0 说明：</b><code>@breezystack/lamejs</code> 以独立文件形式随包提供，可在不修改主程序的前提下替换；选择 WAV 输出格式即可完全避免使用 LGPL 编码组件。</p>
        `,
      },
    };
  }

  /* ---------- 语言状态 ---------- */
  function detectInitialLang() {
    const p = new URLSearchParams(window.location.search).get('lang');
    if (p === 'en' || p === 'zh') return p;
    try {
      const saved = localStorage.getItem('zbai.site.lang');
      if (saved === 'en' || saved === 'zh') return saved;
    } catch { /* ignore */ }
    return 'zh';
  }
  let curLang = detectInitialLang();

  /* ---------- 系统与芯片架构检测（含 macOS Intel / Apple Silicon 自动识别） ---------- */
  function detectMacArchSync() {
    try {
      const c = document.createElement('canvas');
      const gl = c.getContext('webgl') || c.getContext('experimental-webgl');
      if (gl) {
        const dbg = gl.getExtension('WEBGL_debug_renderer_info');
        const renderer = String(
          (dbg && gl.getParameter(dbg.UNMASKED_RENDERER_WEBGL)) ||
          gl.getParameter(gl.RENDERER) ||
          ''
        );
        gl.getExtension('WEBGL_lose_context')?.loseContext();
        if (/Apple\s*(M\d|GPU)/i.test(renderer)) return 'arm64';
        if (/Intel|AMD|Radeon|NVIDIA|GeForce/i.test(renderer)) return 'x64';
      }
    } catch { /* ignore */ }
    return 'arm64';
  }

  function detectOS() {
    const params = new URLSearchParams(window.location.search);
    const override = (params.get('os') || '').toLowerCase();
    const archParam = (params.get('arch') || '').toLowerCase();

    if (['mac-intel', 'mac-x64', 'macos-intel', 'macos-x64', 'darwin-x64'].includes(override)) {
      return { os: 'mac', arch: 'x64', manualArch: true };
    }
    if (['mac-arm64', 'mac-silicon', 'macos-arm64', 'darwin-arm64'].includes(override)) {
      return { os: 'mac', arch: 'arm64', manualArch: true };
    }
    if (['mac', 'macos', 'darwin'].includes(override)) {
      if (['x64', 'x86', 'x86_64', 'intel'].includes(archParam)) return { os: 'mac', arch: 'x64', manualArch: true };
      if (['arm', 'arm64', 'silicon'].includes(archParam)) return { os: 'mac', arch: 'arm64', manualArch: true };
      const uaNow = navigator.userAgent || '';
      const platNow = (navigator.userAgentData?.platform || navigator.platform || '').toLowerCase();
      const onMacNow = /Macintosh|Mac OS X/i.test(uaNow) || platNow.includes('mac');
      return { os: 'mac', arch: onMacNow ? detectMacArchSync() : 'arm64', manualArch: false };
    }
    if (['win', 'windows'].includes(override)) return { os: 'win', arch: 'x64', manualArch: true };
    if (override === 'android') return { os: 'android', arch: 'arm64', manualArch: true };
    if (['harmony', 'harmonyos'].includes(override)) return { os: 'harmony', arch: 'arm64', manualArch: true };
    if (['ios', 'ipad', 'iphone'].includes(override)) return { os: 'ios', arch: 'arm64', manualArch: true };
    if (override === 'linux') return { os: 'linux', arch: 'x64', manualArch: true };

    const ua = navigator.userAgent || '';
    const plat = (navigator.userAgentData?.platform || navigator.platform || '').toLowerCase();
    if (/HarmonyOS|OpenHarmony/i.test(ua)) return { os: 'harmony', arch: 'arm64', manualArch: false };
    if (/Android/i.test(ua)) return { os: 'android', arch: 'arm64', manualArch: false };
    if (/iPhone|iPad|iPod/i.test(ua)) return { os: 'ios', arch: 'arm64', manualArch: false };
    if (/Windows/i.test(ua) || plat.includes('win')) return { os: 'win', arch: 'x64', manualArch: false };
    if (/Macintosh|Mac OS X/i.test(ua) || plat.includes('mac')) {
      const arch = ['x64', 'x86', 'x86_64', 'intel'].includes(archParam)
        ? 'x64'
        : ['arm', 'arm64', 'silicon'].includes(archParam)
          ? 'arm64'
          : detectMacArchSync();
      return { os: 'mac', arch, manualArch: Boolean(archParam) };
    }
    if (/Linux/i.test(ua) || plat.includes('linux')) return { os: 'linux', arch: 'x64', manualArch: false };
    return { os: 'mac', arch: 'arm64', manualArch: false };
  }
  const detected = detectOS();

  async function refineMacArchAsync() {
    if (detected.os !== 'mac' || detected.manualArch) return;
    if (!navigator.userAgentData?.getHighEntropyValues) return;
    try {
      const info = await navigator.userAgentData.getHighEntropyValues(['architecture']);
      const a = String(info?.architecture || '').toLowerCase();
      let next = '';
      if (/x86|amd64|intel/.test(a)) next = 'x64';
      else if (/arm/.test(a)) next = 'arm64';
      if (next && next !== detected.arch) {
        detected.arch = next;
        renderDownloadUI();
      }
    } catch { /* ignore */ }
  }

  const OS_ICONS = {
    mac: '<svg width="21" height="21" viewBox="0 0 24 24" fill="currentColor"><path d="M16.365 1.43c0 1.14-.493 2.27-1.177 3.08-.744.9-1.99 1.57-2.987 1.57-.12 0-.23-.02-.3-.03-.01-.06-.04-.22-.04-.39 0-1.15.572-2.27 1.206-2.98.804-.94 2.142-1.64 3.248-1.68.03.13.05.28.05.43zm4.565 15.71c-.03.07-.463 1.58-1.518 3.12-.945 1.34-1.94 2.71-3.43 2.71-1.517 0-1.9-.88-3.63-.88-1.698 0-2.302.91-3.67.91-1.377 0-2.332-1.26-3.428-2.8-1.287-1.82-2.323-4.63-2.323-7.28 0-4.28 2.797-6.55 5.552-6.55 1.448 0 2.675.95 3.6.95.865 0 2.222-1.01 3.902-1.01.613 0 2.886.06 4.374 2.19-.13.09-2.383 1.37-2.383 4.19 0 3.26 2.854 4.42 2.955 4.45z"/></svg>',
    win: '<svg width="19" height="19" viewBox="0 0 24 24" fill="currentColor"><path d="M2 3.5 10.5 2.3v8.9H2V3.5zm9.6-1.4L22 .6v10.6H11.6V2.1zM2 12.6h8.5v9L2 20.4v-7.8zm9.6 0H22v10.8l-10.4-1.5v-9.3z"/></svg>',
    android: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="6" y="8" width="12" height="10" rx="2"/><path d="M8 8a4 4 0 0 1 8 0M9 4l1.2 1.8M15 4l-1.2 1.8M9 18v2M15 18v2"/></svg>',
    harmony: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="2.8"/></svg>',
    ios: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="6" y="2.5" width="12" height="19" rx="3"/><path d="M10.5 18h3"/></svg>',
    linux: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="4" width="18" height="13" rx="2"/><path d="M8 21h8M12 17v4"/></svg>',
  };

  /* ---------- Toast & 下载 ---------- */
  let toastTimer = null;
  function showToast(msg) {
    const el = document.getElementById('toast');
    if (!el) return;
    el.textContent = msg;
    el.classList.add('is-show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove('is-show'), 2600);
  }

  function reportDownload(platform) {
    try {
      fetch('/api/v1/stats/downloads', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ platform }),
        keepalive: true,
      }).catch(() => {});
    } catch { /* ignore */ }
  }

  function triggerDownload(key) {
    const url = DOWNLOAD_URLS[key];
    if (!url) {
      showToast(curLang === 'zh'
        ? '该平台安装包正在筹备中，可先下载 macOS / Windows 桌面端'
        : 'Coming soon — desktop installers for macOS & Windows are ready now.');
      return false;
    }
    if (location.protocol === 'https:' && /^http:\/\//i.test(url)) {
      const osMap = { 'mac-arm64': 'mac-arm64', 'mac-x64': 'mac-intel', 'win-x64': 'win' };
      const osParam = osMap[key];
      window.location.href = osParam
        ? `http://www.zbaidoc.com/?os=${osParam}#download`
        : 'http://www.zbaidoc.com/#download';
      return true;
    }
    reportDownload(key);
    const a = document.createElement('a');
    a.href = url;
    a.setAttribute('download', '');
    document.body.appendChild(a);
    a.click();
    a.remove();
    return true;
  }

  /* ---------- 渲染语言 ---------- */
  function applyLang(lang) {
    curLang = lang === 'en' ? 'en' : 'zh';
    try { localStorage.setItem('zbai.site.lang', curLang); } catch { /* ignore */ }
    const d = I18N[curLang];
    document.documentElement.lang = curLang === 'en' ? 'en' : 'zh-CN';
    document.title = d.pageTitle;

    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const k = el.getAttribute('data-i18n');
      if (d[k] !== undefined) el.textContent = d[k];
    });
    document.querySelectorAll('[data-i18n-html]').forEach((el) => {
      const k = el.getAttribute('data-i18n-html');
      if (d[k] !== undefined) el.innerHTML = d[k];
    });
    document.querySelectorAll('[data-set-lang]').forEach((btn) => {
      btn.classList.toggle('is-on', btn.getAttribute('data-set-lang') === curLang);
    });

    const p1 = document.getElementById('ai-p1-tags');
    const p2 = document.getElementById('ai-p2-tags');
    if (p1) p1.innerHTML = d.aiP1Tags.map((t) => `<span>${t}</span>`).join('');
    if (p2) p2.innerHTML = d.aiP2Tags.map((t) => `<span>${t}</span>`).join('');

    document.querySelectorAll('.dl-split-toggle').forEach((btn) => {
      btn.setAttribute('aria-label', curLang === 'en' ? 'Choose platform' : '展开全平台选项');
    });
    const backTopEl = document.getElementById('back-to-top');
    if (backTopEl) {
      backTopEl.setAttribute('aria-label', d.backTopLabel);
      backTopEl.setAttribute('title', d.backTopLabel);
    }

    renderDownloadUI();
    renderPdfItems();
    renderAiScenario();
    renderCodeSnippet();
    if (typeof allPanel !== 'undefined' && allPanel) {
      setAllOpen(allPanel.classList.contains('is-open'));
    }
  }

  /* ---------- 系统专属下载 UI ---------- */
  const dlSvg = '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M12 3v12m0 0 4.5-4.5M12 15l-4.5-4.5M5 20h14"/></svg>';

  function renderDownloadUI() {
    const d = I18N[curLang];
    const zh = curLang === 'zh';
    const sz = (k) => (RELEASE_SIZES[k] ? ` · ${RELEASE_SIZES[k]}` : '');

    const isMacX64 = detected.arch === 'x64';
    const metaMap = {
      mac: {
        heroLabel: isMacX64
          ? (zh ? '下载 macOS (Intel) 版' : 'Download for macOS (Intel)')
          : (zh ? '下载 macOS (Apple 芯片) 版' : 'Download for macOS (Apple Silicon)'),
        primaryKey: isMacX64 ? 'mac-x64' : 'mac-arm64',
        title: zh ? 'macOS 桌面端' : 'macOS Desktop',
        sub: `v${currentVersion} · Apple Silicon / Intel`,
        badge: isMacX64
          ? (zh ? '已匹配 macOS · Intel' : 'Matched · macOS Intel')
          : (zh ? '已匹配 macOS · Apple 芯片' : 'Matched · Apple Silicon'),
        live: true,
        specs: zh ? 'macOS 13+ · Rust 原生宿主 · Vision 离线 OCR · Keychain 加密' : 'macOS 13+ · Rust host · Vision offline OCR · Keychain encryption',
        buttons: isMacX64
          ? [
              { key: 'mac-x64', label: zh ? `下载 Intel 芯片 (.dmg${sz('mac-x64')})` : `Intel (.dmg${sz('mac-x64')})`, p: true },
              { key: 'mac-arm64', label: zh ? `Apple 芯片 (.dmg${sz('mac-arm64')})` : `Apple Silicon (.dmg${sz('mac-arm64')})`, p: false },
            ]
          : [
              { key: 'mac-arm64', label: zh ? `下载 Apple 芯片 (.dmg${sz('mac-arm64')})` : `Apple Silicon (.dmg${sz('mac-arm64')})`, p: true },
              { key: 'mac-x64', label: zh ? `Intel (.dmg${sz('mac-x64')})` : `Intel (.dmg${sz('mac-x64')})`, p: false },
            ],
      },
      win: {
        heroLabel: d.osBtnWin,
        primaryKey: 'win-x64',
        title: zh ? 'Windows 桌面端' : 'Windows Desktop',
        sub: `v${currentVersion} · Windows 10 / 11 (64-bit)`,
        badge: zh ? '已匹配 Windows' : 'Matched · Windows',
        live: true,
        specs: zh ? 'Win 10 22H2 / Win 11 · Acrylic 材质 · WinRT 离线 OCR · DPAPI 加密' : 'Win 10 22H2 / Win 11 · Acrylic UI · WinRT offline OCR · DPAPI',
        buttons: [
          { key: 'win-x64', label: zh ? `下载 Windows 安装包 (.exe${sz('win-x64')})` : `Download Installer (.exe${sz('win-x64')})`, p: true },
          { href: '#changelog', label: d.dlViewLog, p: false },
        ],
      },
      android: {
        heroLabel: d.osBtnAndroid,
        primaryKey: 'android-apk',
        title: zh ? 'Android 安卓端' : 'Android App',
        sub: zh ? 'APK 正式包筹备中' : 'APK release coming soon',
        badge: d.tileSoon,
        live: Boolean(DOWNLOAD_URLS['android-apk']),
        specs: zh ? '同源渲染引擎 · 离线 PDF 脱敏 / ML Kit OCR' : 'Shared engine · Offline PDF redaction & ML Kit OCR',
        buttons: [
          { key: 'android-apk', label: zh ? 'Android APK 筹备中' : 'Android APK Soon', p: true },
          { action: 'expand', label: zh ? '查看 macOS / Windows 版' : 'See Desktop Builds', p: false },
        ],
      },
      harmony: {
        heroLabel: d.osBtnHarmony,
        primaryKey: 'harmony-hap',
        title: 'HarmonyOS NEXT',
        sub: zh ? '鸿蒙原生客户端 · 筹备中' : 'Native HarmonyOS · Coming soon',
        badge: d.tileSoon,
        live: false,
        specs: zh ? '原生 ArkTS 开发 · 当前可先下载桌面端体验全部 7 大编辑器' : 'Native ArkTS build · Desktop builds are live now',
        buttons: [
          { key: 'harmony-hap', label: zh ? '敬请期待' : 'Coming Soon', p: true },
          { action: 'expand', label: zh ? '查看桌面端' : 'See Desktop Builds', p: false },
        ],
      },
      ios: {
        heroLabel: d.osBtnIos,
        primaryKey: 'ios-store',
        title: 'iOS / iPadOS',
        sub: d.popIosSoon,
        badge: d.tilePlan,
        live: false,
        specs: zh ? '移动端离线阅读与批注规划中' : 'Mobile reading & annotation planned',
        buttons: [
          { key: 'ios-store', label: zh ? '敬请期待' : 'Planned', p: true },
          { action: 'expand', label: zh ? '查看桌面端' : 'See Desktop Builds', p: false },
        ],
      },
      linux: {
        heroLabel: d.osBtnLinux,
        primaryKey: 'linux-appimage',
        title: zh ? 'Linux 桌面端' : 'Linux Desktop',
        sub: d.popLinSoon,
        badge: d.tilePlan,
        live: false,
        specs: zh ? 'AppImage / .deb 与 zbai CLI 即将开放' : 'AppImage / .deb with zbai CLI planned',
        buttons: [
          { key: 'linux-appimage', label: zh ? '敬请期待' : 'Planned', p: true },
          { action: 'expand', label: zh ? '查看桌面端' : 'See Desktop Builds', p: false },
        ],
      },
    };
    const m = metaMap[detected.os] || metaMap.mac;

    document.querySelectorAll('[data-hero-dl-label]').forEach((el) => (el.textContent = m.heroLabel));
    document.querySelectorAll('[data-primary-dl-trigger]').forEach((btn) => btn.setAttribute('data-target-key', m.primaryKey));

    document.querySelectorAll('[data-pop-sub="mac-arm64"]').forEach((el) => (el.textContent = `macOS 13+${sz('mac-arm64') || ' · .dmg'}`));
    document.querySelectorAll('[data-pop-sub="mac-x64"]').forEach((el) => (el.textContent = `macOS 13+${sz('mac-x64') || ' · .dmg'}`));
    document.querySelectorAll('[data-pop-sub="win-x64"]').forEach((el) => (el.textContent = `Windows 10 / 11${sz('win-x64') || ' · .exe'}`));
    document.querySelectorAll('[data-pop-match]').forEach((el) => {
      const k = el.getAttribute('data-pop-match');
      const match = k === m.primaryKey;
      el.classList.toggle('is-match', match);
      el.textContent = match ? d.popCurrent : k === 'win-x64' ? '.exe' : k.startsWith('mac') ? '.dmg' : d.popSoon;
    });

    const card = document.getElementById('dl-focused-card');
    if (card) {
      card.innerHTML = `
        <div class="dl-focused-top">
          <div class="dl-plat-id">
            <div class="dl-plat-ico">${OS_ICONS[detected.os] || OS_ICONS.mac}</div>
            <div><h3>${m.title}</h3><small>${m.sub}</small></div>
          </div>
          <span class="dl-badge ${m.live ? 'is-live' : 'is-soon'}">${m.badge}</span>
        </div>
        <p class="dl-focused-specs">${m.specs}</p>
        <div class="dl-focused-btns">
          ${m.buttons.map((b) => {
            const cls = b.p ? 'btn btn-primary' : 'btn btn-outline';
            if (b.href) return `<a class="${cls}" href="${b.href}">${b.label}</a>`;
            if (b.action === 'expand') return `<button type="button" class="${cls}" data-open-all>${b.label}</button>`;
            return `<button type="button" class="${cls}" data-trigger-dl="${b.key}">${b.p ? dlSvg : ''}${b.label}</button>`;
          }).join('')}
        </div>
      `;
      card.querySelectorAll('[data-trigger-dl]').forEach((el) => el.addEventListener('click', () => triggerDownload(el.getAttribute('data-trigger-dl'))));
      card.querySelectorAll('[data-open-all]').forEach((el) => el.addEventListener('click', () => setAllOpen(true)));
    }

    document.querySelectorAll('.dl-tile[data-tile-os]').forEach((t) => t.classList.toggle('is-current', t.getAttribute('data-tile-os') === detected.os));
    document.querySelectorAll('[data-tile-size]').forEach((el) => (el.textContent = sz(el.getAttribute('data-tile-size'))));
  }

  /* ---------- 分体下拉与全平台矩阵 ---------- */
  const splits = Array.from(document.querySelectorAll('.dl-split'));
  const navSplit = document.getElementById('nav-dl-split');
  const navPop = document.getElementById('nav-dl-popover');

  function positionNavPop() {
    if (!navPop || !navSplit) return;
    const r = navSplit.getBoundingClientRect();
    navPop.style.top = `${Math.round(r.bottom + 12)}px`;
    navPop.style.right = `${Math.max(12, Math.round(document.documentElement.clientWidth - r.right))}px`;
  }

  function closePops(except) {
    splits.forEach((g) => {
      if (g !== except) {
        g.classList.remove('is-open');
        g.querySelector('.dl-split-toggle')?.setAttribute('aria-expanded', 'false');
      }
    });
    if (except !== navSplit) navPop?.classList.remove('is-open');
  }

  splits.forEach((g) => {
    const main = g.querySelector('.dl-split-main');
    const tog = g.querySelector('.dl-split-toggle');
    main?.addEventListener('click', () => {
      const ok = triggerDownload(main.getAttribute('data-target-key') || 'mac-arm64');
      if (!ok) {
        closePops(g);
        g.classList.add('is-open');
        if (g === navSplit) { positionNavPop(); navPop?.classList.add('is-open'); }
        tog?.setAttribute('aria-expanded', 'true');
      }
    });
    tog?.addEventListener('click', (e) => {
      e.stopPropagation();
      const will = !g.classList.contains('is-open');
      closePops(will ? g : null);
      g.classList.toggle('is-open', will);
      if (g === navSplit) {
        if (will) positionNavPop();
        navPop?.classList.toggle('is-open', will);
      }
      tog.setAttribute('aria-expanded', String(will));
    });
  });

  window.addEventListener('resize', () => {
    if (navPop?.classList.contains('is-open')) positionNavPop();
  }, { passive: true });
  window.addEventListener('scroll', () => {
    if (navPop?.classList.contains('is-open')) positionNavPop();
  }, { passive: true });

  const heroDlBtn = document.getElementById('hero-dl-btn');
  heroDlBtn?.addEventListener('click', () => {
    const ok = triggerDownload(heroDlBtn.getAttribute('data-target-key') || 'mac-arm64');
    if (!ok) {
      setAllOpen(true);
      document.getElementById('download')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
  document.querySelectorAll('[data-pop-dl]').forEach((b) => b.addEventListener('click', () => { closePops(); triggerDownload(b.getAttribute('data-pop-dl')); }));
  document.querySelectorAll('[data-dl-soon]').forEach((b) => b.addEventListener('click', () => triggerDownload(b.getAttribute('data-dl-soon'))));
  document.querySelectorAll('[data-jump-all-dl]').forEach((l) => l.addEventListener('click', (e) => {
    e.preventDefault(); closePops(); setAllOpen(true);
    document.getElementById('download')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }));
  document.addEventListener('click', (e) => { if (!e.target.closest('.dl-split') && !e.target.closest('.dl-popover')) closePops(); });

  const allToggle = document.getElementById('dl-all-toggle');
  const allPanel = document.getElementById('dl-all-panel');
  function setAllOpen(open) {
    allPanel?.classList.toggle('is-open', open);
    allToggle?.setAttribute('aria-expanded', String(open));
    const tx = allToggle?.querySelector('[data-toggle-text]');
    if (tx) tx.textContent = open ? I18N[curLang].dlAllClose : I18N[curLang].dlAllOpen;
  }
  allToggle?.addEventListener('click', () => setAllOpen(!allPanel?.classList.contains('is-open')));

  /* ---------- Hero 7 标签真实截图切换 ---------- */
  document.querySelectorAll('[data-stage-tab]').forEach((tab) => {
    tab.addEventListener('click', () => {
      const id = tab.getAttribute('data-stage-tab');
      document.querySelectorAll('[data-stage-tab]').forEach((t) => t.classList.toggle('is-on', t === tab));
      document.querySelectorAll('[data-stage-pane]').forEach((p) => p.classList.toggle('is-on', p.getAttribute('data-stage-pane') === id));
    });
  });

  /* ---------- 真实画板 3 套护眼主题截图切换 ---------- */
  const WB_SRCS = {
    dark: 'assets/shots/editor-whiteboard-dark.webp?v=0.19.1',
    warm: 'assets/shots/editor-whiteboard-warm.webp?v=0.19.1',
    sage: 'assets/shots/editor-whiteboard-sage.webp?v=0.19.1',
  };
  document.querySelectorAll('[data-wb-group]').forEach((grp) => {
    const isHero = grp.getAttribute('data-wb-group') === 'hero';
    const img = document.getElementById(isHero ? 'hero-wb-img' : 'bento-wb-img');
    grp.querySelectorAll('[data-wb-shot]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const k = btn.getAttribute('data-wb-shot');
        if (img && WB_SRCS[k]) img.src = WB_SRCS[k];
        grp.querySelectorAll('[data-wb-shot]').forEach((b) => b.classList.toggle('is-on', b === btn));
      });
    });
  });

  /* ---------- 桌面端双主题真实截图切换 ---------- */
  const homeThemeImg = document.getElementById('home-theme-img');
  document.querySelectorAll('[data-home-theme]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const mode = btn.getAttribute('data-home-theme');
      if (homeThemeImg) homeThemeImg.src = mode === 'light' ? 'assets/shots/home-light.webp?v=0.19.1' : 'assets/shots/home-dark.webp?v=0.19.1';
      document.querySelectorAll('[data-home-theme]').forEach((b) => b.classList.toggle('is-on', b === btn));
    });
  });

  /* ---------- AI Studio 动态演示 ---------- */
  let aiMode = 'generate', aiKind = 'docx';
  const AI_DATA = {
    zh: {
      'generate:docx': { tag: 'ZBAI AI · WORD', chip: 'DOCX', cls: 'ftype-doc', file: '产品规划.docx', p: '根据本地资料生成产品规划 Word，含核心对比表与里程碑。', s: ['读取本地书架资料', '匹配 business-plan 技能', '生成排版与表格', '保存并打开 Word'], h: '<h4>2026 产品规划方案</h4><div class="gen-grid2"><div class="gen-mini"><b>核心定位</b><span>7 大原生编辑器 · 零上传</span></div><div class="gen-mini"><b>安全底座</b><span>Rust 宿主 · Ed25519</span></div></div>' },
      'generate:xlsx': { tag: 'ZBAI AI · EXCEL', chip: 'XLSX', cls: 'ftype-xls', file: '营收明细.xlsx', p: '生成 Q1–Q4 营收汇总表，自动写入 SUM 与同比公式。', s: ['规划双工作表', '匹配 budget-planner 技能', 'Rust 公式实时重算', '输出并打开 Excel'], h: '<h4>fx =SUM(B2:E2) → 2,334.4 万</h4><div class="gen-grid2"><div class="gen-mini"><b>会员年卡</b><span>+68.4% YoY</span></div><div class="gen-mini"><b>AI 加油包</b><span>+92.1% YoY</span></div></div>' },
      'generate:pptx': { tag: 'ZBAI AI · PPT', chip: 'PPTX', cls: 'ftype-ppt', file: '发布评审.pptx', p: '提炼规划方案为 5 页 16:9 汇报 PPT 并套用商务模板。', s: ['提取章节指标', '匹配中文商务模板', '排布 16:9 版式', '导出 .pptx'], h: '<h4>已生成 5 页幻灯片</h4><div class="gen-grid2"><div class="gen-mini"><b>01 封面</b><span>知白办公 v0.19.1</span></div><div class="gen-mini"><b>02 数据</b><span>65 格式 · 19 PDF 工具</span></div></div>' },
      'generate:whiteboard': { tag: 'ZBAI AI · WHITEBOARD', chip: 'WB', cls: 'ftype-wb', file: '工作流.whiteboard', p: '在画板绘制离线文档架构图，支持护眼暖纸与 Visio 导出。', s: ['拆解节点与流向', '生成画板对象与画框', '应用护眼主题色', '可插入 Word / PPT'], h: '<h4>4 节点架构画板已就绪</h4><div class="gen-grid2"><div class="gen-mini"><b>兼容导入</b><span>Mermaid / draw.io</span></div><div class="gen-mini"><b>支持导出</b><span>PNG / SVG / .vsdx</span></div></div>' },
      write: { tag: 'ZBAI AI · TRACK CHANGES', chip: 'DOCX', cls: 'ftype-doc', file: '修订模式.docx', p: '润色选中段落，语气更凝练专业并保留红绿修订痕迹。', s: ['锁定当前选区', '凝练商务表达', '写入修订痕迹', '逐条接受或驳回'], h: '<h4>原位修订对照</h4><p style="margin:0"><span class="diff-del">很多分散的软件</span> → <span class="diff-add">7 大原生编辑器与 AI 协作收进同一窗口</span></p>' },
      understand: { tag: 'ZBAI AI · MULTI-DOC', chip: 'PDF+XLS', cls: 'ftype-pdf', file: '跨文档分析', p: '对照白皮书与预算表，提炼 3 条带页码出处的结论。', s: ['本地并行索引', '交叉核对口径', '标注页码/单元格', '可一键写入报告'], h: '<h4>3 条带出处结论</h4><div class="gen-grid2"><div class="gen-mini"><b>增长主力</b><span>年卡 +68.4% · F6</span></div><div class="gen-mini"><b>隐私壁垒</b><span>0 字节上传 · P1</span></div></div>' },
    },
    en: {
      'generate:docx': { tag: 'ZBAI AI · WORD', chip: 'DOCX', cls: 'ftype-doc', file: 'product-plan.docx', p: 'Draft a Word product plan from local notes with comparison tables.', s: ['Read local library', 'Load business-plan skill', 'Format text & tables', 'Open in Docs editor'], h: '<h4>2026 Product Roadmap</h4><div class="gen-grid2"><div class="gen-mini"><b>Positioning</b><span>7 native editors · offline</span></div><div class="gen-mini"><b>Security</b><span>Rust host · Ed25519</span></div></div>' },
      'generate:xlsx': { tag: 'ZBAI AI · EXCEL', chip: 'XLSX', cls: 'ftype-xls', file: 'revenue.xlsx', p: 'Build Q1–Q4 revenue workbook with SUM formulas and YoY growth.', s: ['Plan dual sheets', 'Load budget-planner skill', 'Recalc via Rust engine', 'Open in Sheets'], h: '<h4>fx =SUM(B2:E2) → ¥23.34M</h4><div class="gen-grid2"><div class="gen-mini"><b>Annual Plan</b><span>+68.4% YoY</span></div><div class="gen-mini"><b>AI Pack</b><span>+92.1% YoY</span></div></div>' },
      'generate:pptx': { tag: 'ZBAI AI · PPT', chip: 'PPTX', cls: 'ftype-ppt', file: 'launch-deck.pptx', p: 'Turn the plan into a 5-slide 16:9 deck using a clean template.', s: ['Extract metrics', 'Apply slide template', 'Compose 16:9 layouts', 'Export .pptx'], h: '<h4>5 Slides Generated</h4><div class="gen-grid2"><div class="gen-mini"><b>01 Cover</b><span>zbai office v0.19.1</span></div><div class="gen-mini"><b>02 Stats</b><span>65 Formats · 19 PDF Tools</span></div></div>' },
      'generate:whiteboard': { tag: 'ZBAI AI · WHITEBOARD', chip: 'WB', cls: 'ftype-wb', file: 'flow.whiteboard', p: 'Draw a local-first architecture board ready for Visio export.', s: ['Map nodes & edges', 'Create frame layout', 'Apply eye-care theme', 'Insert to Word / PPT'], h: '<h4>4-Node Board Ready</h4><div class="gen-grid2"><div class="gen-mini"><b>Import</b><span>Mermaid / draw.io</span></div><div class="gen-mini"><b>Export</b><span>PNG / SVG / .vsdx</span></div></div>' },
      write: { tag: 'ZBAI AI · TRACK CHANGES', chip: 'DOCX', cls: 'ftype-doc', file: 'tracked.docx', p: 'Polish the selected paragraph concisely with tracked changes.', s: ['Lock selection', 'Refine phrasing', 'Write red/green diff', 'Accept inline'], h: '<h4>Inline Revision</h4><p style="margin:0"><span class="diff-del">scattered tools</span> → <span class="diff-add">7 native editors unified offline</span></p>' },
      understand: { tag: 'ZBAI AI · MULTI-DOC', chip: 'PDF+XLS', cls: 'ftype-pdf', file: 'synthesis', p: 'Compare whitepaper and budget sheet with cited page references.', s: ['Index locally', 'Cross-check KPIs', 'Attach page refs', 'Insert into report'], h: '<h4>3 Cited Takeaways</h4><div class="gen-grid2"><div class="gen-mini"><b>Top Growth</b><span>Annual +68.4% · F6</span></div><div class="gen-mini"><b>Privacy</b><span>0 bytes uploaded · P1</span></div></div>' },
    },
  };

  function renderAiScenario() {
    const key = aiMode === 'generate' ? `generate:${aiKind}` : aiMode;
    const sc = AI_DATA[curLang][key];
    if (!sc) return;
    document.getElementById('ai-sub-pills').style.display = aiMode === 'generate' ? 'flex' : 'none';
    document.getElementById('sim-tag').textContent = sc.tag;
    document.getElementById('sim-prompt').textContent = sc.p;
    const chip = document.getElementById('sim-chip');
    chip.textContent = sc.chip; chip.className = `ftype-chip ${sc.cls}`;
    document.getElementById('sim-file').textContent = sc.file;
    document.getElementById('sim-steps').innerHTML = sc.s.map((t, i) => `<li class="step-item"><span class="step-dot">✓</span><span>${i + 1}. ${t}</span></li>`).join('');
    document.getElementById('sim-out').innerHTML = `<div class="gen-card">${sc.h}</div>`;
  }
  document.querySelectorAll('[data-ai-mode]').forEach((b) => b.addEventListener('click', () => {
    document.querySelectorAll('[data-ai-mode]').forEach((x) => x.classList.toggle('is-on', x === b));
    aiMode = b.getAttribute('data-ai-mode'); renderAiScenario();
  }));
  document.querySelectorAll('[data-gen-kind]').forEach((b) => b.addEventListener('click', () => {
    document.querySelectorAll('[data-gen-kind]').forEach((x) => x.classList.toggle('is-on', x === b));
    aiKind = b.getAttribute('data-gen-kind'); renderAiScenario();
  }));

  /* ---------- 19 项离线 PDF 工具 ---------- */
  const PDF_ITEMS = [
    ['convert', '扫描为 PDF', 'Scan to PDF', '转换', 'Convert'],
    ['convert', 'PDF 转图片', 'PDF to Image', '转换', 'Convert'],
    ['convert', '提取内嵌图', 'Extract Images', '转换', 'Convert'],
    ['convert', 'PDF 转 Word', 'PDF to Word', '转换', 'Convert'],
    ['convert', 'PDF 转 Excel', 'PDF to Excel', '转换', 'Convert'],
    ['convert', '转 PDF/A', 'To PDF/A', '转换', 'Convert'],
    ['organize', '页面整理', 'Organize Pages', '整理', 'Organize'],
    ['organize', '压缩 PDF', 'Compress PDF', '整理', 'Organize'],
    ['organize', '合并 PDF', 'Merge PDF', '整理', 'Organize'],
    ['organize', '拆分 PDF', 'Split PDF', '整理', 'Organize'],
    ['organize', '强制 A4 打印', 'Print A4', '整理', 'Organize'],
    ['smart', '离线 OCR', 'Offline OCR', '智能', 'Smart'],
    ['smart', '查找替换', 'Find & Replace', '智能', 'Smart'],
    ['smart', '版本对比', 'Compare PDFs', '智能', 'Smart'],
    ['security', '自动涂黑脱敏', 'Auto Redact', '安全', 'Security'],
    ['security', '水印烧录', 'Watermark', '安全', 'Security'],
    ['security', '锁定展平', 'Flatten PDF', '安全', 'Security'],
    ['security', '移除限制', 'Unlock', '安全', 'Security'],
    ['security', '元数据清理', 'Metadata', '安全', 'Security'],
  ];
  let pdfCat = 'all';
  function renderPdfItems() {
    const grid = document.getElementById('pdf-grid');
    if (!grid) return;
    const zh = curLang === 'zh';
    grid.innerHTML = PDF_ITEMS
      .filter((it) => pdfCat === 'all' || it[0] === pdfCat)
      .map((it) => `<div class="pdf-item"><b>${zh ? it[1] : it[2]}</b><small>${zh ? it[3] : it[4]}</small></div>`)
      .join('');
  }
  document.querySelectorAll('[data-pdf-cat]').forEach((b) => b.addEventListener('click', () => {
    document.querySelectorAll('[data-pdf-cat]').forEach((x) => x.classList.toggle('is-on', x === b));
    pdfCat = b.getAttribute('data-pdf-cat'); renderPdfItems();
  }));

  /* ---------- 小说家模式 4 视图切换 ---------- */
  document.querySelectorAll('[data-novel-tab]').forEach((tab) => {
    tab.addEventListener('click', () => {
      const id = tab.getAttribute('data-novel-tab');
      document.querySelectorAll('[data-novel-tab]').forEach((t) => t.classList.toggle('is-on', t === tab));
      document.querySelectorAll('[data-novel-pane]').forEach((p) => p.classList.toggle('is-on', p.getAttribute('data-novel-pane') === id));
    });
  });

  /* ---------- 通用 Agent CLI & MCP 4 标签 ---------- */
  const CODE_MAP = {
    zh: {
      cli: `# 离线读取、生成与转换（兼容任意终端 Agent / Harness）
zbai read   ~/Documents/report.docx
zbai create --type docx --from notes.md --out report.docx --open
zbai convert report.docx --to md --out report.md`,
      whiteboard: `# 全新「画板」无头 CLI
zbai whiteboard create arch.whiteboard --title "架构图" --open
zbai whiteboard info   arch.whiteboard`,
      stdio: `# 任意支持 stdio MCP 的 Agent（DeepSeek Harness / Codex / Claude 等）
{
  "mcpServers": {
    "zbai": { "command": "zbai", "args": ["mcp"] }
  }
}`,
      http: `// 本地实时编辑 HTTP MCP（默认端口 10225）
// 兼容 ChatGPT / Claude / Cursor / Antigravity 及任意 MCP 客户端
{
  "mcpServers": {
    "zbai-editor": { "url": "http://127.0.0.1:10225/mcp" }
  }
}`,
    },
    en: {
      cli: `# Local read, create & convert (any CLI Agent or Harness)
zbai read   ~/Documents/report.docx
zbai create --type docx --from notes.md --out report.docx --open
zbai convert report.docx --to md --out report.md`,
      whiteboard: `# Headless Whiteboard CLI
zbai whiteboard create arch.whiteboard --title "Architecture" --open
zbai whiteboard info   arch.whiteboard`,
      stdio: `# Works with any stdio MCP Agent (DeepSeek Harness, Codex, Claude...)
{
  "mcpServers": {
    "zbai": { "command": "zbai", "args": ["mcp"] }
  }
}`,
      http: `// Live editing HTTP MCP (default port 10225)
// Compatible with ChatGPT, Claude, Cursor, Antigravity & any MCP client
{
  "mcpServers": {
    "zbai-editor": { "url": "http://127.0.0.1:10225/mcp" }
  }
}`,
    },
  };
  let curCode = 'cli';
  function renderCodeSnippet() {
    const el = document.querySelector('#code-pre code');
    if (el) el.textContent = CODE_MAP[curLang][curCode] || '';
  }
  document.querySelectorAll('[data-code-tab]').forEach((b) => b.addEventListener('click', () => {
    document.querySelectorAll('[data-code-tab]').forEach((x) => x.classList.toggle('is-on', x === b));
    curCode = b.getAttribute('data-code-tab'); renderCodeSnippet();
  }));
  document.getElementById('copy-code-btn')?.addEventListener('click', async () => {
    try { await navigator.clipboard.writeText(CODE_MAP[curLang][curCode]); showToast(I18N[curLang].copiedToast); }
    catch { showToast('Copy failed'); }
  });
  document.querySelectorAll('[data-copy-text]').forEach((el) => {
    el.addEventListener('click', async () => {
      const txt = el.getAttribute('data-copy-text') || '';
      const msgKey = el.getAttribute('data-copy-toast') || 'copiedToast';
      try {
        await navigator.clipboard.writeText(txt);
      } catch {
        const ta = document.createElement('textarea');
        ta.value = txt;
        ta.style.position = 'fixed';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.select();
        document.execCommand('copy');
        ta.remove();
      }
      showToast(I18N[curLang][msgKey] || I18N[curLang].copiedToast);
    });
  });

  /* ---------- 协议弹窗 & 高清截图放大灯箱 ---------- */
  const dmWrap = document.getElementById('doc-modal-wrap');
  const dmTitle = document.getElementById('dm-title');
  const dmBody = document.getElementById('dm-body');
  document.querySelectorAll('[data-open-doc]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const doc = getLegalDocs(curLang)[btn.getAttribute('data-open-doc')];
      if (!doc || !dmWrap) return;
      dmTitle.textContent = doc.title;
      dmBody.innerHTML = doc.html;
      dmWrap.classList.add('is-open');
    });
  });
  document.getElementById('dm-close')?.addEventListener('click', () => dmWrap?.classList.remove('is-open'));
  dmWrap?.addEventListener('click', (e) => { if (e.target === dmWrap) dmWrap.classList.remove('is-open'); });

  const lbWrap = document.getElementById('lightbox-wrap');
  const lbImg = document.getElementById('lb-img');
  const lbCap = document.getElementById('lb-cap');
  document.querySelectorAll('[data-lightbox]').forEach((img) => {
    img.addEventListener('click', () => {
      if (!lbWrap || !lbImg) return;
      lbImg.src = img.currentSrc || img.src;
      lbImg.alt = img.alt;
      const capKey = img.getAttribute('data-cap-key');
      if (lbCap) lbCap.textContent = (capKey && I18N[curLang][capKey]) || img.alt;
      lbWrap.classList.add('is-open');
    });
  });
  document.getElementById('lb-close')?.addEventListener('click', () => lbWrap?.classList.remove('is-open'));
  lbWrap?.addEventListener('click', (e) => { if (e.target === lbWrap) lbWrap.classList.remove('is-open'); });

  /* ---------- 语言切换 / 移动端抽屉 / 滚动效果 / Escape ---------- */
  document.querySelectorAll('[data-set-lang]').forEach((btn) => {
    btn.addEventListener('click', () => applyLang(btn.getAttribute('data-set-lang')));
  });

  const topbar = document.getElementById('topbar');
  const backTopBtn = document.getElementById('back-to-top');
  const syncScrollUI = () => {
    const scrolled = window.scrollY > 60;
    topbar?.classList.toggle('is-scrolled', scrolled);
    backTopBtn?.classList.toggle('is-show', scrolled);
  };
  window.addEventListener('scroll', syncScrollUI, { passive: true });
  syncScrollUI();
  backTopBtn?.addEventListener('click', () => {
    const reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' });
  });

  const menuBtn = document.getElementById('nav-menu-btn');
  const drawer = document.getElementById('mobile-drawer');
  menuBtn?.addEventListener('click', (e) => {
    e.stopPropagation();
    const open = !drawer?.classList.contains('is-open');
    drawer?.classList.toggle('is-open', open);
    menuBtn.setAttribute('aria-expanded', String(open));
  });
  drawer?.querySelectorAll('a').forEach((a) => a.addEventListener('click', () => drawer.classList.remove('is-open')));
  document.addEventListener('click', (e) => { if (drawer?.classList.contains('is-open') && !e.target.closest('.nav-shell')) drawer.classList.remove('is-open'); });
  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closePops();
      dmWrap?.classList.remove('is-open');
      lbWrap?.classList.remove('is-open');
      drawer?.classList.remove('is-open');
    }
  });

  /* ---------- 同步线上 /download/latest.json ---------- */
  (async function syncRelease() {
    try {
      const r = await fetch(`/download/latest.json?t=${Date.now()}`, { cache: 'no-store' });
      if (!r.ok) return;
      const data = await r.json();
      const ver = String(data?.version || '').replace(/^v/i, '').trim();
      if (ver) {
        currentVersion = ver;
        document.querySelectorAll('[data-ver-full]').forEach((el) => (el.textContent = `v${ver}`));
      }
      const fmt = (b) => (b > 0 ? `${Math.round(b / 1024 / 1024)} MB` : '');
      [['mac-arm64', data.platforms?.['darwin-arm64']], ['mac-x64', data.platforms?.['darwin-x64']], ['win-x64', data.platforms?.['win32-x64']], ['android-apk', data.platforms?.['android-apk']]].forEach(([k, v]) => {
        if (!v?.url) return;
        try {
          const u = new URL(v.url, location.origin);
          DOWNLOAD_URLS[k] = u.hostname === location.hostname ? u.pathname + u.search : v.url;
        } catch { DOWNLOAD_URLS[k] = v.url; }
        if (v.bytes) RELEASE_SIZES[k] = fmt(v.bytes);
      });
      renderDownloadUI();
    } catch { /* local preview fallback */ }
  })();

  /* ---------- 渐进增强滚动入场动效（确保首屏与锚点跳转绝不空白） ---------- */
  (function initReveal() {
    const els = Array.from(document.querySelectorAll('[data-anim]'));
    if (!els.length) return;
    const reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce || !('IntersectionObserver' in window)) {
      els.forEach((el) => el.classList.add('is-in'));
      return;
    }
    document.documentElement.classList.add('has-motion');
    const show = (el) => el.classList.add('is-in');

    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          show(entry.target);
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.04, rootMargin: '0px 0px -28px 0px' });

    const revealVisibleAndAbove = (targetTop) => {
      els.forEach((el) => {
        if (el.classList.contains('is-in')) return;
        const r = el.getBoundingClientRect();
        if (r.top < targetTop) {
          show(el);
          io.unobserve(el);
        }
      });
    };

    els.forEach((el) => {
      if (el.getBoundingClientRect().top < window.innerHeight * 0.96) show(el);
      else io.observe(el);
    });

    const revealHash = (hash) => {
      if (!hash || hash === '#top') return;
      const target = document.getElementById(hash.slice(1));
      if (!target) return;
      const limit = target.getBoundingClientRect().bottom + 200;
      revealVisibleAndAbove(limit);
      target.querySelectorAll('[data-anim]').forEach((el) => { show(el); io.unobserve(el); });
    };

    document.querySelectorAll('a[href^="#"]').forEach((a) => {
      a.addEventListener('click', () => revealHash(a.getAttribute('href')));
    });
    window.addEventListener('hashchange', () => revealHash(window.location.hash));
  })();

  /* ---------- Hero 离屏暂停云层动画，保障页面下半区满帧滚动 ---------- */
  (function observeHeroOffscreen() {
    const heroEl = document.querySelector('.hero');
    if (!heroEl || !('IntersectionObserver' in window)) return;
    const hio = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        heroEl.classList.toggle('is-offscreen', !entry.isIntersecting);
      });
    }, { threshold: 0 });
    hio.observe(heroEl);
  })();

  /* ---------- 沉浸光感 Dock 与下拉面板点光源跟随（仅精细指针桌面端，rAF 节流） ---------- */
  (function initDockOptics() {
    const reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const fine = window.matchMedia && window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    if (reduce || !fine) return;

    function bindOpticalGlow(el, varX, varY, varGlow) {
      if (!el) return;
      let rafId = 0;
      let nextX = 0;
      let nextY = 0;
      const commit = () => {
        rafId = 0;
        const r = el.getBoundingClientRect();
        el.style.setProperty(varX, `${(nextX - r.left).toFixed(1)}px`);
        el.style.setProperty(varY, `${(nextY - r.top).toFixed(1)}px`);
        el.style.setProperty(varGlow, '1');
      };
      const onMove = (e) => {
        nextX = e.clientX;
        nextY = e.clientY;
        if (!rafId) rafId = requestAnimationFrame(commit);
      };
      el.addEventListener('pointerenter', onMove, { passive: true });
      el.addEventListener('pointermove', onMove, { passive: true });
      el.addEventListener('pointerleave', () => {
        if (rafId) {
          cancelAnimationFrame(rafId);
          rafId = 0;
        }
        el.style.setProperty(varGlow, '0');
      }, { passive: true });
    }

    bindOpticalGlow(document.getElementById('topbar'), '--dock-x', '--dock-y', '--dock-glow');
    document.querySelectorAll('.dl-popover').forEach((pop) => {
      bindOpticalGlow(pop, '--pop-x', '--pop-y', '--pop-glow');
    });
  })();

  /* 初始化 */
  applyLang(curLang);
  refineMacArchAsync();
})();
