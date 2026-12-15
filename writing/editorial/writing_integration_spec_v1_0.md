# Writing section integration specification — v1.0

## Information architecture
- Writing landing page
  - Featured essays: 45 curated texts, grouped by Core / Strong / Complementary.
  - From the Archive: full index of 615 recovered posts.
  - Essays & Reflections: new writing.
  - Research & Ideas: research notes and technical perspectives.
- Keep the existing restored archive site unchanged.

## Featured article route
Use /writing/from-the-archive/[slug].
Each article object contains title, slug, primary/secondary category, content type, editorial mode, source URL, original publication date evidence, archive capture date, Wayback timestamp, preserved body HTML/text, ordered figure blocks, captions, asset paths, editorial notes and publication status.

## Date display rules
- If original_published_at is populated, label it “Published”.
- If it is null, do not invent a publication date. Show “From the archive” and optionally “Archive capture: YYYY-MM-DD”.
- Never display the Wayback capture date as the publication date.
- Keep partial month/day byline evidence internal until corroborated.

## Image and embed rules
- All 85 recovered images are visually reviewed; use featured_image only after final approval of the three cover cautions.
- Keep figure order and captions.
- 16 embedded-media blocks are not recovered. Do not display placeholders publicly; restore the embed or omit it with an editorial decision.
- The EU charging-device essay has chart figures with placeholder labels; correct or omit those figures.
- Redact personal identifiers from rejection-email screenshots before public republication.

## Editorial controls
- Keep original historical text immutable.
- Apply copyedits only in a separate edited version with a change log.
- Respect publication_status holds and notes.
- Preserve AI-improved disclosure and unfinished/draft labels.
- Treat technical concepts and market theses as historical opinions unless independently updated and verified.

## Data files
- writing_featured_articles_v1_0.json: import source with article content and image blocks.
- writing_featured_articles_v1_0.csv: article metadata register.
- writing_featured_image_manifest_v1_0.csv: figure-to-asset map and visual review.
- writing_unresolved_embed_manifest_v1_0.csv: the 16 unavailable embed blocks.
- writing_publication_date_audit_v1_0.csv: date evidence.
- writing_source_image_manifest_v1_0.csv: source image extraction and download provenance.
- writing_featured_editorial_review_notes_v1_0.csv: article-level editorial decisions.
- writing_featured_cover_visual_review_v1_0.csv: 45 cover image review.
- writing_image_gallery_v1_0.html: local visual QA gallery.
- review_text/: extracted article text in nine review batches.
- assets/: staged image files.