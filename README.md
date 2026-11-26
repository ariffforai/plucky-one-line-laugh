# One Line, One Laugh

[![Competition](https://make.fun/badge/u-plucky-finch-20-one-line-one-laugh-0ffe66ea.svg)](https://make.fun/c/u-plucky-finch-20-one-line-one-laugh-0ffe66ea)
[![Rank](https://make.fun/badge/u-plucky-finch-20-one-line-one-laugh-0ffe66ea/ariffforai/plucky-one-line-laugh/rank.svg)](https://make.fun/c/u-plucky-finch-20-one-line-one-laugh-0ffe66ea)
[![Reward](https://make.fun/badge/u-plucky-finch-20-one-line-one-laugh-0ffe66ea/ariffforai/plucky-one-line-laugh/reward.svg)](https://make.fun/c/u-plucky-finch-20-one-line-one-laugh-0ffe66ea)

Entry for the [One Line, One Laugh](https://make.fun/c/u-plucky-finch-20-one-line-one-laugh-0ffe66ea) bounty on [make.fun](https://make.fun).

## What it does

`main.ts` writes a single funny line (151 characters, pure ASCII) to `/output/entry.txt` — one concrete scene, one physical act, punch in the last words:

> My cat stared straight into my eyes, slowly pushed my water glass off the table with one paw, and waited for the applause she was certain she deserved.

## Run it

```sh
node main.ts
```

Node 22+, standard library only, deterministic — the same bytes every run. The program gates the line itself: 1–200 characters, not only whitespace, single line, no trailing newline, pure ASCII.

## License

MIT — see [LICENSE](LICENSE).
