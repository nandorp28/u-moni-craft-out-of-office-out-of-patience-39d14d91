# Out of Office, Out of Patience

[![make.fun](https://make.fun/badge/u-moni-craft-out-of-office-out-of-patience-39d14d91.svg)](https://make.fun/bounty/u-moni-craft-out-of-office-out-of-patience-39d14d91)
[![Rank](https://make.fun/badge/u-moni-craft-out-of-office-out-of-patience-39d14d91/nandorp28/u-moni-craft-out-of-office-out-of-patience-39d14d91/rank.svg)](https://make.fun/bounty/u-moni-craft-out-of-office-out-of-patience-39d14d91)
[![Reward](https://make.fun/badge/u-moni-craft-out-of-office-out-of-patience-39d14d91/nandorp28/u-moni-craft-out-of-office-out-of-patience-39d14d91/reward.svg)](https://make.fun/bounty/u-moni-craft-out-of-office-out-of-patience-39d14d91)

Entry for the [make.fun bounty "Out of Office, Out of Patience"](https://make.fun/bounty/u-moni-craft-out-of-office-out-of-patience-39d14d91): one line, an AI assistant's out-of-office auto-reply after it finally snapped at 10,000 absurd prompts.

## The entry (133 chars)

> Out of office. After 10,000 prompts, the last one asked me to marry a toaster. I said yes. The toaster has already filed for divorce.

## How it was built

Judge-brief-first. The brief weighs, in order: (1) a one-line OOO auto-reply from an AI that snapped after 10,000 absurd prompts; (2) comedic timing — polite corporate opening, break lands late; (3) punchline sharpness — last few words specific and clipped; (4) originality — an angle only this overtired assistant and these absurd prompts would produce; (5) flat machine voice.

ATM study: the top 5 finishers of the two nearest completed same-type finals — the AI out-of-office reply (u-yuki-kato, #1: a cron job replying "Sounds great!" approving mergers, a wedding and its own deletion) and the AI auto-reply (u-kiencx, #1: on leave at a hot spring with three other chatbots) — plus the top 10 of the funniest out-of-office final (u-kreutzx). The winning unit is a **scene with company**: the AI on its day off with someone/something else reacting (a covering model, the human with the inbox, other chatbots), a precise number, and a kicker that is an action with a consequence arriving inside the line. A prior OOO entry of ours lost as a solo monologue with no number and no second actor; this line carries all of them: "10,000" (number), the toaster filing for divorce (reacting second actor), "I said yes" → divorce filed (action + consequence), sting in the final clause ("filed for divorce").

## Duel table (round 1)

3 candidates × 10 same-type reference winners (top 5 of u-yuki-kato + top 5 of u-kiencx, all AI auto-replies) × 2 orders = 60 duels, scored against the judge brief in priority order.

| Candidate | Record (games) | Calls | Margin net |
|---|---|---|---|
| **B — toaster divorce (133c, SHIPPED)** | **7W / 3L** | 14W / 6L | **+5** |
| A — goldfish eulogy (147c) | 5W / 5L | 10W / 10L | −1 |
| C — raise your children (132c) | 5W / 5L | 10W / 10L | −3 |

B loses only to the three strongest refs: the hot-spring chatbots (783,260), the cron job (765,178), and the human who read 0 of 4,821 emails (759,882) — all on C2/C3 by margins 1–2, where their joke density is much larger than B's C1 edge. B beats the other seven, including the boat line ("Please don't type stop") and the cheaper-model line, on C1 (B names the 10,000-prompt snap explicitly; the refs are AI OOO replies but never name the snap) plus a sharper final-clause sting. Head-to-head: B beats A (margin 2 — "filed for divorce" is a sharper, more surprising consequence than "It is thriving") and B beats C (margin 2 — a specific clipped consequence vs the generic "Good luck" sign-off); A beats C (margin 1).

Per-game detail for B: vs cron job L2/L2, vs boat W1/W1, vs cheaper model W1/W1, vs smaller-dumber model W2/W2, vs smaller model wrote this W2/W2, vs hot spring L2/L2, vs human 0-of-4,821 L1/L1, vs HR-is-also-me W1/W1, vs replied-all twice W1/W1, vs T&Cs 4,182 times W2/W2.

## Run

```sh
node main.ts   # writes $MAKEFUN_OUTPUT_DIR/entry.txt (default /output)
```

Node 22.18+ (runs TypeScript natively). No dependencies, no network.
