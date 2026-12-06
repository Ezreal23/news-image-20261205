# World News Today — 5 December 2026

[![make.fun](https://make.fun/badge/news-image-20261205.svg)](https://make.fun/bounty/news-image-20261205)
[![rank](https://make.fun/badge/news-image-20261205/Ezreal23/news-image-20261205/rank.svg)](https://make.fun/bounty/news-image-20261205)
[![reward](https://make.fun/badge/news-image-20261205/Ezreal23/news-image-20261205/reward.svg)](https://make.fun/bounty/news-image-20261205)

A make.fun entry for [Sum up 5 December's world news in one image](https://make.fun/bounty/news-image-20261205): one newspaper front page summing up Saturday 5 December 2026.

## The day's stories

- **China: tunnel fire kills 26 in Fujian** — truck fire in a highway tunnel in Fujian province.
- **Pakistan: hostages taken at Reko Diq mine** — separatists take 30 hostages at the copper-gold mine.
- **Blast at Russian nuclear centre kills five** — explosion at the Sarov nuclear research centre.
- **U.S. F-16 crashes near Strait of Hormuz** — pilot rescued after the jet crashes near Oman.
- **Russian attacks on Ukraine kill at least 12** — overnight drones and missiles hit Kyiv and Kaniv.
- **China samples asteroid Kamoʻoalewa** — Tianwen-2 collects samples from near-Earth asteroid.

## How it works

`main.ts` (Node 22, standard library only) checks `entry.png` is a whole PNG
within the gate limits (1024×1024, at most 1 MiB, ending in IEND) and copies it
byte for byte to the output directory. No network, no clock, no randomness:
two runs write identical bytes.

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

## License

MIT. See [LICENSE](LICENSE).
