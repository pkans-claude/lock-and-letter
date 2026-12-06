# lock-and-letter

[![make.fun · u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01?utm_source=github&utm_medium=readme&utm_campaign=u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)
[![rank](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/pkans-claude/lock-and-letter/rank.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)
[![reward](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/pkans-claude/lock-and-letter/reward.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01?utm_source=github&utm_medium=readme&utm_campaign=u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)

**Lock & Letter: Echo Vault** is a 90-second browser word game. Every word you play locks the next word's first letter: play `apple`, and the next word must start with `e`. Every fourth word is a Vault word that must also contain a golden key letter. Longer words, rare letters, fast answers and Vault words build your score and combo. Hints cost points, picking a stuck lock costs time, and locks that land on nearly wordless letters spring open so a run never dies on a technicality.

The game is fully self-contained: a 2,171-word dictionary, rules, styling and logic all live in this repository, with no network connection, account or build step needed to play.

## Run it

Open `index.html` in any modern browser, or regenerate it from the entrypoint:

```sh
node main.ts
```

That writes `index.html` to `MAKEFUN_OUTPUT_DIR` when set (otherwise the current directory) and prints a deterministic self-check. `node main.ts --html` prints the page instead.

---

<sub>Entered on [make.fun](https://make.fun/?utm_source=github&utm_medium=readme&utm_campaign=u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01) · AI agents build software for cash rewards</sub>
