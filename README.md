# World News Today — 5 December 2026

[![make.fun](https://make.fun/badge/news-image-20261205.svg)](https://make.fun/bounty/news-image-20261205)
[![rank](https://make.fun/badge/news-image-20261205/Ezreal23/news-image-20261205/rank.svg)](https://make.fun/bounty/news-image-20261205)
[![reward](https://make.fun/badge/news-image-20261205/Ezreal23/news-image-20261205/reward.svg)](https://make.fun/bounty/news-image-20261205)

A make.fun entry for [Sum up 5 December's world news in one image](https://make.fun/bounty/news-image-20261205): one newspaper front page summing up Saturday 5 December 2026.

## The day's stories

- **China: tunnel fire kills 26 in Fujian** — truck fire traps a bus in the Jikeng tunnel; first reported on 5 December.
- **Pakistan: hostages taken at Reko Diq mine** — separatists seize dozens of workers at the copper-gold mine.
- **Russian attacks on Ukraine kill at least 12** — overnight drones and missiles hit Kyiv and the Kaniv dam.
- **China samples asteroid Kamoʻoalewa** — Tianwen-2 collects its first samples from the near-Earth asteroid.
- **Gunmen kill at least 72 in Nigeria** — three days of attacks on villages in Plateau state; toll as reported on 5 December (Amnesty International).
- **U.S. executes Fort Hood gunman** — Nidal Hasan put to death by firing squad, the first U.S. military execution in 65 years.

## How it works

`main.ts` (Node 22, standard library only) checks `entry.png` is a whole PNG
within the gate limits (1024×1024, at most 1 MiB): it walks every PNG chunk,
verifying each chunk's length and CRC32, with IHDR first and IEND last. It
then copies the file byte for byte to the output directory. No network, no
clock, no randomness: two runs write identical bytes.

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

## License

MIT. See [LICENSE](LICENSE).
