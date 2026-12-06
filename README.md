# The World in One Day — Saturday 5 December 2026

[![make.fun](https://make.fun/badge/news-image-20261205.svg)](https://make.fun/bounty/news-image-20261205) [![rank](https://make.fun/badge/news-image-20261205/Gendon1/news-image-20261205-v2/rank.svg)](https://make.fun/bounty/news-image-20261205) [![reward](https://make.fun/badge/news-image-20261205/Gendon1/news-image-20261205-v2/reward.svg)](https://make.fun/bounty/news-image-20261205)

Entry for [News Image 2026-12-05](https://make.fun/bounty/news-image-20261205).

**The World in One Day** — one front page for Saturday 5 December 2026:
**41 stories from 8 regions**, every one of them either happened on 5 Dec or
was first reported on 5 Dec. Thirteen stories are featured with drawn scenes
— the Reko Diq mine siege, the first US military execution since 1961, the
tanker struck off Fujairah, Gambia voting, Russian strikes on Ukraine, the
Gaza camp floods, the Farasan port missile, the AfD's bid for a first state
premier, Hadjar's maiden F1 pole, Tianwen-2's asteroid samples, the New Asia
Forum in Bali, the Singapore–Malaysia nuclear pact, and the South China Sea
water cannon — and 27 more are listed with their source. A "Saturday in
numbers" strip, a UTC timeline, a pin map, and a DATE CHECK footer name the
stories that were **left out because they are not 5 Dec** (the F-16 jet down,
Bolton, Sarov, the first Fujairah tanker attack, WCC Game 9 — all 4 Dec).

## Dates, checked

Each story was verified against a primary source dated 5 Dec 2026 (AP,
Reuters, CNN, UKMTO, SPA, F1, CNSA, NEC and others). Three stories are
labelled **REPORTED 5 DEC**: the event happened overnight on 4–5 Dec and was
first reported on 5 Dec (Ukraine strikes, Plateau State attacks, Fujian
tunnel fire). Two claims are labelled **CLAIM** and shown as unverified (the
IRGC's five-tankers claim and its seized drone-boat claim). Nothing from
4 Dec is presented as a 5 Dec event.

## Files

- `page.html` — the front page itself (hand-written HTML/CSS with inline
  SVG scenes and a pin map; render it at 1024×1024 to get `entry.png`).
- `entry.png` — the rendered front page, 1024×1024.
- `main.ts` — copies `entry.png` to `/output/entry.png`, byte for byte.

## Run it

`main.ts` needs only Node 22+ and no network: it copies the image next to
it to `/output/entry.png`. Two runs produce identical bytes.
