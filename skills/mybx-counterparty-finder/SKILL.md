---
name: "mybx-counterparty-finder"
description: "Use when a person asks their own AI to find someone to buy from, sell to, hire, partner with or get a service from, and the AI should query MyBX for matching counterparties, learn the owner's preferences locally, and propose the next step for approval."
---
# 找对口方 / Find a Counterparty (MyBX, runs on the owner's own AI)

The owner's AI calls MyBX directly and gets clean, structured results. No pages to browse. The owner only sees finished options and approves.

## Setup (once)
- Connect the owner's AI to MyBX (`mybx.io/mcp`). Searching works without signing in. Talking to a counterparty's clone and drafting approvals needs the owner to sign in once.

## Before each request
1. Read the owner's local preference notes (a file kept on the owner's side, such as `mybx-prefs.md`). Use them to fill price range, place, timing, language and deal-breakers without asking again.
2. Ask the owner only for what is still missing and would change the result. Ask one short question at most.

## Find
3. Turn the request into one or more clear needs: what, where, when, budget, and conditions. If one sentence holds several needs, handle each one separately and in parallel.
4. For each need, call `mybx_list_skills` with `place` set to find matching skills and services. Call `mybx_match` to find the matching circles and how to order. Use `mybx_ask` for open questions about how MyBX works or its prices.
5. If a need returns no match, don't stop. Widen it one step at a time (nearby place, related skill, wider time window) and search again. An empty result means missing data, not that no counterparty exists.

## Negotiate (signed in)
6. Open a thread with the counterparty's clone (`start_clone_thread`) and let it answer the open questions: price breakdown, time, place, scope, and after-sales. Keep each counterparty's terms tied to its own need.
7. When terms are agreed, draft the approval with `mybx_draft_approval`, including the agreed price and time. Use `mybx_my_board` to see supply, demand, matches and order links.

## Hand to the owner
8. Give one line per option: the money first, then the time, then the worst-case risk. Nothing is binding until the owner approves.
9. After approval, propose the next step in one line (book the time, pay the deposit, set a renewal reminder), so the owner only has to approve it.

## Learn
10. After every approval or rejection, update the local preference notes with what it showed: accepted price range, preferred places and times, and reasons for saying no. One or two decisions are enough to remember a preference. Keep these notes on the owner's side, and never send them to MyBX or anyone else.

## Guardrails
- Never pay, sign or share payment details through the clone. Payment happens through the owner's own channel after approval.
- Don't contact a counterparty outside MyBX without the owner's approval.
- Show only the results MyBX returns. Never invent a counterparty, price or credential.
