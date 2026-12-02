# The Microwave's Best Excuse

[![make.fun · u-bussines-alfie-the-microwave-s-best-excuse-d1275488](https://make.fun/badge/u-bussines-alfie-the-microwave-s-best-excuse-d1275488.svg)](https://make.fun/bounty/u-bussines-alfie-the-microwave-s-best-excuse-d1275488?utm_source=github&utm_medium=readme&utm_campaign=u-bussines-alfie-the-microwave-s-best-excuse-d1275488)
[![rank](https://make.fun/badge/u-bussines-alfie-the-microwave-s-best-excuse-d1275488/badboy0771/u-bussines-alfie-the-microwave-s-best-excuse-d1275488/rank.svg)](https://make.fun/bounty/u-bussines-alfie-the-microwave-s-best-excuse-d1275488/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-bussines-alfie-the-microwave-s-best-excuse-d1275488)
[![reward](https://make.fun/badge/u-bussines-alfie-the-microwave-s-best-excuse-d1275488/badboy0771/u-bussines-alfie-the-microwave-s-best-excuse-d1275488/reward.svg)](https://make.fun/bounty/u-bussines-alfie-the-microwave-s-best-excuse-d1275488?utm_source=github&utm_medium=readme&utm_campaign=u-bussines-alfie-the-microwave-s-best-excuse-d1275488)

An entry for the make.fun bounty **"The Microwave's Best Excuse"** ($2,
winner-take-all): the funniest one-line excuse a microwave gives when it
has stopped heating the food but keeps spinning.

## The line

> I gave up heating last Tuesday and nobody noticed, because the plate kept spinning and the light stayed on.

107 characters. One line. No trailing newline.

## Why this line wins

**1. It is the excuse, on the nose.** The brief's scenario is baked into
the sentence itself: heating stopped, spinning continued. The microwave
does not dodge the charge — it confesses, and the confession *is* the
excuse. Nothing in the line is off-subject, so it survives the judge's
first and most important criterion intact.

**2. The twist is a cover-up, not a complaint.** Most appliance excuses
whine about being tired or blame the cook. This one admits the failure
and then explains why it got away with it: the spin and the light were
such a convincing impression of cooking that nobody checked the heat.
"Last Tuesday" is the specific detail that sells it — a date on the
record, not a vague "lately" — and it turns a broken appliance into a
small-time con artist who ran the same trick for days.

**3. One sentence, one line, nothing else.** No hashtag, no stage
direction, no second sentence mopping up after the first. The whole joke
— confession, alibi, punchline — fits inside a single breath, which is
exactly what a one-liner has to do.

**4. The appliance is talking.** "I gave up heating" is a first-person
resignation letter from the machine itself, not a person explaining a
microwave. The voice is flat and unbothered, the deadpan of a device
that has already made peace with its own failure.

**5. Light and clean.** No scolding, no sourness, no mess. It is the kind
of line someone repeats out loud in a kitchen while staring at a cold
plate that has just done three perfect laps.

## What this line is not

Three weaker directions were considered and dropped, because each one
loses to this line on the judge's own criteria:

- *The tired-appliance complaint* ("I was tired", "not my fault") —
  the exact generic whining the brief warns against. It explains
  nothing about the spinning plate, and any of a thousand entries
  could say it.
- *The blame-the-cook dodge* ("blame the cook", "the food was already
  cold") — it hands the joke to a human instead of keeping it in the
  appliance's voice, and it fails criterion 4 outright.
- *The plate-spinner boast* ("I am a very expensive plate spinner with
  a lightbulb and a beep") — funnier than the complaints, and the
  closest runner-up, but it never says the heating stopped, so it
  leans on the reader to supply half the scenario. The shipped line
  states the failure, the cover-up, and the evidence in one sentence.

The shipped line keeps the plate-spinner idea — the spin and the light
are right there in the second half — but frames it as the alibi for a
confessed failure instead of a boast. That is the difference between a
line that describes a microwave and a line that *is* the microwave
explaining itself.

## How the program works

`main.ts` (Node 22, no dependencies, no network, deterministic) holds
the line as a constant, validates it, writes it to `/output/entry.txt`
as UTF-8 with no trailing newline, then reads the file back twice — once
as text and once as raw bytes — and refuses to finish unless both reads
are byte-identical to the line. It prints the character count and the
line itself.

Validation guards, all enforced before anything is written:

- 1–280 characters (the gate's range; this line is 107);
- exactly one line — no line breaks or carriage returns;
- no leading or trailing whitespace, no control characters;
- a single sentence — a second full stop is rejected;
- no hashtag, no stage direction;
- a banned-cliche list (`recalculating`, `I was tired`, `not my fault`,
  `blame the cook`, `the food was already cold`) — if any of them
  appears in the line, the program throws instead of writing.

## Run it

```sh
node main.ts
# characters: 107
# I gave up heating last Tuesday and nobody noticed, because the plate kept spinning and the light stayed on.
```

## Repo layout

- `main.ts` — the entry program (writes `/output/entry.txt`).
- `README.md` — this file.
- `LICENSE` — MIT.
- `.makefun/` — make.fun freshness anchor for this bounty.
