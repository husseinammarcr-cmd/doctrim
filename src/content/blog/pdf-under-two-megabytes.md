---
title: "The 2 MB upload limit: getting a PDF under it without wrecking it"
seoTitle: "Getting a PDF under 2 MB without wrecking it"
description: "Every portal has a size cap and no guidance beyond it. Here is the order of fixes that actually works — and the ones that quietly destroy your document."
date: "2026-12-07"
category: "How-to"
tags: ["compress", "file size", "upload limits", "scanned documents"]
tool: "compress-pdf"
featured: true
---

You spend an hour filling a form, attach the file, press submit, and the page throws back one line: *File must not exceed 2 MB.* No hint about what is inside the 6 MB you just uploaded, no tool to fix it, and usually no way to save the form while you go and solve it.

The cap is not arbitrary — storage and virus-scanning cost money, and portals cap the whole upload, not each file — but that does not help you at 23:40 the night before a deadline. What follows is the order that works, cheapest fix first, and an honest account of what each step costs you.

## Measure before you touch anything

Open the PDF and check two things: **how many pages**, and **whether the text can be selected**.

- If you can drag across a sentence and it highlights, the file has a real text layer. Compression can preserve it.
- If dragging selects whole rectangles, the pages are pictures — a scan or a phone photo exported to PDF. That changes the maths completely, because 90% of the bytes are images.

That single check decides which of the two paths below you take.

## Path A: the file has real text (a report, a contract, a form)

Here the file is usually large for boring reasons: full-size images embedded at print resolution, several complete font programs, and leftover objects from previous edits.

**Step 1 — re-save losslessly.** This repacks objects into compressed streams, drops unused resources, stores duplicate images once, and rebuilds the cross-reference table. Text stays text, vectors stay vectors, links and form fields keep working. Expect 5–25% on a messy file, close to nothing on one that was already clean. DocTrim's Basic level does exactly this and keeps whichever file is smaller, so it can never inflate your file.

**Step 2 — down-sample images.** A photo placed at 45 mm wide on the page does not need 3000 px of width. If the document will be read on screen or printed at A4, 150 dpi is the honest ceiling for photographs; 200 dpi if it will be printed and inspected. Reducing 300 → 150 dpi cuts pixel count by 4×, and JPEG size roughly with it. Charts and text stay sharp because they are vectors, not pixels.

**Step 3 — strip what nobody reads.** Embedded thumbnails, page-level metadata, unused fonts from a deleted section, attachments riding along from an email thread. Individually small, collectively often 10–20% of the file.

If you are still above the cap after these three, the document genuinely has more content than the cap allows — go to Path C.

## Path B: the pages are pictures (a scan or a photo export)

This is the common case for anything that came out of a scanner, a phone, or a government office. Three fixes, in order of how much they hurt:

**Step 1 — recompress the images inside.** A scanned page stored as an uncompressed bitmap can be 5–15 MB; the same page as a quality-75 JPEG at 150–200 dpi is typically 100–250 KB, and at reading size you will not see the difference. Ten pages: 100 MB → 1.5 MB. This is the single biggest win available and it costs you nothing visible.

**Step 2 — reduce resolution, not page count.** 600 dpi scans of A4 are 4960 × 7016 px per page — print-shop resolution for a document that will be read on a screen. 200 dpi is 1654 × 2339 px and is plenty for reading, and enough for most OCR engines too. Do not go below 150 dpi if the page contains small print, stamps or handwriting that anyone might need to read later.

**Step 3 — accept that a photo of a page is not a scan.** If the original pages exist, re-scanning at 200–300 dpi with the "document" (not "photo") setting produces a smaller and better file than any amount of post-processing a crooked phone photo.

## Path C: the cap is smaller than the content

Sometimes 2 MB is simply less than the document. Do not screenshot pages to "compress" them — you will lose the text layer, produce a file that looks like a photocopy of a photocopy, and often end up bigger.

Instead:

- **Delete pages that are not required.** Terms and conditions, blank backs, cover sheets, the appendix nobody asked for. The cap applies to what you send, not to what you were given.
- **Split the file.** Many portals have several attachment fields — one per document type. A 12 MB bundle of ID, transcript and certificate becomes three files of 3–5 MB, each comfortably under the limit. See [splitting a PDF properly](/blog/splitting-a-pdf-for-uploads).
- **Send the scan dimension you were asked for.** If the instructions say "colour copy of the ID", a 600 dpi colour scan is four times the bytes of a 200 dpi colour scan and looks the same on screen.

## What not to do

- **Do not zip it** unless the form explicitly accepts `.zip` — most reject anything that is not `.pdf`, and some virus scanners cannot look inside archives at all, so the upload fails silently.
- **Do not print to PDF from a viewer** hoping to shrink it. That rasterises pages, kills the text layer, and frequently produces a larger file.
- **Do not compress the same file five times.** Each pass re-encodes the JPEGs that are already encoded. Quality drops every round while size barely moves after the first.
- **Do not rename the extension.** It fails at the server and you lose the upload slot.

## Check the result before you submit

Three quick checks, thirty seconds:

1. **Text is still selectable** (if it was before). Open the compressed file, drag across a line.
2. **Nothing is rotated, cropped or blank.** Scroll through every page — compression bugs show up as grey blocks or a missing last page.
3. **The size is genuinely under the cap**, as reported by your file manager, not by the tool's optimistic label.

Then submit, and keep the original. If the portal later asks for a clearer copy, you still have it.

[Compress a PDF →](/compress-pdf)
