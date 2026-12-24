import { mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// Manacher's algorithm. For odd lengths the center is i, and for even
// lengths it is the gap immediately before i.
function longestPalindrome(line: Uint8Array): number {
  const radius = new Uint16Array(line.length);
  let best = 0;

  for (const even of [0, 1]) {
    // [left, right] is the palindrome reaching farthest to the right.
    let left = 0;
    let right = -1;
    for (let i = 0; i < line.length; i++) {
      let r = 1 - even;
      if (i <= right) {
        const mirror = left + right - i + even;
        r = Math.min(radius[mirror], right - i + 1);
      }
      while (i - r - even >= 0 && i + r < line.length &&
             line[i - r - even] === line[i + r]) {
        r++;
      }
      radius[i] = r;
      best = Math.max(best, 2 * r - 1 + even);
      if (i + r - 1 > right) {
        left = i - r + 1 - even;
        right = i + r - 1;
      }
    }
  }
  return best;
}

function solve(input: Uint8Array): string {
  const answers: number[] = [];
  let start = 0;
  // Each LF completes exactly one line, including consecutive empty lines.
  while (start < input.length) {
    const lf = input.indexOf(10, start);
    const end = lf === -1 ? input.length : lf;
    answers.push(longestPalindrome(input.subarray(start, end)));
    start = end + 1;
  }
  return answers.length ? answers.join('\n') + '\n' : '';
}

const [inputDir = '/input', outputDir = '/output'] = process.argv.slice(2);
for (const file of readdirSync(inputDir)) {
  if (!file.endsWith('.in')) continue;
  const answers = solve(readFileSync(join(inputDir, file)));
  const outputName = file.slice(0, -3) + '.out';
  mkdirSync(outputDir, { recursive: true });
  writeFileSync(join(outputDir, outputName), answers);
}
