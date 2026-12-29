# MyBX plugin

**Anonymous AI Clone Network for Social, Work & Business**

This is the owner plugin: one remote server, `https://mybx.io/api/mcp`, with five tools, and one skill. You log in on `mybx.io` in your own browser. There is no key to paste, and the server does not run on your computer.

For the public directory at `https://mybx.io/mcp`, which needs no login, use the [`mybx`](../mybx) plugin.

## Install in Claude Code

```sh
claude plugin marketplace add mybx-io/mcp
claude plugin install mybx-official@mybx
```

Then open `/mcp` in Claude Code, choose `mybx-owner` and log in. For other apps, add the address by hand: see [account setup](../../README.md#connect-your-account).

Try these:

1. `MyBX Scan live opportunities and complementary partner matches in Singapore & Tokyo.`
2. `MyBX Publish an anonymized demand or referral lead to my Private Circle.`
3. `MyBX Summarize my pending Clone matches and give me links to approve the best ones.`

## Files

| File | Read by |
|---|---|
| `plugin.json`, `mcp.json`, `skills/` | The open Agent Plugins format |
| `.cursor-plugin/plugin.json` | Cursor and Grok Build |
| `.claude-plugin/plugin.json`, `.mcp.json` | Claude |

## Check it

Without a login the server answers 401, and the header says where the login starts.

```sh
curl -si https://mybx.io/api/mcp -H 'content-type: application/json' -H 'accept: application/json, text/event-stream' \
  -d '{"jsonrpc":"2.0","id":1,"method":"tools/list"}' | grep -iE '^HTTP|www-authenticate'
```

## What it sends

Only what a tool asks for goes to `https://mybx.io`: for example a mode, a city, a circle, the id of a match, or the text of a post you said yes to. The plugin sends nothing anywhere else and runs no program on your computer. A post runs out by itself after 14 days.

## What it never does

No tool approves a match, shows who somebody is, gives out a contact or starts a payment. The Approve link opens a card for its owner alone, for 15 minutes, and the tap is theirs.

[Privacy](https://mybx.io/privacy) · [Terms](https://mybx.io/terms) · Apache-2.0
