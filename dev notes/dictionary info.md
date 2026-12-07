# Open-Source and Public-Domain Dictionaries for EcclesiaPDF

## Best Legally Open-Source / Public-Domain Dictionaries

| Dictionary / Dataset | Words / Entries | Download Size (Compressed) | Install Size (Uncompressed) | License | Best Role in EcclesiaPDF |
| --- | --- | --- | --- | --- | --- |
| **WMKeyboard Wiktionary (`en/wiktionary.wmdict.gz`)** | ~64,778 headwords (high-frequency English) | ~23 MB actual (upstream `en/wiktionary.wmdict.gz`; compact builds ~5 MB) | ~50+ MB (compact ~14 MB) | CC BY-SA 4.0 / GFDL | Best compact modern English (definitions + IPA, instant binary search on disk) |
| **WMKeyboard OEWN (`en/oewn.wmdict.gz`)** | ~78,928 single-word headwords | ~4.8 MB | ~14 MB | CC BY 4.0 | Compact modern WordNet (fast, clean, permissive) |
| **WMKeyboard 11 Vocab Packs (`*.wmvocab.json.gz`)** | 4,007 unique words (9,076 entries across 11 study packs) | 6.1 MB (all 11) | 18.7 MB (or 6.1 MB kept gzipped) | MIT lists + CC BY-SA / WordNet | Study / GRE vocabulary decks with rich examples, IPA & word families |
| **Princeton WordNet 3.0 (already in `c:\dev\sumatrapdf`)** | 147,806 unique lemmas (117,659 synsets) | 6.4 MB (gzipped) | 20.8 MB | WordNet License (permissive) | Drop-in built-in offline base (works out of the box) |
| **Open English Wordnet (OEWN 2025)** | ~128,000 unique words / 185,000+ senses (~107k-120k synsets) | 10.5 MB WNDB ZIP / 12.3 MB Plus (`.xml.gz`) | ~60-90 MB raw XML (~18-25 MB if converted to compact index/SQLite) | CC BY 4.0 (permissive) | Modern actively maintained replacement for WordNet 3.0 |
| **Kaikki Simple English Wiktionary** | ~54,800 entries | 4.5 MB (`.jsonl.gz`) | 36.1 MB (+ ~3-5 MB index) | CC BY-SA 4.0 / GFDL | Easy-to-read learner definitions (great for quick reading popups) |
| **Kaikki Full English Wiktionary** | ~1.35M-1.8M English entries/senses | ~3.20 GiB / 3.43 GB (raw `.jsonl` from Kaikki; ~350-450 MB if gzipped) | ~3.2-3.5 GB (+ ~50-100 MB index) | CC BY-SA 4.0 / GFDL | Optional "Full Scholarly" download (closest open match to Oxford/Cambridge: etymology, IPA, idioms, rare words) |
| **Webster's 1913 Unabridged** | ~110,000-125,000 headwords (180k+ sub-entries) | ~5-8 MB (gzipped) / ~21.4 MB (compact JSON) / ~28 MB (PG TXT) | ~15-31 MB (text/JSON vs SQLite) | Public Domain | Classic / literary / theological English |
| **GCIDE (Webster's 1913 + WordNet + GNU updates)** | ~131,500 headwords | ~14.1 MB (`.tar.xz` / ZIP) | ~58-65 MB (XML/text) | GPLv3 | Expanded classic English (GPL copyleft applies if bundled) |
| **The Century Dictionary (1911)** | ~500,000+ words, terms & proper names | ~20-35 MB (text, compressed) / ~929 MB (page scans) | ~50-100 MB (plain text/XML) | Public Domain | Encyclopedic & historical English |
| **Moby Thesaurus II** | 30,260 root words (2.5M+ synonyms/related terms) | ~7-10 MB (ZIP) | ~23.7 MB (`mthesaur.txt`) | Public Domain | Offline Thesaurus tab |
| **FreeDict (140+ bilingual pairs)** | Varies widely: e.g. EN-FR ~8,800; EN-ES ~68,700; EN-AR ~87,400; EN-DE ~460,300 | ~214 KB (EN-FR) to ~25.6 MB (EN-DE StarDict) | ~340 KB (small) to ~75 MB (EN-DE) | GPL / CC BY-SA (varies per pair) | Downloadable bilingual translation dictionaries |

### Practical Takeaway

If you want Oxford/Cambridge-like everyday coverage without a 3 GB download, pairing WMKeyboard's Wiktionary (`wiktionary.wmdict.gz`) with WordNet 3.0 or OEWN (`oewn.wmdict.gz` / `english-wordnet-2025-plus.zip`) gives you ~150k+ words, IPA pronunciations, and modern definitions in a compact download, while still offering Kaikki Full English and Webster's 1913 as optional one-click downloads.

---

## What Is StarDict?

StarDict is an open, widely supported offline dictionary file format (originally created for the open-source StarDict app in the 2000s, and now supported by GoldenDict, KOReader, Kindle/Kobo tools, WM Keyboard, SumatraPDF Enhanced, and EcclesiaPDF's dictionary engine).

Instead of a heavy database, a StarDict dictionary is just a small folder of 3 core files (plus 1 optional file) sharing the same base name:

- **`.ifo` (Info):** A tiny plain-text metadata file listing the dictionary's title, word count, author, and index size.
- **`.idx` (or `.idx.gz`) (Index):** A sorted binary list mapping every headword to its exact byte offset and length inside the `.dict` file, allowing near-instant lookups even in 500,000-word dictionaries.
- **`.dict` (or `.dict.dz`) (Definitions):** The actual definitions (plain text or lightweight HTML/markup). `.dict.dz` uses `dictzip` (a random-access gzip format so the app can decompress just one definition at a time without unpacking the whole file).
- **`.syn` (Optional Synonyms):** Maps alternate spellings, inflections, or aliases back to the main headword.

### Why It Matters for EcclesiaPDF

- Because StarDict is a universal open format, thousands of dictionaries (FreeDict bilingual pairs, medical/legal glossaries, Bible/theology lexicons, Greek/Hebrew/Latin dictionaries, Wiktionary exports, etc.) already exist in StarDict format.
- Supporting StarDict import means users can drop in any StarDict dictionary they already own or download, and EcclesiaPDF's Rust parser in `crates/ecclesia-features/src/dictionary/index.rs` already knows how to read `.ifo` + `.idx`/`.idx.gz` + `.dict`/`.dict.dz` + `.syn`.
