# Agent / CLI / MCP 集成手册

知白办公内置无头命令行 **`zbai`** 与双协议 **MCP（stdio + HTTP `:10225`）**，可以无缝接入 DeepSeek Harness、ChatGPT、Claude Code / Desktop、Cursor、OpenAI Codex、Gemini CLI、GitHub Copilot、OpenCode、Antigravity 以及任意支持 CLI、Skill 或 MCP 的智能体与工作流。

![设置 → 集成面板](../website/assets/shots/settings-integration.webp)

## 1. 一键安装 Skill 与 MCP（推荐）

打开知白桌面端，进入 **设置 → 集成**，即可查看本机 `zbai` CLI 状态，并为常用 AI 客户端一键安装知白 Skill 与 MCP 配置。

## 2. 无头命令行 `zbai` CLI

`zbai` 可在不打开图形界面的情况下离线读写、创建与转换本地文档，默认输出结构化 JSON，方便智能体解析：

```bash
# 读取文档文本
zbai read ~/Documents/report.docx

# 从 Markdown 生成 Word 并在运行中的知白里打开
zbai create --type docx --from notes.md --out ~/Documents/report.docx --open

# 本地格式转换
zbai convert ~/Documents/report.docx --to md --out ~/Documents/report.md

# 创建与查看画板（.whiteboard）
zbai whiteboard create ~/Documents/arch.whiteboard --title "架构图" --open
zbai whiteboard info   ~/Documents/arch.whiteboard
```

> 使用 `--open` 或与运行中的桌面端联动时，会连接本地服务 `http://127.0.0.1:10225`。

## 3. 配置 stdio MCP Server

适合支持通过命令行拉起本地 MCP 的智能体（如 Claude Code、Claude Desktop、Codex、DeepSeek Harness 等）：

```json
{
  "mcpServers": {
    "zbai": {
      "command": "zbai",
      "args": ["mcp"]
    }
  }
}
```

如果 `zbai` 未加入系统 `PATH`，可在「设置 → 集成」中一键复制带绝对路径的配置命令。例如 Claude Code 常用方式：

```bash
claude mcp add --transport stdio zbai -- /path/to/zbai mcp
```

## 4. 配置本地实时编辑 HTTP MCP（`:10225`）

知白桌面端运行时，可在本地 `10225` 端口提供 HTTP MCP 服务，兼容 ChatGPT、Claude、Cursor、Antigravity 及任意 HTTP MCP 客户端：

```json
{
  "mcpServers": {
    "zbai-editor": {
      "url": "http://127.0.0.1:10225/mcp"
    }
  }
}
```

## 5. 常用 MCP 工具速览

| 工具名称 | 功能说明 |
| :--- | :--- |
| `zbai_create_xlsx` | 从 CSV/JSON 或结构化 `sheets` 创建 Excel（`.xlsx`）工作簿，支持表头冻结与自动筛选 |
| `zbai_create_pptx` | 根据结构化 `deck`（标题、副标题、主题、页列表）生成 PowerPoint（`.pptx`） |
| `zbai_convert` | 本地格式互转（`md`/`txt` → `docx`，`csv`/`json` → `xlsx`，`docx`/`xlsx`/`pptx`/`pdf` → `md`/`txt`） |
| `zbai_create_whiteboard` | 创建知白画板（`.whiteboard`）文件并写入初始标题与图形 |
| `zbai_list_open` | 列出当前在知白桌面端窗口中打开的文档 |
| `zbai_open_in_app` | 在运行中的知白桌面端主窗口打开指定本地文件 |

## 6. 兼容性

已知兼容（包括但不限于）：

- DeepSeek Harness
- ChatGPT
- Claude Code / Claude Desktop
- Cursor
- OpenAI Codex
- Gemini CLI
- GitHub Copilot
- OpenCode
- Antigravity
- 以及任何支持 **CLI / Skill / MCP** 的自定义智能体与工作流编排工具
