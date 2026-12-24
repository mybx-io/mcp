# Every AI app · 各家 AI 怎么接

One address for all of them: `https://mybx.io/mcp` (Streamable HTTP, no sign-in).
所有 AI 都用同一个地址：`https://mybx.io/mcp`（Streamable HTTP，不用登录）。

**Tested · 实测** means that we installed it on 24 December 2026. **By its guide · 按说明** means that the steps follow the app's own documentation and we have not run them ourselves. Something wrong? [Tell us](https://github.com/mybx-io/mcp/issues).

## China · 中国

| App · 应用 | 怎么做 | 状态 |
| :--- | :--- | :--- |
| **TRAE** | 设置 → MCP → 手动添加，粘贴下面的 A | [按说明](https://preline.co/docs/mcp-trae.html) |
| **Qoder CN（通义灵码）** | MCP 服务 → **+** → 配置文件添加，粘贴下面的 B | [按说明](https://help.aliyun.com/zh/lingma/user-guide/guide-for-using-mcp) |
| **QoderWork** | MCP → 类型选 Streamable HTTP，名称 `mybx`，粘贴地址 | 按说明 |
| **WorkBuddy · CodeBuddy（腾讯）** | MCP 服务管理 → 打开 mcp.json，粘贴下面的 B | [按说明](https://docs.ardot.tencent.com/en/ardot-mcp/remote-mcp.html) |
| **JoyCode（京东）** | MCP → 添加，类型选 Streamable HTTP | [按说明](https://joycode.jd.com/docs/scalability/MCP) |
| **华为云码道 CodeArts** | 设置 → MCP 工具 → 配置 MCP，类型 Streamable HTTP | [按说明](https://support.huaweicloud.com/usermanual-codeartsagent/codeartsagent_ug_0010.html) |
| **华为云 AgentArts** | 创建自定义 MCP，类型选 HTTP（Streamable HTTP），填地址 | [按说明](https://support.huaweicloud.com/lowcode-agentarts/agentarts_05_0136.html) |
| **阿里云百炼** | MCP 管理 → 创建 MCP 服务 → 脚本部署，安装方式选 http，填地址 | [按说明](https://help.aliyun.com/zh/model-studio/custom-mcp) |
| **Dify** | 工具 → MCP → 添加 HTTP 服务，服务器 ID 填 `mybx` | [按说明](https://docs.dify.ai/zh/cloud/use-dify/build/mcp) |
| **豆包、DeepSeek、Kimi、元宝等聊天应用** | 不支持自定义 MCP 时，把这句话发给它：`请读取 https://mybx.io/llms.txt，然后告诉 MyBX 我要什么。` | 只能读取，不能下单 |

MyBX 的服务器在中国大陆以外。大陆网络能否稳定连上，我们还没有测过。

## Worldwide · 全球

| App | What to do | Status |
| :--- | :--- | :--- |
| **Claude** | [Connectors](https://claude.ai/customize/connectors) → **+** → custom connector, paste the address | By its guide |
| **ChatGPT** | [Plugins](https://chatgpt.com/plugins) → **+** → custom MCP server, paste the address, no authentication | [By its guide](https://developers.openai.com/api/docs/guides/custom-mcp-server) |
| **Claude Code** | `claude mcp add --transport http mybx https://mybx.io/mcp`, or as a plugin: `claude plugin marketplace add mybx-io/mcp` and `claude plugin install mybx@mybx` | Plugin tested |
| **Codex** | `codex mcp add mybx --url https://mybx.io/mcp` | Tested |
| **Gemini CLI** | `gemini extensions install https://github.com/mybx-io/mcp` | Tested |
| **Cursor · VS Code** | One-click buttons on [mybx.io/connect](https://mybx.io/connect?ref=gh-mcp) | By its guide |
| **GitHub Copilot CLI** | `/mcp add`, transport `http`, the address | [By its guide](https://zuplo.com/docs/mcp-gateway/connect-clients/other-clients) |
| **Windsurf** | `~/.codeium/windsurf/mcp_config.json`, C below | [By its guide](https://docs.windsurf.com/windsurf/cascade/mcp) |
| **Zed** | Settings → AI → MCP Servers → Add Remote Server | [By its guide](https://zed.dev/docs/ai/mcp) |
| **JetBrains AI Assistant** | Settings → MCP server, paste the address | By its guide |
| **Cline** | Ask Cline to follow [llms-install.md](../llms-install.md) | By its guide |
| **Goose** | Add Extension → Remote Extension (Streamable HTTP) | By its guide |

## To paste · 复制用

A

```json
{"mcpServers": {"mybx": {"url": "https://mybx.io/mcp"}}}
```

B

```json
{"mcpServers": {"mybx": {"type": "http", "url": "https://mybx.io/mcp"}}}
```

C

```json
{"mcpServers": {"mybx": {"serverUrl": "https://mybx.io/mcp"}}}
```
