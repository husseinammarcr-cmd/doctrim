---
title: "From phone photo to an ID photo PDF that gets accepted"
description: "Photo booths and offices check the millimetres, the dpi and the head size — not how flattering the picture is. A practical guide to shooting and exporting an ID photo on a phone."
date: "2026-12-07"
category: "How-to"
tags: ["jpg to pdf", "id photo", "passport photo", "dpi", "e-government"]
tool: "jpg-to-pdf"
---

A passport office rejects your photo and hands it back without explanation. The form wants two photos, 35 × 45 mm, taken in the last six months. You have a phone with a 50-megapixel camera and a printer, so what actually went wrong?

Almost always one of four things: the proportions were wrong, the resolution was too low for the printed size, the head was the wrong size inside the frame, or the background was not what it looked like on the screen. All four are fixable at home in about ten minutes, provided you know what is being measured.

## What is actually being checked

An ID photo is a physical object with fixed dimensions. Everything else follows from that.

**Physical size.** 35 × 45 mm for most European and many Middle Eastern and Asian documents. 2 × 2 inches (51 × 51 mm) for US passports and visas. Some national ID and driving-licence forms specify 30 × 40 mm or 40 × 60 mm. The form you are filling tells you; if it does not, 35 × 45 mm is the most common default.

**Resolution.** A photo is only printable if it has enough pixels for its physical size at print resolution — conventionally 300 dpi.

- 35 × 45 mm → 413 × 531 px at 300 dpi
- 2 × 2 in (51 × 51 mm) → 600 × 600 px at 300 dpi
- 30 × 40 mm → 354 × 472 px at 300 dpi

Those are floors, not targets. A 1200 × 1500 px crop downsamples to 413 × 531 cleanly; a 300 × 400 px crop cannot be upscaled into a sharp print, whatever the software promises. This is why "just send the selfie" fails: a selfie is usually cropped from the middle of a 12 MP frame, and the face region alone may be under 500 px wide.

**Head proportions.** Most specifications ask for the head to fill 70–80% of the frame height, with 3–5 mm of empty space above the crown and the chin no lower than the shoulders. That is what makes a photo read as "ID photo" rather than "portrait".

**Background and light.** Plain light grey or white, no pattern, no shadow behind the head, no gradient from a lamp in the corner. Both ears visible if the local rules require it, no glasses glare, no head covering except for religious reasons (and even then the face must be fully visible).

## Shooting it properly with a phone

The camera is not the problem. The defaults are.

- **Stand 1.5–2 metres back and zoom in, rather than holding the phone 40 cm from your face.** Close-up phone portraits are taken with a wide lens and stretch the nose and forehead; at 2 m with 2× zoom, the proportions match what the office sees.
- **Turn off HDR, beauty mode and "studio light".** These smooth skin and lift shadows — exactly the retouching that gets a photo flagged as manipulated.
- **Use daylight, facing a window, with a wall behind you.** No flash (it flattens the face and throws a shadow), no ceiling spotlight (shadows under the eyes and nose).
- **Shoot portrait orientation, framed loosely.** Level the phone, ask the person to relax the jaw and look straight at the lens. Leave room around the head so the crop is a choice, not a necessity.
- **Take ten frames.** One will have open eyes, no mid-blink, and a neutral mouth.

If the file arrives as **HEIC** (iPhone default), convert it to JPEG first — many upload forms and print shops reject HEIC, and some reject PNG for photos as well.

## Cropping to the exact millimetres

Crop by the *ratio*, then set the pixel size. For 35 × 45 mm the ratio is 7 : 9, and the output should be 413 × 531 px. Most phone editors let you type the pixel dimensions; if not, crop to the ratio and let the conversion step handle the size.

Place the eyes roughly on the upper third line, keep the head centred, and check the result at 100% zoom — a face that looks sharp on a 6-inch screen can be soft at print size.

## Turning it into a PDF the form will accept

Most portals want a PDF, not a JPEG — often with a hard size cap, and often with one file per applicant or per document. Two different jobs, and it matters which one you are doing:

**A photo PDF (the photo is the page).** The page is set to the photo's own dimensions — a 35 × 45 mm page containing a 413 × 531 px image. This is what you take to a print shop, because the printer lays it out at true size with no scaling guesswork. Some e-government forms accept exactly this.

**A photo on an A4 sheet.** The photo sits at true physical size in the corner of an A4 page, with white space around it, for printing at home and cutting out with a ruler. Print at 100% — "fit to page" will scale your 35 mm photo to whatever the printer likes.

DocTrim's [JPG to PDF](/jpg-to-pdf) does both: images become pages at the size you choose, in the order you set, with a file size that usually lands far under any cap because a single photo is a few hundred kilobytes.

## The last checks before you upload

- **Open the PDF and measure the page**, not the image. If the page is 35 × 45 mm, the print shop cannot get it wrong.
- **Look at the file size.** One 413 × 531 JPEG is typically 60–150 KB. If your "ID photo PDF" is 4 MB, you have exported something at the wrong resolution — and it will be rejected for a different reason.
- **Check the background is uniform** at 100% zoom; phone sensors add colour noise that becomes visible grey mottling when printed.
- **Keep the original photo.** A different form in three months will ask for a different size, and re-cropping from the full-resolution frame is one minute of work.

[Make an ID photo PDF →](/jpg-to-pdf)
