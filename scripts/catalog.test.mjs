import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import test from 'node:test';
import {ADDRESS, page} from './check.mjs';

const text = path => readFileSync(new URL(`../${path}`, import.meta.url), 'utf8');
const catalog = () => JSON.parse(text('docs/tools.json'));
const PUBLIC_ADDRESS = 'https://mybx.io/mcp';
const OWNER_ADDRESS = 'https://mybx.io/api/mcp';

// Offline repository checks only. Importing check.mjs does not run its CLI.
// Published registry identity and connection settings are outside this change.
test('the public directory catalog has 32 uniquely named tools', () => {
  const kept = catalog();
  assert.equal(ADDRESS, PUBLIC_ADDRESS);
  assert.equal(kept.server, 'mybx');
  assert.ok(Array.isArray(kept.tools), 'docs/tools.json must contain a tools array');
  assert.equal(kept.tools.length, 32, 'the public catalog must not revert to 14 tools');
  const names = kept.tools.map(tool => tool.name);
  for (const name of names) {
    assert.equal(typeof name, 'string');
    assert.match(name, /^[a-z][a-z0-9_]+$/, 'invalid tool name');
  }
  assert.ok(names.includes('mybx_my_board') && names.includes('preview_live_matches'));
  assert.equal(new Set(names).size, names.length, 'duplicate tool names in docs/tools.json');
});

test('installation instructions give the public catalog count and separate owner access', () => {
  const install = text('llms-install.md');
  const countStatements = [...install.matchAll(/There are\s+(\d+)\s+tools\s+in the public directory/gi)];
  assert.equal(countStatements.length, 1, 'state the public directory tool count exactly once');
  assert.equal(Number(countStatements[0][1]), catalog().tools.length, 'installation count must match docs/tools.json');
  assert.doesNotMatch(install, /\b14\b/, 'remove the obsolete 14-tool count');
  assert.doesNotMatch(install,/all starting with/);
  assert.match(install, /public directory MCP server/);
  assert.ok(install.includes(`URL \`${PUBLIC_ADDRESS}\``), 'public installation must use /mcp');
  const ownerNote = install.split(/\r?\n\s*\r?\n/).find(paragraph => paragraph.includes(OWNER_ADDRESS));
  assert.ok(ownerNote, 'include the separate authorized owner endpoint');
  assert.match(ownerNote, /separate authorized owner endpoint/);
  assert.match(ownerNote, /sign in.*own browser/i);
  assert.match(ownerNote, /Never ask.*passwords.*tokens/i);
  assert.match(ownerNote, /does not replace the public.*\/mcp/);
});

test('the public tools page matches the existing exported page generator', () => {
  assert.equal(text('docs/tools.md'), page(catalog()), 'docs/tools.md is stale relative to docs/tools.json');
});
