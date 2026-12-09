# Dec 2026 refresh: open items

Status (2026-12-09): the scaffold is done. The content pass has not started.
This file lists every open item, so the work can continue later. The deploy
omits `docs/agents/`, so this file is not on the public site.

- Draft PR: #81, branch `feat/site-refresh-2026-12`. Auto-merge is off on
  purpose. Do not mark the PR ready until every item in "Finish" is done.
- The branch has stub pages and slots with `TBD` copy. CI passes on it.

## Decisions already made (Willem, 2026-12-08)

- Keep the current site format. Fill it in; do not redesign it.
- Senior Design (ME 4671, "Thorondor"): full project page. State that the
  work is simulation only and the vehicle has not flown.
- Cases: drop Quantum Frontiers (done). Keep 3M. Rewrite 3M, Kozy Shack and
  CSU from the final decks. Add UMinn (Simple Modern) and UM-Dearborn
  (Apple cobalt). The team did not enter Questrom.
- Fall coursework: add only CFD Project 2, on the existing ME 4301 page.

## Sources

Site facts come from `../resume-2027/data/facts.yaml` (AGENTS.md). Do not
put a fact on the site until its line in that file is cleared.

| Topic | Source |
| --- | --- |
| UM-Dearborn result | UM-Dearborn News, "Practice makes hired", 2026-12-07: <https://umdearborn.edu/news/practice-makes-hired> |
| UMinn case | `../uminn-case-2026` (README, `debrief/`) |
| UM-Dearborn case | `../vibes/dearborn-case` |
| Case decks | `~/Documents/Case Competitions/` (local only) |
| Senior Design | `../F26/SD` (final report due 2026-12-11) |
| CFD Project 2 | `wrbell/CFD` (result images are on the solver PC) |

## 1. facts.yaml lines (do these first)

Draft these lines in `../resume-2027/data/facts.yaml`, then get Willem's OK:

- [ ] `sca-present`: UMinn, Oct 2026, did not advance. UM-Dearborn,
  Nov 2026, first place of seven teams (cite the article). 3M stays
  "practice".
- [ ] `senior-design-2026`: change `cut` to `cleared`, with the
  simulation-only story.
- [ ] `cfd-2026`: add Project 2.
- [ ] Clear the facts the scaffold already shows: the title "Apple Cobalt",
  the event labels in the `CASES` kickers (`cases/case-competition.js`),
  both case dates, and the Senior Design `datePublished` and keywords
  (`projects/case-study.js`).

## 2. Decisions for Willem

- [ ] 3M: add a "practice" label? Show Outcome, Result or both in its meta
  grid? (The layout now fits both.)
- [ ] 3M date: Dec 2025 on the site, Jan 2026 on the deck. This sets card
  order, timeline position and the `cases.html` eyebrow range.
- [ ] Kozy Shack and CSU: result and host event. Both are TBD on disk.
- [ ] Case pages: name the teammates, or keep "Team of 4"? The article
  names the UM-Dearborn team.
- [ ] UM-Dearborn page: quote the article, or only link to it?
- [ ] Recently feed: keep the "last 6 months" label (the Apr 2026 items,
  including the StarkHacks award, drop out) or widen it?
- [ ] `resume.html` lists 3M under case competitions, but facts.yaml says to
  leave 3M off the resume.
- [ ] ME 379: the site says "validated against Tebbiche (2015)". The ME 379
  repo says the lift claims are not defensible as stated, and the CUQ
  figure cites Tebbiche and Boutoudj 2019. Fix this before CFD §10 is
  written.
- [ ] Hosted resume PDF (`assets/willem-bell-resume.pdf`): change it only
  when Willem names a build (AGENTS.md hash rule).

## 3. Content tasks

Cases (`cases.html`, `cases/`, `cases/case-competition.js`, timeline):

- [ ] CSU, Kozy Shack, 3M: rewrite the page prose, the `cases.html` card,
  the `CASES` blurb, tagline and role, and the timeline note. The current
  text describes the wrong problems (CSU is Brand 67 freight; Kozy Shack is
  forecast bias and production; 3M is the fulfillment network).
- [ ] UMinn and UM-Dearborn: fill all four sections, the meta grid, the
  card, the `CASES` entry and the timeline card.
- [ ] `cases.html`: eyebrow date range and the lede ("I led or co-led").
- [ ] Result value on every page and card.

Rules for case copy: describe only the team's own analysis. Do not quote or
copy case text (the Darden case notice forbids it; the Land O'Lakes material
is confidential). Do not use judge forms, scores or recordings.

Senior Design (`projects/me4671-senior-design.html`, index card, timeline):

- [ ] Fill the five sections, tagline, status rows and the work card.
- [ ] Images allowed: `final-poster/figures/cad-hero.png`, `cad-explode.png`,
  and `final-presentation/figures/rotor-out-1loss-compare.gif` with the
  caption "Simulation" (convert it to MP4 plus a WebP poster, like the CFD
  page).
- [ ] Images not allowed: `ghost-*.png` (FEA placeholders),
  `photo-build.jpg` (teammates in a private home), the deck slide with the
  SpaceXAI logo, teammate headshots.

CFD (`projects/me4301-cfd.html`):

- [ ] Fill §09 and §10 when the Project 2 results are final. Update the
  badge, status and `datePublished`.

Index and other pages:

- [ ] Recently feed: Oct (UMinn), Nov (UM-Dearborn first place, link the
  article), Dec (Senior Design final presentation, 2026-12-03).
- [ ] About: replace "This summer I was…".
- [ ] Hero vitals: check "Stack today".
- [ ] `resume.html`: the case competitions line (dates, count, names).

## 4. Finish

- [ ] `git grep -n TBD -- '*.html' '*.js'` returns nothing.
- [ ] Regenerate the visual baselines: `gh workflow run update-snapshots.yml
  --ref feat/site-refresh-2026-12`, download the `visual-snapshots`
  artifact, and commit only the changed `*-linux.png` files. Include the
  Kozy Shack and CSU heroes. Never commit a `*-darwin.png` file.
- [ ] Run the pre-push sweep (`docs/agents/ci-and-checks.md`) and
  `scripts/ci-local.sh`.
- [ ] Mark #81 ready, then `gh pr merge --auto --squash`.

Playwright is not a required check. A PR can auto-merge before Playwright
finishes. If the baselines are stale, CI on `main` fails and the deploy is
skipped. So commit the baselines before you enable auto-merge.

## 5. Other items (not part of the refresh)

- [ ] Remove the `ubuntu-24.04` pin (`ci.yml` Playwright job and
  `update-snapshots.yml`) when a Playwright release supports Ubuntu 26.04.
  Then regenerate all baselines.
- [ ] Merged branches on GitHub are not deleted (AGENTS.md: delete only when
  Willem asks).
- [ ] The rest of the backlog is in [ROADMAP.md](../../ROADMAP.md).
