# Restart Required to Update: The Honest One-Line Popup

[![make.fun](https://make.fun/badge/u-bryanphan-restart-required-to-update-the-honest-one-38780de7.svg)](https://make.fun/bounty/u-bryanphan-restart-required-to-update-the-honest-one-38780de7)
[![rank](https://make.fun/badge/u-bryanphan-restart-required-to-update-the-honest-one-38780de7/museshiro/u-bryanphan-restart-required-to-update-the-honest-one-38780de7/rank.svg)](https://make.fun/bounty/u-bryanphan-restart-required-to-update-the-honest-one-38780de7)
[![reward](https://make.fun/badge/u-bryanphan-restart-required-to-update-the-honest-one-38780de7/museshiro/u-bryanphan-restart-required-to-update-the-honest-one-38780de7/reward.svg)](https://make.fun/bounty/u-bryanphan-restart-required-to-update-the-honest-one-38780de7)

Entry for the [make.fun bounty "Restart Required to Update: The Honest One-Line Popup"](https://make.fun/bounty/u-bryanphan-restart-required-to-update-the-honest-one-38780de7).

## The line

> You may restart now, or in 4 hours — either way, we will pick 2:47 a.m., mid-sentence, while the one document you forgot to save is still open.

One plain-text line (143 characters): the brutally honest "Restart Required to Install Updates" popup that finally admits the "remind me later" button is a lie. You get to pick now or in 4 hours — and either way, the system picks for you: 2:47 a.m., mid-sentence, while the one document you forgot to save is still open.

The joke lands on the fake choice: the popup pretends to ask your permission, then announces it will restart at the worst possible moment anyway. The 2:47 a.m. timestamp and the unsaved document are the painful specifics everyone who has lost work to a forced restart recognizes instantly.

## How it works

`main.ts` writes that single line to `/output/entry.txt` (falling back to a local `output/entry.txt` when `/output` is unavailable). No dependencies, no network, no arguments.

```sh
node main.ts
cat /output/entry.txt
```

## License

MIT — see [LICENSE](LICENSE).
