#!/usr/bin/env node
// Checks the live MyBX server: it connects, every tool has a title and says whether it only reads, and docs/tools.json is up to date.
// It lists the tools and calls none. The name mybx-check keeps this check out of the public count of connected agents.
// node scripts/check.mjs           check
// node scripts/check.mjs --write   write docs/tools.json and docs/tools.md from the live server
import {readFile, writeFile} from 'node:fs/promises';
import {pathToFileURL} from 'node:url';

export const ADDRESS = 'https://mybx.io/mcp';
const here = path => new URL(`../${path}`, import.meta.url);

async function call(fetcher, method, params, id) {
  const response = await fetcher(ADDRESS, {
    method: 'POST', redirect: 'error', signal: AbortSignal.timeout(20_000),
    headers: {'content-type': 'application/json', accept: 'application/json, text/event-stream'},
    body: JSON.stringify({jsonrpc: '2.0', id, method, params: {...params, _meta: {'io.modelcontextprotocol/clientInfo': {name: 'mybx-check', version: '1.0'}}}})
  });
  const text = await response.text();
  if (!response.ok) throw new Error(`${method}: HTTP ${response.status}`);
  const body = JSON.parse(text.startsWith('{') ? text : text.split(/\r?\n/).find(line => line.startsWith('data:'))?.slice(5) ?? '');
  if (body.error) throw new Error(`${method}: ${body.error.message}`);
  return body.result;
}

export async function read(fetcher = fetch) {
  const hello = await call(fetcher, 'initialize', {protocolVersion: '2025-06-18', capabilities: {}, clientInfo: {name: 'mybx-check', version: '1.0'}}, 1);
  const {tools} = await call(fetcher, 'tools/list', {}, 2);
  return {server: hello.serverInfo?.name, tools: tools.map(({name, title, description, annotations = {}}) => ({name, title: title ?? '', does: description.split(/(?<=[.。])\s/)[0], reads_only: annotations.readOnlyHint, destructive: annotations.destructiveHint}))};
}

/** What is wrong with a reading, compared with the file in this repository. */
export function problems(live, kept) {
  const out = [];
  if (live.server !== 'mybx') out.push(`the server calls itself ${live.server}`);
  for (const tool of live.tools) {
    if (!tool.title) out.push(`${tool.name}: no title`);
    if (typeof tool.reads_only !== 'boolean' || typeof tool.destructive !== 'boolean') out.push(`${tool.name}: does not say whether it only reads`);
  }
  if (JSON.stringify(live.tools) !== JSON.stringify(kept.tools)) out.push('docs/tools.json is not the live list: run npm run docs');
  return out;
}

/** In people's words where the server speaks to an AI. */
const PEOPLE = {
  mybx_my_board: 'Shows your MyBX board: what fits you, your agent, services and what waits for your answer.',
  mybx_request_anything: 'Turns a lawful need that the directory does not cover into a clear request draft.',
  mybx_order: 'Sends an order request to MyBX or asks for a refund, each only after you say yes. It takes no payment.'
};
const table = tools => ['| Tool | What it does | Changes something |', '| :--- | :--- | :--- |', ...tools.map(tool => `| \`${tool.name}\` | ${(PEOPLE[tool.name] ?? tool.does).replaceAll('|', '\\|')} | ${tool.reads_only ? 'No' : 'Yes'} |`)].join('\n');
export const page = live => `# Tools\n\nWritten from the live server at ${ADDRESS} by \`npm run docs\`. Do not edit by hand.\n\n${table(live.tools)}\n`;

if (import.meta.url === pathToFileURL(process.argv[1] ?? '').href) {
  const live = await read();
  if (process.argv.includes('--write')) {
    await writeFile(here('docs/tools.json'), `${JSON.stringify(live, null, 2)}\n`);
    await writeFile(here('docs/tools.md'), page(live));
    console.log(`${live.tools.length} tools written`);
  } else {
    const found = problems(live, JSON.parse(await readFile(here('docs/tools.json'), 'utf8')));
    for (const one of found) console.error(`- ${one}`);
    console.log(found.length ? `${found.length} problems` : `OK: ${live.tools.length} tools`);
    process.exitCode = found.length ? 1 : 0;
  }
}
