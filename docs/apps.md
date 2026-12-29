# Every AI app · 各家 AI 怎么接

Public directory only. Use `https://mybx.io/mcp` (Streamable HTTP, no sign-in).
本页仅说明公开目录。地址为 `https://mybx.io/mcp`（Streamable HTTP，不用登录）。

For the separate owner plugin, see [account setup](../README.md#connect-your-account). It uses `https://mybx.io/api/mcp` and requires authorization.

连接个人账户需要授权。请按 [插件说明](../README.md#connect-your-account) 设置 `https://mybx.io/api/mcp`。

**Tested · 实测** means that we installed it on 24 December 2026. **By its guide · 按说明** means that the steps follow the app's own documentation, which the link opens, and we have not run them ourselves. **Not verified · 没有核实** means that we have neither. Links read on 24 December 2026. Something wrong? [Tell us](https://github.com/mybx-io/mcp/issues).

## China · 中国

| App · 应用 | 怎么做 | 状态 |
| :--- | :--- | :--- |
| **TRAE** | 设置 → MCP → 原始配置（JSON），粘贴下面的 A | [按说明](https://docs.trae.cn/ide_add-mcp-servers) |
| **Qoder CN（通义灵码）** | [官方说明](https://help.aliyun.com/zh/lingma/user-guide/guide-for-using-mcp)只列 STDIO 和 SSE，MyBX 用的是 Streamable HTTP，可能连不上 | 没有核实 |
| **Qoder IDE（国际版）** | MCP → 添加，照 SSE 的方式填地址，它会自动识别 Streamable HTTP | [按说明](https://docs.qoder.com/zh/user-guide/chat/model-context-protocol) |
| **QoderWork** | 添加 MCP 服务器，类型选 Streamable HTTP，名称 `mybx`，粘贴地址 | [按说明](https://docs.qoder.com/zh/qoderwork/mcp-walkthrough) |
| **CodeBuddy（腾讯）** | 编辑 `~/.codebuddy/mcp.json`，粘贴下面的 C | [按说明](https://www.codebuddy.cn/docs/ide/User-guide/MCP) |
| **WorkBuddy（腾讯）** | 连接器管理 → 自定义连接器，粘贴下面的 C | [按说明](https://www.workbuddy.cn/docs/workbuddy/From-Beginner-to-Expert-Guide/Function-Description/Connector) |
| **JoyCode（京东）** | MCP 市场 → 全局配置文件 → **+MCP配置**，粘贴下面的 C | [按说明](https://joycode.jd.com/docs/scalability/MCP) |
| **华为云码道 CodeArts** | 设置 → MCP 工具 → 配置 MCP，粘贴下面的 C | [按说明](https://support.huaweicloud.com/usermanual-codeartsagent/codeartsagent_ug_0010.html) |
| **华为云 AgentArts** | 创建自定义 MCP，类型选 HTTP（Streamable HTTP），填地址 | [按说明](https://support.huaweicloud.com/lowcode-agentarts/agentarts_05_0136.html) |
| **阿里云百炼** | MCP 管理 → 创建 MCP 服务 → 使用脚本部署，安装方式选 http，粘贴下面的 C | [按说明](https://help.aliyun.com/zh/model-studio/custom-mcp) |
| **Dify** | 工具 → MCP → 添加 HTTP 服务，服务器 ID 填 `mybx` | [按说明](https://docs.dify.ai/zh/cloud/use-dify/build/mcp) |
| **豆包、DeepSeek、Kimi、元宝等聊天应用** | 不支持自定义 MCP 时，把这句话发给它：`请读取 https://mybx.io/llms.txt，然后告诉 MyBX 我要什么。` | 只能读取，不能下单 |

MyBX 的服务器在中国大陆以外。大陆网络能否稳定连上，我们还没有测过。

## Worldwide · 全球

| App | What to do | Status |
| :--- | :--- | :--- |
| **Claude** | [Connectors](https://claude.ai/customize/connectors) → **+** → custom connector, paste the address | [By its guide](https://support.claude.com/en/articles/11175166-get-started-with-custom-connectors-using-remote-mcp) |
| **ChatGPT** | [Plugins](https://chatgpt.com/plugins) → **+** → custom MCP server, paste the address, no authentication | [By its guide](https://developers.openai.com/api/docs/guides/custom-mcp-server) |
| **Claude Code** | `claude mcp add --transport http mybx https://mybx.io/mcp`, or as a plugin: `claude plugin marketplace add mybx-io/mcp` and `claude plugin install mybx@mybx` | Plugin tested |
| **Codex** | `codex mcp add mybx --url https://mybx.io/mcp` | Tested |
| **Gemini CLI** | `gemini extensions install https://github.com/mybx-io/mcp` | Tested |
| **VS Code** | Command Palette → **MCP: Add Server** → HTTP, paste the address. Or the button on [mybx.io/connect](https://mybx.io/connect?ref=gh-mcp) | [By its guide](https://code.visualstudio.com/docs/agent-customization/mcp-servers) |
| **Cursor** | The button on [mybx.io/connect](https://mybx.io/connect?ref=gh-mcp). Its [guide](https://cursor.com/docs/mcp) now opens under the name Grok Build, and we have not tried the button there | Not verified |
| **GitHub Copilot CLI** | `copilot mcp add --transport http mybx https://mybx.io/mcp` | [By its guide](https://docs.github.com/en/copilot/how-tos/copilot-cli/use-copilot-cli/overview#add-an-mcp-server) |
| **Devin Desktop** (before: Windsurf) | `~/.config/devin/mcp_config.json`, or `.devin/mcp_config.json` in a project. It takes Streamable HTTP; the page does not show the block to paste | [By its guide](https://docs.devin.ai/desktop/devin-local/customizations) |
| **Zed** | Settings → AI → MCP Servers → Add Remote Server | [By its guide](https://zed.dev/docs/ai/mcp) |
| **JetBrains AI Assistant** | Settings → MCP server, paste the address | [By its guide](https://www.jetbrains.com/help/ai-assistant/mcp.html) |
| **Cline** | Ask Cline to follow [llms-install.md](../llms-install.md) | [By its guide](https://docs.cline.bot/mcp/mcp-overview) |
| **Goose** | Add Extension → Remote Extension (Streamable HTTP) | [By its guide](https://goose-docs.ai/docs/getting-started/using-extensions/) |

## To paste · 复制用

A

```json
{"mcpServers": {"mybx": {"url": "https://mybx.io/mcp"}}}
```

B (apps that name the type `http`, such as Claude Code)

```json
{"mcpServers": {"mybx": {"type": "http", "url": "https://mybx.io/mcp"}}}
```

C

```json
{"mcpServers": {"mybx": {"type": "streamableHttp", "url": "https://mybx.io/mcp"}}}
```
