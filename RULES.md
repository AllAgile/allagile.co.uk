# Site rules for allagile.co.uk

Read this before you change the site. This repository is public, so nothing in it may identify a client.

## Voice

- Write as the company: "we", "us" and "our".
- John Albrecht appears as lead consultant on the About page only, in his own section. Never "John Albrecht's company" or "led by John".
- Signed Insights articles stay in John's first person.
- British spelling. No em dashes. Vary the sentences. No lists of three for effect and no AI clichés.

## What we say about how we work

- No day rate anywhere on the site.
- No reply-time promises. Say "We aim to reply promptly."
- Use this wording for who we work with: "We work directly with organisations, through agencies, and with individuals through our public workshops. We bring in trusted associates when the work needs them."
- Do not name associates. There is no team page.

## Clients

- The organisations already named on the live site may stay named where they are: the "Trusted by" line on the home page and the "worked with" lists on About (agreed 12 and 13 Dec 2026). Add no new client name without John's yes on the card.
- Never tie a named client to a story or a piece of work. Stories describe the work by sector and year only.
- Formula 1 work is "Formula 1 companies" only: no team named.
- The regulated financial services client is never named anywhere. Call it "a major international financial services organisation" or "a regulated organisation". Nothing that could identify it either: no team, place, platform or regulator. The only size given is the tribe John coached there, "a tribe of about 300 people"; never give the size of the organisation itself. Its stories may give the year and "financial services".
- Name no person from a client.
- This applies to pages, alt text, file names, commit messages and pull requests.

## Credentials

- The coach wording is always "Certified coach (MOE), with coach training accredited by the Association for Coaching". Never "accredited coach".

## Legal and tax wording

- Any legal or tax wording on the site is labelled as not advice.

## Pictures and scripts

- Use real photos from `/img` only, on every page, and check they look good on a full desktop. No stock photos, and no picture may claim to show a client.
- The one exception is the All Agentic advert on the home page, which uses the All Agentic logo and robot drawings (John, 26 December 2026).
- No pictures that show named people, colleagues or clients.
- Keep the cookie bar script pinned at `cookie-bar@1.10.3`.

## Scrum Lake

- Scrum Lake is co-founded with Ryan Brook and is a separate public brand with its own site. Link to it, and it links back.

## Definition of Done

- One card, one branch and one pull request. Only John merges, apart from small fixes the Product Owner approved, which the Product Owner may merge after testing them. Developers merge only when John names the pull request and says merge.
- Check the change at 1920, 1440, 1280 and 390 pixels wide: no sideways scroll and one h1 per page.
- Analytics must still load only after a visitor allows cookies.
- Check the live page after the merge.

## Never again (re-check on every card)

Each line is a fault that reached the live site before. Check every line against your change before you open a pull request. You may add a line with a dated note; removing one needs John.

- Nothing private in code, commits, pull request text or comments: no client names, no money, tax or accountant details, no business notes, no links to Claude chats or sessions.
- The regulated financial services client is never named, on any page, in alt text, file names, commits or pull requests. Describe it only as "a major international financial services organisation".
- Insights keeps its agreed order: newer writing at the top, older pieces under "Earlier writing and workshop notes". Check the order after any Insights change.
- On a phone the cookie bar stays under 70px tall, keeps its script pinned at cookie-bar@1.10.3, and analytics load only after "Allow cookies".
- No day rate and no reply-time promise anywhere.
- Every change must be visible to a visitor where the card says. Check the page it should appear on.
- RULES.md and README.md are never published. Keep them in `exclude` in `_config.yml`. (Added 20 Dec 2026.)
- The same holds on Cloudflare: every file in `exclude` in `_config.yml` is also in `.assetsignore`, and a new file that is not a page goes in both. (Added 30 Dec 2026.)
- A traced or redrawn logo has every mark of the original: count the separate marks, including the dots on the letters. (Added 26 Dec 2026.)
- Links to a part of a page land clear of the menu: the heading they point to is in full view below it. (Added 27 Dec 2026.)
- The cookie bar works by keyboard: Tab reaches "Allow" and "Disallow", the focus outline shows, and Enter or Space makes the choice. (Added 27 Dec 2026.)
