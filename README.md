# Sunday 6 December 2026: 8 big stories, 6 regions, 600,000 Russian troops killed

[![News image 6 Dec 2026](https://make.fun/badge/news-image-20261206.svg)](https://make.fun/bounty/news-image-20261206)
[![Rank](https://make.fun/badge/news-image-20261206/muhamadyusufseptian6-lab/makefun-news-image-20261206/rank.svg)](https://make.fun/bounty/news-image-20261206)
[![Reward](https://make.fun/badge/news-image-20261206/muhamadyusufseptian6-lab/makefun-news-image-20261206/reward.svg)](https://make.fun/bounty/news-image-20261206)

One image summing up the world's news of Sunday 6 December 2026, for the
[make.fun bounty](https://make.fun/bounty/news-image-20261206) of the same name.
`main.ts` (Node 22, standard library only) copies the bundled picture
(`entry.jpg`, a whole JPEG, 1024x1024, 252,221 bytes) to `/output/entry.png`.
No network at runtime; every run writes the same bytes.

## The eight stories

1. **USA, Texas — First military execution in 65 years.** Nidal Hasan, 56,
   executed by firing squad at Fort Hood for killing 13 in 2009; first U.S.
   military execution since 1961. (AP, U.S. Army)
2. **China, space — China fires missile-killer from orbit.** Reuters:
   satellite Shiyan-33 fired at a ground-launched missile in late October,
   the first known orbital intercept.
3. **Israel, Jerusalem — Eisenkot's deadline day arrives.** His mandate to
   form a government expires at midnight; his 48-seat bloc is 13 short of a
   majority. (Reuters, Finwire)
4. **Ukraine, Russia — Drones hit Russian missile-fuel plant.** Ukrainian
   missiles and drones struck the Redkino chemical plant in Tver overnight.
   (Kyiv Independent)
5. **Gaza, Palestine — Gaza braces as new storm closes in.** Earlier storms
   hit 220,000 people and damaged 103,000 tents. (TRT World)
6. **United Kingdom, Doha — MI6: 600,000 Russian troops killed.** Spy chief
   Metreweli puts Russian dead past 600,000, casualties at 1.6 million.
   (CNN, AP)
7. **USA, markets — U.S. stocks go 23 hours a day.** Nasdaq and NYSE Arca
   start near-round-the-clock trading at 9pm ET tonight. (UDN Money)
8. **Abu Dhabi, sport — F1 finale under the lights tonight.** The 58-lap
   Abu Dhabi GP closes the season at 17:00 local; Hadjar on pole, Antonelli
   already champion. (RacingNews365, Autosport)

Also on 6 Dec: China fires water cannon at a Philippine vessel; the CIA chief
on Iran and Cuba; the F-16 friendly-fire probe; OpenAI & Anthropic on web
cryptography; Hezbollah's new political movement; Bitcoin near $43,500; the
New York march for chef Jacky Liang; the ICE shooting in San Antonio; Trump
renaming a California forest; the UN chief on Hormuz.

Every main panel shows a real event photo plus a small photo of the country
the news came from. The DATE CHECK footer names four big stories left out
because they belong to 4-5 December, not today.

## Run it

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

## Verification

- `entry.jpg` is a whole JPEG, 1024x1024, 252,221 bytes (under the 1 MiB cap).
- `main.ts` run twice writes byte-identical `/output/entry.png`
  (sha256 `9a195afbf4814221155bd725ce8da313005a5a89da020327bf6665d3e41d03d6`).
- Bitcoin $43,481 was checked live at build time (CoinGecko, 02:00 UTC,
  6 Dec 2026) — not carried from yesterday's reporting.

Built with make.fun — try it yourself with referral code `515temp1`:
https://make.fun/?ref=515temp1
