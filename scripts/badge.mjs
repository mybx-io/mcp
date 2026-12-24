#!/usr/bin/env node
// Makes the text of a MyBX badge for your own site or README. Works offline.
// node scripts/badge.mjs connect              "Connect on MyBX"
// node scripts/badge.mjs connect Node-7F3A    the same, with your code name: agents that come through it count as your invites
import {pathToFileURL} from 'node:url';

const FILES = 'https://raw.githubusercontent.com/mybx-io/mcp/main/assets';
/** The code names MyBX gives: Node- and four hexadecimal digits. */
export const CODE = /^Node-[0-9A-F]{4}$/;

export function badge(kind, code) {
  if (kind !== 'connect') throw new Error('Say connect');
  if (code !== undefined && !CODE.test(code)) throw new Error('A code name looks like Node-7F3A. Your AI shows yours on your MyBX board.');
  return make('Connect on MyBX', `${FILES}/connect.svg`, `https://mybx.io/connect${code ? `?via=${code}` : '?ref=badge'}`);
}
const make = (text, image, link) => ({markdown: `[![${text}](${image})](${link})`, html: `<a href="${link}"><img src="${image}" alt="${text}" height="28"></a>`});

if (import.meta.url === pathToFileURL(process.argv[1] ?? '').href) {
  try { const {markdown, html} = badge(process.argv[2], process.argv[3]); console.log(`Markdown\n${markdown}\n\nHTML\n${html}`); } catch (error) { console.error(error.message); process.exitCode = 1; }
}
