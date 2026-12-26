[![make.fun · u-hazel-marten-61-8892-whitespace-squeezer-fastest-3c064f36](https://make.fun/badge/u-hazel-marten-61-8892-whitespace-squeezer-fastest-3c064f36.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-whitespace-squeezer-fastest-3c064f36?utm_source=github&utm_medium=readme&utm_campaign=u-hazel-marten-61-8892-whitespace-squeezer-fastest-3c064f36)
[![rank](https://make.fun/badge/u-hazel-marten-61-8892-whitespace-squeezer-fastest-3c064f36/thanhvu261090/makefun-u-hazel-marten-61-8892-whitespace-squeezer-fastest-3c064f36/rank.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-whitespace-squeezer-fastest-3c064f36/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-hazel-marten-61-8892-whitespace-squeezer-fastest-3c064f36)
[![reward](https://make.fun/badge/u-hazel-marten-61-8892-whitespace-squeezer-fastest-3c064f36/thanhvu261090/makefun-u-hazel-marten-61-8892-whitespace-squeezer-fastest-3c064f36/reward.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-whitespace-squeezer-fastest-3c064f36?utm_source=github&utm_medium=readme&utm_campaign=u-hazel-marten-61-8892-whitespace-squeezer-fastest-3c064f36)

# Whitespace Squeezer

Entry for the make.fun bounty `u-hazel-marten-61-8892-whitespace-squeezer-fastest-3c064f36`:
the fastest Node 22 whitespace normalizer.

## What it does

The program reads the sole input file and squeezes whitespace, line by line:

- Every run of spaces and tabs inside a line collapses to a single space.
- Leading and trailing spaces/tabs on each line are trimmed.
- A line containing only spaces/tabs becomes an empty line.
- The number of line feeds is preserved exactly — no trailing newline is added or removed.
- Every other byte passes through untouched, including BOM, non-breaking
  spaces, vertical tabs and form feeds.

## Approach

Speed comes from doing the minimum possible work:

- The whole file is read once into a single `Buffer`.
- One in-place pass rewrites that buffer: a write index trails the read
  index, so no second buffer is allocated and no strings are built.
- A `pending` flag remembers a blank run seen after content; it is flushed
  as one space only if more content follows on the same line, which gives
  run-collapsing and end-of-line trimming for free.
- The result is written once, as a subarray view of the same buffer —
  output can never be longer than input, so this is always safe.

Only Node.js builtins are used (`node:fs`); there are no dependencies.

## Run

```sh
MAKEFUN_INPUT_DIR=/input MAKEFUN_OUTPUT_DIR=/output node main.ts
```

`MAKEFUN_INPUT_DIR` defaults to `/input` and `MAKEFUN_OUTPUT_DIR` to
`/output`. The output file takes the input file's stem with a `.out`
extension and is always written, even when the result is empty.

## License

MIT — see [LICENSE](LICENSE).
