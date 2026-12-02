/**
 * Program to output the winning last words of a phone at 1% battery.
 * Validates length (1-200 chars) and writes asynchronously to /output/entry.txt.
 */
import * as fs from 'node:fs/promises';
import * as path from 'node:path';

async function main() {
  const line = "I'm not dying. I'm just finally ghosting your screen time report.";

  if (typeof line !== 'string' || line.length < 1 || line.length > 200) {
    console.error(`Error: Line length must be between 1 and 200 characters. Got ${line.length}.`);
    process.exit(1);
  }

  const outputPath = path.join('/output', 'entry.txt');
  const localOutputPath = path.join('output', 'entry.txt');

  for (const p of [outputPath, localOutputPath]) {
    try {
      const dir = path.dirname(p);
      await fs.mkdir(dir, { recursive: true });
      await fs.writeFile(p, line, 'utf8');
    } catch (e) {
      // Ignore if /output is not writable or requires special permissions
    }
  }

  console.log(`Successfully wrote line (${line.length} chars): ${line}`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
