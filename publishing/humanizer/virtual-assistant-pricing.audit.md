# Humanizer audit: virtual-assistant-pricing

Policy: plain-language-humanizer-2026-12-08. Skill commit: a32f24407364c74c812b43c15926d638bee1e072.
Before file: publishing/humanizer/virtual-assistant-pricing.before.md.

## Passes run
1. humanize: rewrote the whole draft in short, everyday words. Split long ideas into one idea per sentence and kept each body paragraph to two or three sentences. Replaced dense wording (for example "summary plan", "scope creep", "administrative workload") with plain words like monthly plan, extra tasks, and office work. Kept contractions and direct verbs natural.
2. audit: read the H1 through References and every paragraph. Checked the Humanizer tells: no not-X-but-Y contrasts, no one-line closers, no forced triads, no em or en dashes, no bold labels, no curly quotes, no chatbot residue, and no sales language. Confirmed the pricing table is a real Markdown table with rates per region and service level. Confirmed the single authoritative external Markdown link is the BLS wage guide and the two internal links are the executive calendar management service page and the executive assistant services article.
3. final_fix: split the direct-hire paragraph to keep it within three sentences. Added short plain paragraphs on task billing, time tracking, and an extra-hours cap. Re-ran humanizer_gate metrics on the final file: average sentence words 9.09, estimated grade 3.64, zero sentences over 25 words, 1345 prose words, 1482 body words.

## Facts preserved
- The BLS wage guide lists a median wage of $48,310 a year for secretaries and administrative assistants in May 2025, equal to $23.23 an hour, and lists $76,590 a year for executive secretaries. These are wages, not firm fees, and taxes, benefits, and tools must be added before comparing with a quote.
- The rate table is labeled as illustrative planning ranges per hour in US dollars, gathered from the listed 2026 provider guides (GlobalTeam, Webzeto) and checked on December 17, 2026. It is not a set of direct quotes.
- The budgeting example ($20 hours at $18 an hour for four weeks equals $1,440 a month; adding $100 for software and $100 for management time gives about $1,640) is explicitly illustrative.
- All pricing models, cost factors, budget steps, and value tips from the sheet outline remain present.
