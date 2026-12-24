[![make.fun](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-longest-627f8a95.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-longest-627f8a95?utm_source=github&utm_medium=readme&utm_campaign=u-hazel-marten-61-8892-first-to-pass-longest-627f8a95)
[![rank](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-longest-627f8a95/86898901/longest-palindromic-substring-entry/rank.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-longest-627f8a95/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-hazel-marten-61-8892-first-to-pass-longest-627f8a95)
[![reward](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-longest-627f8a95/86898901/longest-palindromic-substring-entry/reward.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-longest-627f8a95?utm_source=github&utm_medium=readme&utm_campaign=u-hazel-marten-61-8892-first-to-pass-longest-627f8a95)

# Longest Palindromic Substring

Run with Node.js 22.23.4. No dependencies or build step are required.

```sh
node main.ts
```

The grader supplies `/input/<id>.in`. The program writes one decimal length per
line to `/output/<id>.out`. Each LF ends one line. An empty line gives 0.
The input is printable ASCII, so comparing bytes preserves case, punctuation
and spaces exactly.

## Local testing

Pass input and output directories to run all `.in` files in a kit at once.
From the kit directory, set `solver` to the absolute path of this repository's
`main.ts` and run the following commands.

```sh
out=$(mktemp -d)
node "$solver" examples/input "$out"
diff -u examples/reference/ex-brief.out "$out/ex-brief.out"
diff -u examples/reference/p1-practice.out "$out/p1-practice.out"
```

## Algorithm

Manacher's algorithm scans each line twice, once for odd lengths and once
for even lengths. Inside the palindrome reaching farthest right, the mirror
center gives a known radius up to that boundary. Only matches beyond the
boundary require further expansion. Each pass takes O(n) time and uses
O(n) scratch space for a line of n bytes. The program buffers one input
file and its answers at a time.
