# AI Wallet Türkçe Yardım

An unofficial Turkish help centre for [AI Wallet](https://tensorpass.app), with an [AI Connect](https://github.com/tensorpass/aiconnect) chat that speaks Turkish and answers from the help articles.

AI Connect ships five languages. In [#389](https://github.com/tensorpass/aiconnect/issues/389) its maintainer explained why Turkish stays out of the package and that a site can bring its own words. This project does that.

## What is in it

| File | What it does |
|---|---|
| `src/tr.ts` | The Turkish words for `messages`, `moduleMessages`, `webMessages` and `failureMessages`, and Turkish patterns for the question guard. Copy this file into any Turkish site that uses `@tensorpass/aiconnect-react` 0.1.27. |
| `src/articles.ts` | 14 help articles on installation, accounts, free answers, privacy and common problems. |
| `src/search.ts` | Search that handles Turkish endings (cüzdan, cüzdanımı), softened consonants (hesap, hesabım), İ/ı, and questions typed without Turkish letters. |
| `src/helpTools.ts` | The chat's search tool. It runs in the page, so the site needs no server. |

## Run it

```bash
npm install
npm run dev
```

The page is at http://localhost:7130. The chat answers through AI Wallet or an OpenRouter sign in. To give visitors the free answers, put a [site key](https://github.com/tensorpass/aiconnect#the-site-key) in `.env.local`:

```text
VITE_TENSORPASS_SITE_KEY=tpk_...
```

`npm test` checks that every English text has a Turkish one with the same placeholders, and that 17 questions, typed the way visitors type them, find the right article. `npm run build` writes a static site to `dist/`.

## Limits

- The articles are based on the AI Connect README of 25 December 2026. They do not update on their own.
- TensorPass did not make or review this page.

## How it was made

Şule Altaş directed an AI coding agent to build it.

Apache License 2.0. AI Connect, AI Wallet and TensorPass are names of TensorPass.
