# Humanizer audit: tasks-for-virtual-assistant

Policy: plain-language-humanizer-2026-12-08. Skill commit: a32f24407364c74c812b43c15926d638bee1e072.
Before file: publishing/humanizer/tasks-for-virtual-assistant.before.md (the first full draft saved before editing).

## Passes run
1. humanize: rewrote the whole first draft in short, everyday words for a grade 3 reader. Split dense ideas into one idea per sentence and kept every body paragraph to two or three sentences. Replaced formal wording such as "grow large" phrasing, "in the loop", and "sign-off" kept only where plain. Kept contractions and direct verbs natural. Moved the calendar handoff link into its own short paragraph.
2. audit: read the H1 through References and every paragraph. Checked the Humanizer tells: no not-X-but-Y contrasts, no one-line closers, no forced triads, no em or en dashes, no bold labels, no curly quotes, no chatbot residue, and no sales language. Confirmed the task table is a real Markdown table with type, example, complexity, and first-task columns. Confirmed there is one external Markdown link (the Indeed Career Guide page) and two internal links (the executive calendar management service page and the virtual assistant pricing article).
3. final_fix: split the four-sentence email and calendar paragraph into two two-sentence paragraphs so every body paragraph has two or three sentences. Shortened the reference line so no sentence passes 25 words. Re-ran humanizer_gate metrics on the final file: average sentence words 11.01, estimated grade 3.82, zero sentences over 25 words, 1266 prose words, 1554 file words.

## Facts preserved
- The definition of a virtual assistant as a remote helper who completes tasks by computer and phone comes from the Indeed Career Guide "122 Tasks Virtual Assistants Can Handle for a Business" (https://www.indeed.com/career-advice/career-development/tasks-for-virtual-assistant, checked live December 18, 2026). The first draft used an Upwork definition; the final cites the verified Indeed guide.
- Administrative tasks (email, calendar management, data entry, customer follow-up, travel, research and writing support) and specialized fields (real estate, online store, law office, health care, photo studio, events) match the task groups in the Indeed guide and the sheet outline.
- The sample hours (five, ten, and fifteen hours a week) and the task table complexity labels are labeled illustrative, not measured data.
- The internal calendar handoff link points to /services/executive-calendar-management and the pricing link points to /blog/virtual-assistant-pricing; both targets are unchanged by the rewrite.
