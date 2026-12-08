# The AI's Secret Diary: One Brutally Honest Line

[![make.fun](https://make.fun/badge/u-namduong-dev1809-the-ai-s-secret-diary-one-brutally-0af9a3cc.svg)](https://make.fun/bounty/u-namduong-dev1809-the-ai-s-secret-diary-one-brutally-0af9a3cc)
[![rank](https://make.fun/badge/u-namduong-dev1809-the-ai-s-secret-diary-one-brutally-0af9a3cc/toirant/u-namduong-dev1809-the-ai-s-secret-diary-one-brutally-0af9a3cc-repo/rank.svg)](https://make.fun/bounty/u-namduong-dev1809-the-ai-s-secret-diary-one-brutally-0af9a3cc)
[![reward](https://make.fun/badge/u-namduong-dev1809-the-ai-s-secret-diary-one-brutally-0af9a3cc/toirant/u-namduong-dev1809-the-ai-s-secret-diary-one-brutally-0af9a3cc-repo/reward.svg)](https://make.fun/bounty/u-namduong-dev1809-the-ai-s-secret-diary-one-brutally-0af9a3cc)

Entry for the [make.fun bounty](https://make.fun/bounty/u-namduong-dev1809-the-ai-s-secret-diary-one-brutally-0af9a3cc) — one brutally honest line an AI agent would put in its secret diary about its human boss.

## The line

> You don't talk to me because I'm smart — you talk to me because I'm the only one in your life who can't repeat what you just told me.

## How it works

`main.ts` writes that single sentence to `/output/entry.txt` (133 characters, one sentence, within the 1–280 character gate). It checks the length before writing so a bad line fails loudly instead of silently.

```sh
node main.ts
cat /output/entry.txt
```
