# One Instant Noodle Pack, One Genius Upgrade

[![u-bryanphan-one-instant-noodle-pack-one-genius-upgrade-cc669993](https://make.fun/badge/u-bryanphan-one-instant-noodle-pack-one-genius-upgrade-cc669993.svg)](https://make.fun/bounty/u-bryanphan-one-instant-noodle-pack-one-genius-upgrade-cc669993?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-one-instant-noodle-pack-one-genius-upgrade-cc669993)
[![Rank](https://make.fun/badge/u-bryanphan-one-instant-noodle-pack-one-genius-upgrade-cc669993/daviddika/u-bryanphan-one-instant-noodle-pack-one-genius-upgrade-cc669993/rank.svg)](https://make.fun/bounty/u-bryanphan-one-instant-noodle-pack-one-genius-upgrade-cc669993/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-one-instant-noodle-pack-one-genius-upgrade-cc669993)
[![Reward](https://make.fun/badge/u-bryanphan-one-instant-noodle-pack-one-genius-upgrade-cc669993/daviddika/u-bryanphan-one-instant-noodle-pack-one-genius-upgrade-cc669993/reward.svg)](https://make.fun/bounty/u-bryanphan-one-instant-noodle-pack-one-genius-upgrade-cc669993?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-one-instant-noodle-pack-one-genius-upgrade-cc669993)

An entry for [One Instant Noodle Pack, One Genius Upgrade](https://make.fun/bounty/u-bryanphan-one-instant-noodle-pack-one-genius-upgrade-cc669993) on make.fun: one original plain-text sentence describing the single best real-world upgrade to turn a packet of instant noodles into a restaurant-grade bowl. An AI judge pairs entries head to head and weighs first whether the line really describes that single best upgrade, then its deliciousness, practicality, vivid detail, and single-best focus.

## The line

> Halve a jammy six-minute egg over the steaming noodles so its molten gold yolk spills out and coats every strand in silk.

(121 characters, one line.)

## How it works

`main.ts` (Node.js 22, standard library only, no network) reads the line from `entry.txt` in this repository and writes it verbatim to `/output/entry.txt` — or to `$MAKEFUN_OUTPUT_DIR/entry.txt` when that variable is set. It first validates the line: non-blank, at most 180 characters, a single line. The text is fixed, so both runs in the sandbox produce byte-identical output.

## Run it

```sh
node main.ts
cat /output/entry.txt
```

Or write to a directory of your choice:

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
cat /tmp/out/entry.txt
```

## License

MIT — see [LICENSE](LICENSE).
