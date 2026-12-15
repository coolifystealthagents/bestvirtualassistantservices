# Humanizer audit — virtual-assistant-company

Skill: Blader Humanizer 4.0.0, pinned commit a32f24407364c74c812b43c15926d638bee1e072.
Policy: plain-language-humanizer-2026-12-08.
Article: content/blog/virtual-assistant-company.mdx.
Revision base: commit 27d522ba28ae923f78166b8b4378f6850c90e126.
Before artifact: publishing/humanizer/virtual-assistant-company.before.md (byte-identical copy of the 27d522b article, sha256 0ed8246a7887bc3829566796b0e58463c0498c64b058162b30a7f0963f71b94f).

## Pass 1 — humanize

Read the complete article, frontmatter, headings, table, links, and references before editing. This revision pass targeted the remaining Humanizer tells in the prose without changing facts or structure.

- §2 one-line closer: merged the standalone sentence "It takes on daily tasks so your own team can focus on big choices." into the prior paragraph as a full third sentence with a clear subject. Rewrote the closing paragraph so it ends on a concrete instruction instead of repeating "Pick the firm that handles your work well."
- §1 not-X-but-Y contrasts: replaced "not just quality", "not only the hourly rate", "not just one person", "not a freelancer marketplace", "not part-time", and "not a market forecast" with direct statements where the contrast added no needed fact. Kept plain factual negations such as "not a neutral study" that warn readers about a company claim.
- §12 word habits: replaced the adjective "key" in "key facts" with "main", and changed "confirm current prices" to "check current prices".
- §7/§13 repetition and unsupported trend wording: removed the unsourced phrase "Skilled roles keep growing" and replaced it with the sourced observation that firms list a broad range of skilled roles. Trimmed repeated "extra hours" in the contract paragraph and redundant "ask the firm about it" / "on request" in the Magic paragraph.
- §25 writing about the document: kept the single table lead-in that tells the reader what the table compares, and turned the passive "Prices were checked" into the active "We checked them".
- §8 dashes: checked the final prose for em dashes, en dashes, and double hyphens; none remain. Straight quotes are used around "virtual assistant companies" and "VA agencies".
- Paragraph check: split and merged so every body paragraph has two or three sentences.

## Pass 2 — audit

Checked every section against the before artifact for preserved facts:

- Company claims and prices are unchanged: Time Etc 10/20/40/60-hour plans at $390/$760/$1,480/$2,160 and $39 to $36 per hour, rollover on higher plans, switch or stop any time, no one-off jobs; Magic $360/week virtual assistant and $540/week executive assistant plans for 40 hours with 24/7, Magic Teams at $540/week per helper, four-week billing, most helpers in the Philippines and Latin America, part-time and week-to-week on request; Wing Assistant $699/month for 80 hours and $999/month for 160 hours, 155 roles, SOC 2, HIPAA, ISO 27001, free replacement and work checks, managed workspace; MyOutDesk from $1,988/month Managed Outsourcing and $2,500/month Specialized Outsourcing, full-time only, eight hours a day five days a week, hiring/pay/benefits/HR/onboarding included, SOC 2 audited and HIPAA verified; Prialto 55-hour unit at $1,500 to $1,600/month, $250 setup fee waived on a one-year deal, three units at $3,600/month, 9 to 6 Monday through Friday, no overage fees; Fancy Hands 3/5/15 requests at $35/$55/$125/month with 20-minute standard requests and separate helper option.
- All six company names, the comparison table columns (Company, Services offered, Pricing model, Target clients), all six table rows, and the December 15, 2026 price-check date are intact.
- Link targets are unchanged: /services/executive-calendar-management, /provider-vetting, and the six pricing URLs in References. Magic's inline pricing link is intact.
- Frontmatter fields, H1, all 13 section headings, and the References list are unchanged.

## Pass 3 — final_fix

- Re-read the complete article for flow and tone. Every body paragraph now has 2–3 short sentences, with simpler wording and fewer repeated sentence openers.
- Kept all proper nouns, numbers, dates, links, table cells, and company-claim attributions.
- Verified with humanizer_gate.review_errors: average sentence length <= 12 words, no sentence over 25 words, estimated Flesch-Kincaid grade <= 3.9, and all Markdown headings reviewed (unreviewed_sections = []).

## Simplified-language check (humanizer_gate.metrics)

- Words: 2,182 (prose, excluding headings/tables/references)
- Average sentence words: 10.64
- Estimated grade: 3.89
- Long sentences over 25 words: 0
- Plain-language review: yes; facts preserved: yes.
