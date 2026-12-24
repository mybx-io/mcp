import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import test from 'node:test';
import {badge} from './badge.mjs';
import {ADDRESS, page, problems, read} from './check.mjs';

const json = path => JSON.parse(readFileSync(new URL(`../${path}`, import.meta.url), 'utf8'));
const tool = over => ({name: 'mybx_ask', title: 'Ask', does: 'Answers.', reads_only: true, destructive: false, ...over});

test('every way in names the same address', () => {
  assert.equal(json('server.json').remotes[0].url, ADDRESS);
  assert.equal(json('.mcp.json').mcpServers.mybx.url, ADDRESS);
  assert.deepEqual(json('plugins/mybx/.mcp.json'), json('.mcp.json'));
  assert.equal(json('gemini-extension.json').mcpServers.mybx.httpUrl, ADDRESS);
  const {version} = json('server.json');
  for (const path of ['gemini-extension.json', 'plugins/mybx/.claude-plugin/plugin.json']) assert.equal(json(path).version, version, path);
  assert.ok(json('server.json').description.length <= 100, 'the registry takes 100 characters');
});

test('the check finds a missing title, a missing hint, another server and an old list', () => {
  const kept = {tools: [tool()]};
  assert.deepEqual(problems({server: 'mybx', tools: [tool()]}, kept), []);
  assert.equal(problems({server: 'other', tools: [tool({title: '', reads_only: undefined})]}, kept).length, 4);
});

test('it lists the tools under the name of a check, and calls none', async () => {
  const seen = [];
  const fetcher = async (url, {body}) => {
    const {method, params, id} = JSON.parse(body);
    seen.push([url, method, params._meta['io.modelcontextprotocol/clientInfo'].name]);
    return Response.json({jsonrpc: '2.0', id, result: method === 'initialize' ? {serverInfo: {name: 'mybx'}} : {tools: [{name: 'a', title: 'A', description: 'One. Two.', annotations: {readOnlyHint: true, destructiveHint: false}}]}});
  };
  assert.deepEqual((await read(fetcher)).tools, [{name: 'a', title: 'A', does: 'One.', reads_only: true, destructive: false}]);
  assert.deepEqual(seen, [[ADDRESS, 'initialize', 'mybx-check'], [ADDRESS, 'tools/list', 'mybx-check']]);
});

test('docs/tools.md is what docs/tools.json says', () => assert.equal(readFileSync(new URL('../docs/tools.md', import.meta.url), 'utf8'), page(json('docs/tools.json'))));

test('badges: a code name goes into the link; anything else is refused', () => {
  assert.ok(badge('connect', 'Node-7F3A').markdown.endsWith('(https://mybx.io/connect?via=Node-7F3A)'));
  assert.ok(badge('connect').html.includes('?ref=badge'));
  for (const code of ['node-7f3a', 'Node-7F3A"><script>', '']) assert.throws(() => badge('connect', code));
  assert.throws(() => badge('gold'));
});
