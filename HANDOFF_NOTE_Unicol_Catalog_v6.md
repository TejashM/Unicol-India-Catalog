# Unicol India Product Catalogue v6 — Handoff Note
**File:** `index.html` (the only live file; served by GitHub Pages)
**Live URL:** https://tejashm.github.io/Unicol-India-Catalog/ (dealer links use `?dealer=`)
**Date:** 6 December 2026
**Status:** LIVE. All changes below are merged to `main` and published. The catalogue now shows **51 products**.

This note follows `HANDOFF_NOTE_Unicol_Catalog_v5.md`. The v5 note is still valid for the contact form, structure and earlier decisions.

---

## 1. Products added in this session

All card text and figures come from the official Unicol data sheets (TDS), except where the user gave an instruction (marked **[user]**).

| Product | Category / filters | Pack | Source |
|---|---|---|---|
| Isocoll 51 | Isocoll · Assembly | 0.5 kg can | TDS rev09 |
| Isocoll 6308 | Isocoll · Assembly | 310 ml cartridge (box of 12) / 600 ml unipack | TDS rev01, May 2022 |
| Isocoll ECO 6038 | Isocoll · Sealing, Assembly | 290 ml cartridge (box of 12) | TDS rev06, Mar 2021 (newer than the rev05 in Drive) |
| Isocoll ECO 6056 | Isocoll · Sealing, Assembly | 290 ml cartridge (box of 12) | TDS rev04, Mar 2021 |
| UniPUR 8223 | HMPUR · Edgebanding, Profile Wrapping | **2 kg / 20 kg [user]** | TDS v00, Feb 2024 |
| Unibord 732 | PO · Edgebanding, Profile Wrapping | 20 kg bag | TDS v02, Apr 2024 |

Structural additions:
- New category filter **Isocoll** (`cat-Iso`) and new application filter **Sealing** (`app-Seal`).
- Enquiry form checkbox "Isocoll (51 / 6308 / ECO 6038 / ECO 6056)".

### UniPUR 8223: user instructions
- The TDS describes it as a **profile wrapping** grade. Per the user, it has been **tested and used successfully for producing J-handles on edge banding machines**. The card says this ("Tested and proven for producing J-handle profiles on edge banding machines").
- Pack shown as **2 kg / 20 kg**. The TDS lists 20 kg and 200 kg; the user said 200 kg drums are rarely supplied, so that option was removed. The 2 kg size is not in the TDS, so check supply with Unicol if a customer asks for it.

---

## 2. Full TDS audit (December 2026)

All 49 cards that existed before UniPUR 8223 and Unibord 732 were added were checked against the newest TDS in the shared folder. **30 match.** 19 differ from the TDS. **User decision: no edits to existing cards.** Several of these differences were deliberate v4/v5 instructions (for example Unibord 784 "Holz-Her & Festool" and UniPUR 8310 "2 kg / 20 kg").

Differences recorded for reference:

| Card | Catalogue | Newest TDS |
|---|---|---|
| Unibord 635P | Manual machine, thin PVC edges | No real 635P TDS in Drive. "Unibord635P.pdf" is actually the Unibord 634 sheet; card text comes from the 2017 Unibord 635 sheet. Only a 635P safety data sheet exists (rev 1, Sep 2023). |
| Nunivil 1006 | D4 with 5% Hardener 302; parquet & fleeced veneer; open time 10–20 min | v05 May 2021: D3 + WATT 91 only, no hardener/D4; open time 15–20 min |
| Hardener 302 | Lists Nunivil 1006 at 5% | Follows from 1006 above |
| Nunivil 270 BV | EN 17619-XT6, "load-bearing" | Not in TDS v01 Jan 2025. Backed by CATAS test report 19 Dec 2023 for "Nunivil 270 + 15% Hardener 303" (tensile shear, exterior use); report does not mention load-bearing use. A separate N270 TDS (rev05 Feb 2024) also exists. |
| Unibord 625 | Card code "625.20", 20 kg bag; transparent/white | 25 kg bags; transparent |
| Unibord 786 | Box of 24 (≈15 kg) | Box of 45 pcs; 786/3 box of 135 |
| Unibord 784 | Box of 24; Holz-Her & Festool; 4 colours | 15 kg box; Holz-Her; natural |
| Unibord 694 | Brown/black, 2 colours | Natural, black, walnut, white |
| Unibord 677 | Natural | Natural, walnut, black, white |
| Unibord 771 | ABS & PVC edges; "resonated" | Primerised plastic edges; "resinated" |
| U111–U114 | 1 L / 20 L | 20 L jerry can / 1,000 L tank |
| Nunivil 1004 | 25 kg jerry can | 25 kg bucket |
| UniPUR 8310 | "Transparent glue line" | Not in TDS (opalescent white) |
| UniPUR 8217 / 8220 | 20 kg | 2/20/200 kg and 20/200 kg |
| Purmelt Cleaner Red | 20 kg bag / 70 kg drum | Also 1.5 kg cartridges |

### Products with a TDS but no card: user said do not add for now
Isocoll 48, 53, 99, 6900, 8150 · Nunivil 120, 165, 5163, 6001, 6100 · Unipur 8400, 8410PT · Unimelt 121 · Resin 444 · Unitack 2002.

---

## 3. Where the data sheets are

- **Latest TDS:** "Unicol Shared Folder", owned by **jejash.m@gmail.com** and shared with tejash.m@gmail.com. Use this folder as the reference.
- Folders owned by ttm.shabnam@gmail.com (ex-Total Tools staff) hold older copies. Do not treat them as current.
- The scanned "DB" PDFs in the shared folder are the same revisions as the text PDFs.
- Isocoll 6308 and ECO 6056 TDS were uploaded by the user in chat; ECO 6038 rev06 was uploaded to Drive.

---

## 4. Working rules (unchanged)

- Card descriptions and specifications come from official Unicol TDS only, or from explicit user instructions. Never invent figures.
- Work on a branch, show changes, and merge to `main` only with the user's go-ahead.
