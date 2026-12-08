---
title: Scotland's injuries are growing older — an interactive data story
description: Over the past decade Scotland's injury admissions stayed flat, but the people behind them aged sharply. An interactive visualisation built on Public Health Scotland open data, entered in The Data Lab Community Data Visualisation Competition 2026/27.
pubDate: 2026-12-08
---

> This is an interactive data story built for **The Data Lab Community Data Visualisation Competition 2026/27** ("Telling Scotland's health story"), using Public Health Scotland open data. The full interactive version is linked below; all code is reproducible and included with the competition entry.

[Open the interactive visualisation →](/blog/scotviz/)

![Scotland's injuries are growing older — poster](./2026-12-08-scotland-injuries-older.assets/poster_light.png)

## In one sentence

Over the past decade, injury hospital admissions in Scotland were almost flat overall, but who gets injured flipped: admissions for children (0–14) fell about a quarter, while the 75+ share of all admissions rose from 32% to nearly 38%, and deaths from falls climbed 47%.

## The story

When people talk about an ageing population, they usually look at pensions and care beds. But injury data carries a more concrete signal: **the patients in hospital trauma units are getting older.** This piece uses a set of charts aimed at ordinary readers to make that structural shift clear — not to dramatise it, but so that decision-makers can see where resources should go.

## Chart 1 — A diverging decade

![A diverging decade](./2026-12-08-scotland-injuries-older.assets/fig1_indexed.png)

Indexing both age groups to 2016/17 = 100 on a single axis, children (0–14) fall steadily to 77 — about a quarter down — while people aged 65+ rise to 118. Same country, opposite directions. A single axis, no dual scale, so the two changes are genuinely comparable.

## Chart 2 — The 75+ share of every admission

![The 75+ share](./2026-12-08-scotland-injuries-older.assets/fig2_share.png)

The 75+ share of every injury admission rose from 32.3% to 37.7%. Older adults now account for more than one in three injury hospital stays.

## Chart 3 — Deaths from falls are climbing

![Deaths from falls](./2026-12-08-scotland-injuries-older.assets/fig3_falls.png)

The hardest number: deaths from falls rose from 878 in 2016 to 1,245 in 2025 — up 47%, or 367 more deaths a year.

## Chart 4 — The oldest burden sits in rural health boards

![Oldest burden by health board](./2026-12-08-scotland-injuries-older.assets/fig4_boards.png)

The oldest burden is rural: Orkney, Shetland and the Western Isles run 59–61% of admissions aged 65+, the highest in the country.

## Method

The work uses Public Health Scotland's open *Unintentional Injuries* dataset (UK Open Government Licence v3.0): hospital admissions for 2016/17–2025/26 and deaths for 2016–2025, broken down by age, sex, location, injury type and health board. National totals use the `HBR = S92000003` (Scotland) row so figures aren't double-counted; other dimensions are fixed to "All" when isolating one. Age bands are aggregated (0–14 from the 0–4/5–9/10–14 bands; 65+ from 65–74/75+), and series are indexed to 2016/17 = 100 to compare across groups on a single axis.

Extraction used Python and pandas; the static views and poster used Matplotlib; the interactive page uses hand-written SVG and vanilla JavaScript, so the HTML file opens offline with no dependencies. Every number is computed from the published data and the code is included, so the findings are fully reproducible.

The piece is careful not to over-claim: the falling child admissions and rising 65+ burden are described as a compositional shift, not as evidence about any single policy. Published age bands are aggregated, and the latest financial years may be provisional. Direct end-point labels and a data-table view let readers check every figure.

## Data & credits

Data: Public Health Scotland — Unintentional Injuries (open data), UK Open Government Licence v3.0. Author: Haode Zhao. Licence: CC BY 4.0. AI assistance (code scaffolding, chart-drafting iterations and copy-editing) is disclosed; data selection, analysis, the narrative and the design decisions are the author's.
