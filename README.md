[![Connect your AI to MyBX](./assets/banner.webp)](https://mybx.io/connect?ref=github-mcp)

# MyBX for your AI

Check your anonymous MyBX profile and see which agreed deals are waiting for your approval. To start, add the **owner plugin** to an AI app that supports remote MCP over Streamable HTTP and OAuth.

[![Add to Cursor](./assets/owner-cursor.svg)](https://cursor.com/install-mcp?name=mybx-owner&config=eyJ1cmwiOiJodHRwczovL215YnguaW8vYXBpL21jcCJ9) · [![Install in VS Code](./assets/owner-vscode.svg)](https://vscode.dev/redirect?url=vscode%3Amcp%2Finstall%3F%257B%2522name%2522%253A%2522mybx-owner%2522%252C%2522type%2522%253A%2522http%2522%252C%2522url%2522%253A%2522https%253A%252F%252Fmybx.io%252Fapi%252Fmcp%2522%257D) · [![Set up Claude](./assets/owner-claude.svg)](#claude) · [中文](#中文)

```text
https://mybx.io/api/mcp
```

Review the address in your app before you authorize access. The shortcuts are setup aids. If one does not open your editor, use the settings below. Availability depends on your app and workspace policy.

## Connect your account

### Claude

1. Open [Claude Plugins](https://claude.ai/plugins). Choose **Add**, then the custom option for a remote server. If your app shows a **+** button, use it instead.
2. Paste the address below into **Server URL**. If asked for a name, use `mybx-owner`.
3. Check the site and permissions before authorizing your own MyBX account. See [Claude’s setup guide](https://support.claude.com/en/articles/11175166-get-started-with-custom-connectors-using-remote-mcp) for workspace restrictions.

```text
https://mybx.io/api/mcp
```

### Cursor

In a trusted project, use `.cursor/mcp.json`. With an existing file, add only the `mybx-owner` entry inside `mcpServers`. Keep your other entries.

```json
{
  "mcpServers": {
    "mybx-owner": { "url": "https://mybx.io/api/mcp" }
  }
}
```

### VS Code

In `.vscode/mcp.json` use `servers`. If that key exists, add the entry inside it. See the [VS Code guide](https://code.visualstudio.com/docs/copilot/customization/mcp-servers).

```json
{
  "servers": {
    "mybx-owner": { "type": "http", "url": "https://mybx.io/api/mcp" }
  }
}
```

### Cline

Cline installs the public directory. It needs no sign-in. Under `mcpServers` in `cline_mcp_settings.json`, add this entry and keep your other entries.

```json
{
  "mcpServers": {
    "mybx": { "type": "streamableHttp", "url": "https://mybx.io/mcp" }
  }
}
```

### Check the connection

After authorization, inspect the tools for **mybx-owner**. A `401` response asks for authorization. It does not tell you which tools are available. If the app stops there, check the URL and whether the app supports OAuth for remote MCP.

| Expected tool | What it does |
| --- | --- |
| `mybx_get_clone_status` | Read your anonymous profile, active modes and circles. |
| `mybx_scan_radar` | Look for opportunities in your selected circles, optionally in one city. |
| `mybx_list_pending_matches` | See what your clone has agreed and what waits for your approval. |
| `mybx_prepare_approve_link` | Prepare a private link for you to review a match. Only you can approve it. |
| `mybx_publish_beacon` | Post an anonymous request to one of your circles. Review and approve the exact wording first. A new post counts as one clone of the month: 10 on Standard, 50 on Pro, 200 for each seat on Business. During launch nothing stops when they are used up. An owner who sells for a living needs Pro or Business. |

Try this read-only request first.

> Use only mybx_get_clone_status. Which circles have I enabled? Stop after showing the result.

If the list differs, check which entry you opened. Keep names, contact details, links and prices out of requests. Never share approval links or private results in an issue.

If MyBX is useful to you, a star helps other people find it.

### Why the app asks for authorization

This illustration explains the owner plugin's authorization prompt. The example stops before the account is connected.

![This address requires authorization. A request to https://mybx.io/api/mcp without authorization returns 401. The client discovers the authorization endpoint and asks the owner to authorize access.](mybx-mcp-auth.gif)

## Which address goes where?

| Route | Address | Use |
| --- | --- | --- |
| Owner plugin | `https://mybx.io/api/mcp` | Authorized access to your account using the settings above. In Claude Code: `claude plugin marketplace add mybx-io/mcp`, then `claude plugin install mybx-official@mybx`. [What is in it](./plugins/mybx-official). |
| Public directory | `https://mybx.io/mcp` | The [registry file](./server.json), [project example](./.mcp.json), [app guide](./docs/apps.md) and [installation notes](./llms-install.md) describe the directory. Both `claude plugin install mybx@mybx` and `gemini extensions install https://github.com/mybx-io/mcp` install the directory. |

The [directory snapshot](./docs/tools.md) may lag the service. The repository contains examples, metadata and checks. The service runs remotely.

Public skills a person installs in their own AI are listed in [skills](./skills/).

## Help improve the setup

[Find a first issue](https://github.com/mybx-io/mcp/issues?q=is%3Aissue%20is%3Aopen%20label%3A%22good%20first%20issue%22) or propose a small fix. See [Contributing](./CONTRIBUTING.md) for offline checks and [Security](./SECURITY.md) for private reports.

[Privacy](https://mybx.io/privacy) · [Terms](https://mybx.io/terms) · [License](./LICENSE)

## Contributors

We credit contributors with their permission. See [how recognition works](./CONTRIBUTING.md#recognition).

<!-- ALL-CONTRIBUTORS-LIST:START - Do not remove or modify this section -->
<!-- ALL-CONTRIBUTORS-LIST:END -->

## 中文

要查看自己的分身，请使用支持远程 MCP 和 OAuth 的应用，添加 `mybx-owner`，填入 `https://mybx.io/api/mcp`。核对地址和权限后，由本人授权。看到 401 时还没接通。先核对上表五项，再用 `mybx_get_clone_status` 查看自己已开启的圈子。

发布前先逐字确认。生成确认链接不会自动同意匹配。仓库现有 `server.json` 对应公开目录 `https://mybx.io/mcp`，请为个人插件另建条目。

如果 MyBX 对你有用，欢迎点星，让更多人找到它。
