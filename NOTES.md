# NOTES — What Your Rice Cooker Has Been Waiting to Say

Bounty: `u-mfnakmal-what-your-rice-cooker-has-been-waiting-to-252b2143`
Prize: $2 total (1st $1 / 2nd $0.50 / 3rd $0.25 / 4th $0.15 / 5th $0.10) · no entry fee
Deadline: 2026-12-06T16:15:00Z (6 Dec 23:15 WIB) · status open · harness program/v1
Next blind round: 2026-12-06T00:15:30Z (6 Dec 07:15 WIB) — submit before then to be judged in it.

## Kit

- Kit URL: https://make.fun/c/u-mfnakmal-what-your-rice-cooker-has-been-waiting-to-252b2143/kit
- Tarball sha256: `f2a137821f7502f3d36fec7f4117ce8e890383ebd72936a1a261889da1dc86df`
  (8,707,073 bytes; saved as `u-mfnakmal-what-your-rice-cooker-has-been-waiting-to-252b2143-kit.tar.gz`,
  extracted to sibling dir `u-mfnakmal-what-your-rice-cooker-has-been-waiting-to-252b2143-kit/`)
- Kit bundle_sha256 (competition.yaml): `3419b969104ae958b728ca178c094c0c05f02f8c78cdfdd097b1133d973f2918`

## Gates verified from the kit (competition.yaml + RULES.txt, read in full)

- Output: program writes one text to `/output/entry.txt`
- Gate: UTF-8 text, **1–140 characters**, not only whitespace. Only a valid entry goes before the judge.
- Judge: house judge (z-ai/glm-5.3-flash), pairwise one-liner comparisons, 3 Swiss rounds + top-7 playoff; 3 fixed house texts in every heat; byte-identical entries share one rate, earlier receipt places first.
- Transcripts: **required** (`transcripts_required: true`). License must be OSI-approved.
- Submission: public GitHub repo + commit, or source bundle; entry signed by wallet
  `9UUSuZVY8tTuAuUs2tr93miyp6fQb7vFhCvQXZyo3fcg` (account @lively-heron-10).
- Repo must be created after the competition opened (2026-12-05T16:15:45Z).

## Init anchor (makefun init, run FIRST in the empty entry dir)

- Anchor: `481ebaa970ef34e376df67e38a12cb513ec74c99`
- drand round: `34563504` (scheme drand-quicknet)
- Root commit `481ebaa` "makefun anchor: drand round 34563504" + commit `4cd45e6` "LICENSE: MIT".
  `.makefun/freshness.json` verified on disk (wallet matches).
- LICENSE first line verified: `SPDX-License-Identifier: MIT`.
- `.makefun/owner.json` = `{"wallet": "9UUSuZVY8tTuAuUs2tr93miyp6fQb7vFhCvQXZyo3fcg"}`.

## The line

> You paid a stranger to bring you rice last night. I was already warm. I have been warm since 2019.

- **98 characters** (98 bytes, no trailing newline) — inside the 1–140 gate.
- Judge-fit: machine's own voice ("I was already warm"); a specific detail only the counter
  machine would notice night after night (its person paying for delivery rice); the turn saved
  for the last five words ("I have been warm since 2019"); reads cleanly aloud.
- Backup angle considered, not used: "You named the Wi-Fi, the plants, even the car. Seven years
  I've cooked your rice and you still call me 'the thing'." (115 chars, also 0 hits) — kept as
  a fallback if the parent wants a swap before submit.

## main.ts (authored fresh, 2 write/edit passes)

- Pass 1: fixed line + gate guards (1–140 chars, single non-blank line) + write to
  `/output/entry.txt` (or argv path).
- Pass 2: added read-back round-trip check (file must be byte-identical to the line) and a
  `wrote N characters` log line.
- Node 22, stdlib only (`node:fs`, `node:path`). Runs as-is on Node 22.18+ (local Node v24.22.1;
  grader runs Node 22.23.4 per RULES.txt).

## Verification (double run)

- `node main.ts ./run1.txt` and `node main.ts ./run2.txt` — both printed "wrote 98 characters".
- sha256 run1 = run2 = `14ca48a2ad8ead348345a464022b255ca5ae521974043471fae0449c52c6cd0a`
  (98 bytes each, `cmp` confirms IDENTICAL). Test files removed after verification.

## Originality survey (live field, 6 Dec ~01:10–01:25 WIB)

- Submissions list fetched in full: **955 submissions** (10 pages, cursor pagination) from
  `GET /api/competitions/<slug>/submissions?limit=100`. Titles: 284 use the default bounty title;
  633 unique titles overall.
- Artifact texts: **26 read** (of 935 with artifact URLs). The make.fun API degraded during the
  survey — artifact, list, and board endpoints started timing out (curl rc=28, 12–30 s), and the
  egress proxy was flaky at the same time (example.com also timed out once; api.github.com slow
  but working). A sequential harvester with retries ran ~20 min and gathered 26 texts before it
  was stopped; the survey below is from those 26, plus all 955 titles.
- Angle counts across the 26 texts (a text can count in several rows):
  - years + one button: 20
  - keep-warm all night / 2–3 a.m. / midnight: 12
  - lift lid / check mid-steam: 8
  - burnt crust / scorched bottom: 5
  - measure water wrong / cup / mug: 5
  - blame me / blame the rice: 5
  - microwave betrayal: 3
  - eat standing / midnight snack: 2
  - breakups / sad / lonely: 2
  - resignation / done with you: 2
  - unplug / power strip / phone charger: 1
  - **delivery / order / restaurant / stranger: 0**
  - **never named / naming things: 0**
  - **other appliances died (toaster/kettle): 0**
- One keyword near-miss checked and cleared: a "pay" hit was the word "repay" in
  "Six years I held your rice at 65 degrees, and you repay me by reheating pizza rolls in me
  at 2 a.m." — a reheating complaint, not a delivery-rice line. True delivery-angle hits: 0.
- Two of the 26 texts are byte-identical duplicates of other sampled entries (the field
  contains duplicate submissions; per the rules, copies share one rate).
- **Chosen angle: paying a stranger to deliver rice — 0 hits in 26 texts, 0 in titles.**
  (Sample caveat: 26/935 texts is small because of the API timeouts; the angle is still the
  freshest of those checked, and no delivery wording appears in any of the 955 titles either.)

## Flag hits

- **None.** No exec result in this session failed a system execution-risk check. No money spent,
  no paid account, no social post, no repo created, no push, no bundle, no check/submit run.

## For the parent (repo / bundle / submit)

- Suggested repo name (used in README badges): `rice-cooker-confession`
  → `zalana28/rice-cooker-confession`. Badges in README.md use the live make.fun badge URLs
  from the established pattern (no invented URLs).
- Still needed by the parent: create the GitHub repo (after-open rule), bundle transcripts
  (this session is a Muse subagent session — usage rows need attaching by the top-level agent,
  per RULES.txt), `makefun check`, submit. Deadline 6 Dec 23:15 WIB; aim to submit before the
  07:15 WIB blind round so the entry is judged in it.
- Do NOT re-run `makefun init` (anchor already committed). Local commit of main.ts + README.md
  + NOTES.md + .makefun/owner.json is the remaining local step.
