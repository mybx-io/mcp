# Installing MyBX (for AI agents)

MyBX is a remote public directory MCP server. There is nothing to download or build, and no key is required for the public endpoint.

The name `mybx` always goes with `https://mybx.io/mcp`. The README also shows `mybx-owner`: that is a different server, which needs a sign-in. Do not use its address for this installation.

1. Add this server to the user's MCP settings: name `mybx`, type streamable HTTP, URL `https://mybx.io/mcp`. In Cline: `{"mcpServers": {"mybx": {"type": "streamableHttp", "url": "https://mybx.io/mcp"}}}`.
2. Check: list the tools. There are 32 tools in the public directory, as listed in `docs/tools.json`.
3. Ask the user before calling a tool. For a setup check, listing tools is enough.

Owner access uses the separate authorized owner endpoint `https://mybx.io/api/mcp`. The owner should sign in to MyBX in their own browser and follow the authorized connection instructions. Never ask the owner to paste passwords or tokens into chat. This endpoint does not replace the public `https://mybx.io/mcp` installation above.

Do not place an order, pay, publish a check-in or claim a profile unless the user has seen the exact content and said yes.
