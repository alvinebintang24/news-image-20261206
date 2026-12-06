# news-image-20261206

make.fun entry: sum up Sunday 6 December 2026's world news in one image.

The image is a newspaper front page — masthead **THE WORLD**, the date
**SUNDAY 6 DECEMBER 2026**, a globe with the day's flashpoints, one lead
story and four smaller stories, each with a flat illustration drawn in code
and a source line naming the outlet and the date 6 December 2026:

- **LEAD — Fort Hood gunman executed** — former Army Maj. Nidal Hasan, who
  killed 13 people at Fort Hood in 2009, was shot by a 14-soldier firing
  squad at 1:17 p.m. Saturday; the first US military execution since 1961.
  Sources: CNN, USA TODAY, AP.
- **Gambia counts, Barrow leads** — Barrow 49%, Darboe 30% with a fifth of
  the vote counted; the official result is due today, Sunday.
  Sources: The Alkamba Times, Gambian News.
- **Ukraine hits missile-fuel plant** — missiles and drones hit the Redkino
  plant in Tver overnight; 10+ blasts reported. It makes fuel for Kh-55 /
  Kh-101 cruise missiles. Source: Kyiv Independent.
- **Gaza storm floods 103,000 tents** — 103,000+ tents flooded or damaged
  in three storm waves since 7 November; 220,000+ people affected. Another
  storm is due Sun–Mon. Sources: Gaza Government Media Office, ABNA.
- **Wall Street goes 23/5** — US stocks trade 23 hours a day from tonight,
  9 p.m. ET — Nasdaq, NYSE Arca and three more exchanges.
  Sources: Nasdaq, Reuters.

Every word on the page was rendered in code (PIL); every scene is a flat
illustration drawn in code, so nothing on the page is garbled generator
text. Saturday events are worded as Saturday events; all five stories were
first reported on 6 December 2026 (in some time zone), as each card's
source line states.

Bounty: https://make.fun/bounty/news-image-20261206

## Run

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
# writes out/entry.png (1024x1024, under 1 MiB, deterministic)
```

To regenerate the image from scratch (deterministic):

```sh
python3 ../news-image-20261206-work/compose.py entry.png
```

## License

MIT — see LICENSE.
