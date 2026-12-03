// News-image entry for 3 December 2026: the repository holds the finished
// front page (entry.png, 1024x1024, 229,704 bytes, 52 stories, 16 regions)
// and this program copies it to the grader's output directory.
// Node 22, standard library only, no network.
import { copyFileSync, mkdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
const target = join(outDir, 'entry.png');
copyFileSync(new URL('./entry.png', import.meta.url), target);

// Verify what was written: the gate takes a whole PNG of at most 1 MiB
// and at most 1024x1024 px. Read the PNG header (IHDR: width/height at
// bytes 16-23) and report the size, so a local run shows a problem
// before the entry is submitted.
const bytes = statSync(target).size;
const head = readFileSync(target).subarray(0, 24);
const width = head.readUInt32BE(16);
const height = head.readUInt32BE(20);
console.error(`entry.png: ${bytes} bytes, ${width}x${height}`);
if (bytes > 1048576 || width > 1024 || height > 1024) {
  console.error('entry.png is past the gate limits');
  process.exit(1);
}
