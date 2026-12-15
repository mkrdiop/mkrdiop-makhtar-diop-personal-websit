# Editorial deep review — Featured 45

## Scope and evidence
- 45 selected article records reviewed against their Medium archive HTML and generated static article pages.
- All 45 generated article pages and source HTML files were matched. 44 source H1 titles match exactly; the remaining title is matched from the source page-title metadata because its H1 is absent.
- All 45 source and generated pages contain the same number of figure blocks.
- The text extraction corpus contains 42,310 words across the 45 articles.
- No selected article carries a non-empty integrity flag in the existing integrity matrix. This is not a substitute for a legal/factual review.
- Three articles remain low-confidence in the initial taxonomy and require manual category confirmation.

## Publication-date audit
- 12/45 have an explicit publication date with year in the Medium byline.
- 8/45 show a month/day without a year; do not infer a year from the Wayback capture date.
- 25/45 have no explicit publication date in the archived byline.
- Wayback capture date and original publication date must remain separate fields.
- One notable conflict: “Marketing to desperate startup founders and job hunters” has a 2023-01-28 archive capture and a Jan 27 byline without year, but its opening paragraph says January 24, 2024. Publication date remains on hold pending source-history reconciliation.

## Image audit
- 101 figure blocks across the 45 articles.
- 85 unique image URLs extracted from Medium picture/source/srcset or img references; all 85 downloaded, passed image-signature validation and were visually inspected.
- 16 figure blocks are empty/unavailable embedded-media blocks (mostly tweets, social embeds and external media cards), not ordinary missing image files. Their captions are preserved where present; no substitute image was invented.
- The old extraction path missed some modern picture/source srcset references. The new package stages recovered assets separately and does not alter the original archive or production pages.
- All 45 candidate cover images were visually inspected. Most are thematically relevant or contextually defensible. Three covers carry cautions: Helium screenshot/caption alignment; a dating-app screenshot used as a tangential analogy in the growth-capacity essay; and a Medium logo used for the Internet of Science essay.\n- All 85 recovered images (45 cover images and 40 additional in-article images) were visually inspected. Review cautions include the weak AIRLINES DATA image in the Innovators’ Dilemma essay, a low-value Google homepage screenshot in the marketing essay, placeholder chart labels in the EU charging-device data essay, and personal identifiers visible in two startup/job rejection screenshots.\n- 16 embedded-media blocks remain unavailable: 9 in the Friday TechSays essay, 2 in Gamer-centric Game Studios, 2 in the EU charging-device essay, and one each in the biased-AI essay, the startup/job essay and the idea-generation essay. Their captions are retained where available.

## Textual editorial findings
- The selected texts cover personal essays, venture theses, technical perspectives, research-process essays and historical commentary. These are not all the same content type and should be labeled accordingly.
- “Boxonomy” is an author-acknowledged rough draft with internal placeholders and an explicit apology for the writing: hold from featured publication or label as an archived working draft.
- “Gamer-centric Game Studios” explicitly says the article is unfinished and may have a second part: publish only with an unfinished-essay note.
- “Pay Once Software like Jason Fried” explicitly discloses that it is an AI-improved version of personal writing; preserve that disclosure.
- “The Alternating Pistons Reactor” is a speculative concept; the author states that detailed analysis and experimental design remain unrealized. Do not present it as a validated engineering design.
- “The Predictability of Financial Market Events” contains the unresolved phrase “flash crash of may ..”; check the source before copyediting.
- “Metrics of Crowdfunding” uses proxy metrics and estimates; keep its methodology and chart context attached.
- “Marketing to desperate startup founders and job hunters” and “The Profitable Publishing Path with Solutions Dojo” contain personal disclosures; confirm the desired public presentation before featuring them prominently.
- “Congratulations my peers, African tech entrepreneurs” includes identifiable third-party references and personal health-related details; confirm comfort with republication.
- “Rediscovering Transputers”, “The Conceptual Processor”, “The Next Big Opportunity of AI First Hardware” and “Semiconductor Startups in the AI Era” should be presented as historical perspectives/speculative essays, not as current verified technical or market guidance.
- Three taxonomy records require manual review: “Dead Website Helium.com case Story”, “Code Journalism and The code Journalist”, and “Delivering More Than Packages”.

## Integration decision
The package is an import-ready editorial dataset, not a live deployment. It preserves historical text, stores archive and publication dates separately, retains source URLs and figure captions, and stages assets under its own assets directory. No original archive, dist_blog page, source script, dataset, or deployed website was modified.