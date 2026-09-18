import { readFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { fileURLToPath } from 'node:url';
import ts from 'typescript';

export const root = fileURLToPath(new URL('../', import.meta.url));
export const voice = 'en-US-AriaNeural';
export const version = 'aria-v1';
export const manifestFile = new URL('../src/lib/data/audio-manifest.json', import.meta.url);
const files = ['specialties', 'smalltalk', 'daily', 'chunks', 'pronunciation-spotlight'];
const keys = new Set(['en', 'chunk', 'word', 'paragraph']);

function constantString(node) {
  if (ts.isStringLiteral(node) || ts.isNoSubstitutionTemplateLiteral(node)) return node.text;
  if (ts.isParenthesizedExpression(node)) return constantString(node.expression);
  if (ts.isBinaryExpression(node) && node.operatorToken.kind === ts.SyntaxKind.PlusToken) {
    return constantString(node.left) + constantString(node.right);
  }
  throw new Error(`Nonconstant audio text: ${node.getText()}`);
}

export function getCatalog() {
  const texts = new Set(['What brings you in today?']);
  for (const name of files) {
    const path = new URL(`../src/lib/data/${name}.ts`, import.meta.url);
    const source = ts.createSourceFile(name, readFileSync(path, 'utf8'), ts.ScriptTarget.Latest, true);
    function visit(node) {
      if (ts.isPropertyAssignment(node) && keys.has(node.name.getText(source).replace(/["']/g, ''))) {
        const text = constantString(node.initializer);
        if (text.trim()) texts.add(text);
      }
      ts.forEachChild(node, visit);
    }
    visit(source);
  }
  return [...texts].sort().map(text => ({
    text,
    path: `/audio/${version}/${createHash('sha256').update(`${version}\n${text}`).digest('hex').slice(0, 24)}.mp3`,
  }));
}

export function isMp3(buffer) {
  // This catalog deliberately uses only MPEG-2 Layer III, 24 kHz, 96 kbps,
  // mono. Validate every frame, including the final one, not just a file header.
  if (buffer.length < 1000) return false;
  let offset = 0;
  while (offset < buffer.length) {
    if (offset + 4 > buffer.length || buffer[offset] !== 0xff || buffer[offset + 1] !== 0xf3 ||
      (buffer[offset + 2] & 0xfd) !== 0xa4 || (buffer[offset + 3] >> 6) !== 3) return false;
    offset += 288 + ((buffer[offset + 2] >> 1) & 1);
  }
  return offset === buffer.length;
}
