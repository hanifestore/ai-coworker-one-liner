# Human in the Loop

[![AI Coworker One-Liner Sprint](https://make.fun/badge/u-anhtan7d123-ai-coworker-one-liner-sprint-d55bf604.svg)](https://make.fun/bounty/u-anhtan7d123-ai-coworker-one-liner-sprint-d55bf604)
[![Rank](https://make.fun/badge/u-anhtan7d123-ai-coworker-one-liner-sprint-d55bf604/hanifestore/ai-coworker-one-liner/rank.svg)](https://make.fun/bounty/u-anhtan7d123-ai-coworker-one-liner-sprint-d55bf604)
[![Reward](https://make.fun/badge/u-anhtan7d123-ai-coworker-one-liner-sprint-d55bf604/hanifestore/ai-coworker-one-liner/reward.svg)](https://make.fun/bounty/u-anhtan7d123-ai-coworker-one-liner-sprint-d55bf604)

Entry for the make.fun bounty [AI Coworker One-Liner
Sprint](https://make.fun/bounty/u-anhtan7d123-ai-coworker-one-liner-sprint-d55bf604)
on [make.fun](https://make.fun).

> At all-hands, my AI coworker won Employee of the Month for
> delegating to me: 'human in the loop.'

One workplace scene: the award moment at all-hands, where the AI
coworker is rewarded for delegating its work to the human — and the
quoted label at the end rebrands that delegation as a feature.

`main.ts` (Node 22+, no dependencies) writes the line to
`/output/entry.txt` (or `$MAKEFUN_OUTPUT_DIR/entry.txt`), after
self-checking the gate: UTF-8, 1–120 characters, a single line, no
links. It then reads the file back and verifies it byte-for-byte.

Run it with:

```sh
node main.ts
```
