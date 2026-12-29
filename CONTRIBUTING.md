# Contributing to MyBX MCP

A good first change helps someone connect the right server or understand a setup error. This repository contains client examples, registry metadata, documentation and small Node.js utilities. The hosted service is maintained separately.

## Pick one change

1. Search [issues](https://github.com/mybx-io/mcp/issues) and [pull requests](https://github.com/mybx-io/mcp/pulls), including closed ones. Look for `good first issue`.
2. On an unclaimed issue, describe what you will change and how you will check it. Wait for a maintainer to confirm before starting. If a similar change is underway, join that thread.
3. Work on a branch in your fork. Keep one problem per pull request. Link the issue and name the changed files.

## Choose the right route

- **Public directory** uses `https://mybx.io/mcp`. The address in `server.json`, `.mcp.json`, the `plugins/mybx` and Gemini settings, and `scripts/check.mjs` belongs to this route.
- **Owner plugin** uses `https://mybx.io/api/mcp`. It requires account authorization. Its package is `plugins/mybx-official`. Use the separate `mybx-owner` examples in [README](./README.md). Keep account settings out of the repository.

## Check locally

Use Node.js 22 or later. The existing checks use built-in modules. From the repository root, run the offline tests.

```sh
npm test
```

For documentation, preview the Markdown and parse each JSON example. An extra offline check for the existing registry file is below.

```sh
node -e "const m = require('./server.json'); require('node:assert/strict').equal(m.remotes[0].url, 'https://mybx.io/mcp')"
```

Use invented data and simulated HTTP responses. Cover the expected result and at least one failure. Avoid network calls, account access, posting and payment in tests.

The [workflow](./.github/workflows/check.yml) also runs `npm run check`. This contacts the public directory, initializes a session and lists tools without invoking them. A difference from the saved list can fail that check independently of your edit. Report that separately. Maintainers can review a snapshot refresh with `npm run docs`. Do not hand-edit `docs/tools.json` or `docs/tools.md`.

## Send a useful pull request

- State the problem, the route and the smallest steps that reproduce it.
- Describe the expected result and what changed. For client guides give the app, version and settings scope. Identify any untested steps.
- List the exact checks you ran and their results. Include a short fictional example that a reviewer can repeat offline.
- Leave out personal details, private replies, secrets, links that grant access and account screenshots. Use [SECURITY.md](./SECURITY.md) for sensitive reports.

Only submit work you have the right to contribute. Contributions follow the [Apache-2.0 license](./LICENSE).

## Recognition

Participation is voluntary and unpaid. The proposed [badge wall](https://github.com/mybx-io/contributor-badges) would credit a reviewed contribution only after someone else has reused it and the contributor has agreed to public credit. Contributors who maintain a guide, help reviewers reproduce issues and support others over time may ask to be considered as a co-maintainer. That requires separate approval. A contribution or badge grants no repository access.
