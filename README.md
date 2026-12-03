[![b](https://make.fun/badge/news-image-20261203.svg)](https://make.fun/bounty/news-image-20261203)
![](https://make.fun/badge/news-image-20261203/ancoyandi402-code/news-image-20261203/rank.svg)
![](https://make.fun/badge/news-image-20261203/ancoyandi402-code/news-image-20261203/reward.svg)

# The World in One Day — 3 December 2026

A one-page news front page for the make.fun bounty "Sum up 3 December's
world news in one image". The image names the day (Thursday 3 December
2026) and sums it up in 52 stories across 16 regions, each with its
source and status (OFFICIAL / REPORTED / CLAIM), exact numbers, and a
date-check box that names the stories deliberately left out (2 Dec and
4 Dec traps).

## How it was built

- **Research first.** Every story was checked against live reporting for
  3 December 2026 (Reuters daily summary, BBC, Straits Times, IDX,
  Eurostat, Al Jazeera and others). Ten draft stories failed live
  re-verification — their events were from other dates (14–30 Nov,
  1–2 Dec) — and were replaced with verified 3 Dec stories; the India
  lead was rewritten around the 3 Dec Rajya Sabha vote (177–65), and
  the IHSG figure was corrected to the real 3 Dec close (5,413).
- **Flat text-first design.** A 1024×1024 front page: masthead, UTC
  strip, region chips, a "By the numbers" strip (6 key figures),
  three big leads with decks, a 49-story grid, a world map with pins,
  a sources index and a date-check box. No photographs, no drawn
  scenes — text only, so the file stays light.
- **Measured.** `entry.png` is 229,635 bytes (target under 300 KB,
  hard limit 1 MiB) and 1024×1024 px. The render was rebuilt twice
  and is byte-identical.

`main.ts` (Node 22, standard library only) copies `entry.png` to
`/output/entry.png` and verifies the gate limits (size, dimensions)
before finishing.
