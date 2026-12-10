---
title: "When the form wants five files, not one: splitting a PDF properly"
seoTitle: "Splitting a PDF when a form wants five files"
description: "Applying for a job, a visa or a university place usually means one attachment per document. Splitting a bundle is easy — doing it without losing the text layer, the page numbers or the signature is not."
date: "2026-12-07"
category: "How-to"
tags: ["split", "applications", "page ranges", "scanned documents"]
tool: "split-pdf"
---

You have one tidy 24-page PDF: cover letter, CV, degree, transcript, ID, certificates. The application form has six upload buttons, one per document, each with its own size cap. Cutting the file into six pieces sounds like a thirty-second job, and it is — until page numbers start counting from the wrong place and a form field vanishes.

## Splitting is lossless, and that is the whole point

A page-range extraction does not touch the content. The pages you select are copied byte for byte into a new container with a new cross-reference table. Text stays selectable, images keep their original compression, vector artwork stays vector, and — this is the useful part — the file you extract is usually *smaller per page* than the original bundle, because you left the rest behind.

That is exactly what you want for upload caps. A 9 MB bundle becomes a 300 KB certificate and a 1.2 MB transcript, each comfortably under a 2 MB limit, with no re-compression and no quality loss. Compare that with the alternative people reach for — printing to PDF or re-saving through a viewer — which rasterises pages and can make a single page bigger than the whole original.

## Decide the boundaries before you click

Open the file, look at the page counter, and write the ranges down. Do not rely on scrolling and guessing; a one-page offset produces a certificate with the back of the CV attached, and reviewers notice.

Most bundles follow one of three shapes:

- **Section per page** — 1: cover letter, 2–3: CV, 4: degree, 5–6: transcript, 7: ID. Cleanest case.
- **Section with page runs** — CV parts 1 and 2 are pages 2–5, one long transcript 6–9.
- **Everything scanned as one continuous document**, sometimes with a blank page between sections because the scanner fed a divider.

For the third shape, check each boundary page: blank pages are the most common thing uploaded by mistake, and they signal "I did not look at my own file".

## Name the files the way the form will read them

The reviewer sees a list of files, not a PDF viewer. `Passport_scan_final_FINAL2.pdf` is worse than useless; `03_degree_certificate.pdf` sorts correctly and says what it is. Use the numbering from the form's own list, in the form's own words, with underscores instead of spaces.

This is not cosmetic. When an assessor has forty applications and two minutes each, the one whose attachments match the checklist exactly gets processed without a second look.

## Things that quietly break when you split

**Page numbering baked into the page.** If the original bundle printed "Page 12 of 24" in the footer, that text is ink on the page — it travels with the page. Now the certificate says page 12 of 24 while being a one-page file. Nothing you can do without editing the pages themselves, so if the form asks for a self-contained document, rebuild it: extract, then add fresh numbering, or leave it unnumbered.

**Bookmarks and outlines.** Outlines point at page destinations. Split a file and the destinations that survive still work, but links to pages you did not include become dead. If the original had a clickable table of contents, expect it to break, and do not promise a reviewer clickable navigation you no longer have.

**Form fields and signatures.** This is the one that matters. A digital signature covers a byte range of the file — split the file and the signature no longer validates, because the signed bytes are not the file you sent. Visible signature stamps (an image of a signature placed on the page) survive fine, since they are just page content. If a document arrived electronically signed and the form asks for a signed copy, send the whole signed file, not a page extracted from it.

**Accessibility tags.** Tagged PDFs carry reading order and alt text at document level. Many splitters drop the structure tree, so a file that was accessible becomes a pile of untagged pages. If the recipient is a public body with accessibility requirements, split before tagging, not after.

**Attachments.** A PDF can carry embedded files. Range extraction typically drops them — which is usually what you want, but if the only copy of something lives in an attachment, it is gone.

## The split sizes add up to more than the original

They can, slightly, and it is not a bug. Each part carries its own fonts, its own cross-reference table and its own metadata. Six files each embedding the same 400 KB font family can total more than the bundle that embedded it once. The overshoot is usually small, and it only matters if each individual cap is tight — in which case [compress each part](/blog/pdf-under-two-megabytes) after splitting rather than before, so you are not compressing pages you were going to throw away.

## A five-minute checklist

1. Ranges written down and checked against the page count.
2. Every output opened once — first page and last page of each.
3. No blank first page.
4. File names match the form's checklist, in order.
5. Sizes are under each field's cap, individually.
6. Signed documents sent whole, never as extracted pages.

Then upload in the order the form presents, and keep the original bundle — a follow-up email in two weeks asking for "the full document" is a normal part of the process, and re-assembling six files into the original is only easy if you never deleted it.

[Split a PDF →](/split-pdf)
