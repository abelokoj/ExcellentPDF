# Built-In DjVu Converter (PDF MRC + All `djvu-rs` Formats + OCR + CLI) Design

Date: 2026-12-10
Status: Draft for approval
Repository: `C:\dev\EcclesiaPDF`

## 1. Intent & Why

Users working with scanned academic books, papers, and archival documents in `.djvu` / `.djv` format need a fast, completely built-in converter inside EcclesiaPDF (and its CLI `ecclesia-cli`) that produces PDFs staying faithful to the original DjVu document without the usual tradeoff between blurry text and bloated file sizes.

Why naive DjVu-to-PDF converters disappoint:
- Flattening a 300-600 DPI DjVu page to a single JPEG introduces ringing artifacts around sharp text edges and inflates file size by 5x to 20x.
- Dropping DjVu metadata loses embedded `TXTz`/`TXTa` searchable text, `NAVM` outline bookmarks, `ANTz`/`ANTa` hyperlinks, and original physical page dimensions.
- Shelling out to external GPL binaries (`ddjvu`, `djvused`, `ocrmypdf`) breaks the self-contained, fast, cross-platform native experience.

By pairing pure-Rust [djvu-rs](https://crates.io/crates/djvu-rs) ([GitHub](https://github.com/matyushkin/djvu-rs), MIT-licensed) for full DjVu decoding and non-PDF exports with an **in-house pure-Rust 3-layer MRC + CCITT Group 4 + JBIG2 PDF engine** and our existing built-in OCR pipeline, EcclesiaPDF delivers high-DPI typographic clarity, DjVu-class compact PDF sizes, zero glyph-substitution corruption, multi-core conversion speed, and every output format `djvu-rs` supports from both the GUI Converter tool and `ecclesia-cli`.

## 2. Goals, Non-Goals, and Anti-Goals

### Goals
1. **Faithful DjVu-to-PDF conversion:** Preserve physical page sizes (`width_px * 72 / dpi` by `height_px * 72 / dpi`), page rotation, `NAVM` bookmark hierarchy as PDF `/Outlines`, `ANTz`/`ANTa` internal/URI links as PDF `/Link` annotations, document metadata, and embedded `TXTz`/`TXTa` text as a word-positioned invisible searchable PDF text layer.
2. **Simultaneous high clarity and extremely small PDF size:** Preserve DjVu's 3-layer Mixed Raster Content (MRC) separation into PDF XObjects:
   - Full-resolution (300-600 DPI) 1-bit bi-level text/line-art mask encoded with our in-house **JBIG2** (`/JBIG2Decode`) or **CCITT Group 4** (`/CCITTFaxDecode`) encoder.
   - Compact lower-resolution JPEG (`DCTDecode`) background and foreground color layers painted under/through the 1-bit mask.
   - Clean paths for bi-level-only pages (single 1-bit XObject), photo/IW44-only pages (single JPEG/Flate XObject), and lossless archival pages.
3. **Optional integrated OCR:** Allow converting with OCR disabled (`off`), running only on pages without usable embedded text (`missing`), or forcing OCR on all pages (`force`), powered by EcclesiaPDF's existing `AutoOcrEngine` (Windows OCR / Tesseract with custom path & on-demand download).
4. **All `djvu-rs` conversion formats:** Support `PDF`, `EPUB 3`, `CBZ`, `Multi-page TIFF`, per-page raster images (`PNG`, `JPEG`, `WebP`), and extracted text (`Plain Text .txt`, `Markdown .md`).
5. **Blazing speed & bounded memory:** Multi-core parallel page decoding, compression, and OCR with a bounded in-flight page window so multi-hundred-page books convert quickly without spiking RAM.
6. **Unified GUI + CLI experience:** Accessible directly inside **All Tools -> Export / Convert** (plus `.djvu`/`.djv` support inside **Create PDF -> Multi-File**) and via `ecclesia-cli djvu-convert` (single file, multi-file, and batch folder modes, plus `--json` output and MCP tool registration).

### Non-Goals
- Full interactive DjVu canvas reader rewrite (though adding `djvu-rs` lays the foundation for future direct DjVu viewing).
- Lossy/fuzzy JBIG2 symbol clustering that risks character-substitution artifacts (for example turning `6` into `8`).
- Bundling GPL C/C++ DjVuLibre binaries or spawning external subprocesses for DjVu decoding.
- Converting PDF back into DjVu (out of scope for this project).

### Anti-Goals (What Would Make This a Failure)
- Producing PDFs with character-substitution glitches in math or numbers.
- Bloating a 5 MB 400-page scanned DjVu book into a 150 MB PDF under the default or Ultra-Small preset.
- Freezing the GUI thread during conversion or leaking unbounded memory by decoding all pages into RAM before writing.
- Breaking Unicode copy/paste or text search in converted PDFs (missing `ToUnicode` CMap or misaligned OCR/DjVu word coordinates).
- Shipping any `unwrap()`/`expect()` panics on malformed or truncated DjVu files.

## 3. Constraints

- **Workspace & Rust standards:** Rust edition 2024, strictly following `rust-best-practices` (typed `thiserror`-style or manual `Error + Display + Send + Sync` errors, enums instead of boolean flags in public APIs, zero non-test `.unwrap()`/`.expect()`, zero `#[allow]` outside generated code, `cargo clippy --workspace --all-targets -- -D warnings` clean).
- **Licensing:** Pure Rust, permissive licenses only (MIT/Apache-2.0); zero GPL dependencies.
- **No external codec crates for CCITT G4 or JBIG2:** CCITT Group 4, JBIG2, and the MRC PDF page compositor are built in-house inside `ecclesia-core` (no `jbig2enc-rust`, no `fax`).
- **Existing crate boundaries:**
  - `ecclesia-core`: low-level lossless/MRC PDF codecs (CCITT G4, JBIG2, MRC PDF writer helpers) with zero OCR or UI dependencies, reusable later by `compress.rs` (Optimize PDF) and scan enhancement.
  - `ecclesia-features`: `djvu_convert` orchestration engine combining `djvu-rs`, `ecclesia-core` MRC/PDF codecs, and `ecclesia-features::ocr::AutoOcrEngine`.
  - `ecclesia-cli`: `djvu-convert` subcommand + `doc.djvu_convert` tool registry entry.
  - `ecclesia-app`: All Tools Converter UI integration, progress/cancellation, and localization keys in `app/locales/en.json`.
- **Verification:** Every converted PDF must open, render, and extract text/bookmarks cleanly through `ecclesia-mupdf` (Artifex MuPDF 1.28.7) in automated tests.

## 4. Approaches Considered

| Approach | Summary | Trade-offs | Decision |
|---|---|---|---|
| **A: Pure `djvu-rs` exporters + post-pass OCR** | Use `djvu-rs`'s built-in `write_pdf` / `write_epub` / `write_cbz` / `write_tiff` and run OCR as a second pass over the output PDF. | Fastest to ship and smallest code footprint, but `djvu-rs`'s built-in PDF export cannot match true 3-layer JBIG2/CCITT-G4 MRC compression ratios at high DPI and requires a second full PDF read/rewrite pass for OCR. | Not chosen |
| **B (Selected, In-House MRC variant): `djvu-rs` decoding & non-PDF formats + In-House MRC / CCITT G4 / JBIG2 PDF engine** | Use `djvu-rs` for battle-tested pure-Rust DjVu decoding (JB2, IW44, BZZ, `TXTz`, `NAVM`, `ANTz`) and non-PDF exports (EPUB 3, CBZ, TIFF, PNG/JPEG/WebP, TXT/MD), paired with an **in-house pure-Rust CCITT Group 4 encoder, in-house JBIG2 encoder, and parallel 3-layer MRC PDF writer** integrated directly with `AutoOcrEngine`. | Slightly larger initial implementation (~1,500-2,000 LOC for in-house codecs + MRC compositor), but guarantees zero glyph-substitution bugs, delivers DjVu-class tiny PDFs with full-DPI text sharpness, avoids extra external codec crates, and makes the CCITT G4 / JBIG2 / MRC codecs reusable across Optimize PDF and Enhance Scans. | **Selected** |
| **C: 100% in-house DjVu decoder + codecs** | Write ZP-coder, JB2, shared `Djbz`, IW44, BZZ, and indirect bundle decoders from scratch alongside the PDF codecs. | 6,000-10,000+ LOC of subtle bit-exact legacy decoder work with high risk of real-world DjVu book incompatibilities, duplicating what MIT-licensed `djvu-rs` already solves. | Rejected |
| **D: External DjVuLibre + `ocrmypdf` subprocess wrapper** | Shell out to external CLI binaries. | GPL licensing conflict, non-self-contained install, poor speed. | Rejected |

## 5. Architecture & Detailed Design

### 5.1 Crate Layout & Module Ownership

```text
crates/ecclesia-core/src/
  bilevel_codecs.rs          # Shared 1-bit bitmap type + CCITT Group 4 (ITU-T T.6) encoder
                             # + JBIG2 (ITU-T T.88) MQ arithmetic coder, Generic Region,
                             #   and exact-match Symbol Dictionary / Text Region encoder
  mrc_pdf.rs                 # 3-layer MRC PDF page compositor built on RawPdfWriter:
                             #   bi-level, 3-layer MRC (BG + FG + 1-bit mask), photo-only,
                             #   invisible Unicode text layer (ToUnicode CMap), /Outlines,
                             #   /Link annotations, and /Info metadata

crates/ecclesia-features/src/
  djvu_convert.rs            # Public DjVu conversion engine (single-file + batch),
                             # presets, bounded parallel worker pipeline, progress/cancel,
                             # djvu-rs decoding + non-PDF exporters (EPUB/CBZ/TIFF/PNG/JPEG/WebP/TXT/MD),
                             # MRC PDF assembly, and integrated AutoOcrEngine hook

crates/ecclesia-cli/src/
  args.rs / commands.rs      # `ecclesia-cli djvu-convert` subcommand + `--json` report
  ocr_tools.rs               # `doc.djvu_convert` JSON-Schema tool registration

crates/ecclesia-app/src/shell/
  all_tools_ui.rs            # Converter state signals (input files/folder, format, preset,
                             # advanced options, OCR mode, live progress, cancel token)
  all_tools_panels.rs        # DjVu Converter section inside Tool #2 (Export / Convert)
                             # + `.djvu`/`.djv` accepted in Tool #1 (Create PDF -> Multi-File)
```

### 5.2 In-House Bi-Level Codecs (`ecclesia-core::bilevel_codecs`)

All 1-bit masks are represented by a compact packed `BilevelBitmap` (`width: u32`, `height: u32`, `row_stride: usize`, `data: Vec<u8>`, MSB-first, `1` = foreground ink / black, `0` = background / white).

1. **CCITT Group 4 Encoder (ITU-T T.6):**
   - Pure-Rust 2D run-length Huffman encoder implementing Pass (`0001`), Horizontal (`001 + M(a0a1) + M(a1a2)`), and Vertical (`V(0)`, `VL(1..3)`, `VR(1..3)`) modes with standard ITU-T T.6 terminating/make-up tables and EOFB (`000000000001 000000000001`).
   - Emits PDF stream dictionary:
     `/Filter /CCITTFaxDecode /DecodeParms << /K -1 /Columns W /Rows H /BlackIs1 true /EndOfBlock true >>`.
   - Guaranteed 100% lossless, O(pixels) time, ~300 LOC, universally decodable by every PDF reader.

2. **JBIG2 Encoder (ITU-T T.88, PDF Fragment Format):**
   - Pure-Rust implementation of the ITU-T T.88 MQ arithmetic encoder (Annex E probability state table, byte-stuffing, clean flush).
   - **Mode 1 (`Jbig2Mode::LosslessGeneric`):** Immediate Lossless Generic Region segment (type `38`, Template 0 / 16-pixel adaptive context + TPGDON typical prediction skipping identical lines). 100% bit-exact, zero symbol-substitution risk, typically 1.4x-2.0x smaller than CCITT Group 4.
   - **Mode 2 (`Jbig2Mode::ExactSymbolDictionary`):** Extracts connected components (glyphs) from the 1-bit mask, deduplicates **bit-for-bit identical** (zero-mismatch) glyph bitmaps into a Symbol Dictionary segment (type `0`) with a Text Region segment (type `6`) plus a residual Generic Region for large graphics/rules. Supports optional shared `/JBIG2Globals` streams per batch of pages (e.g., 20-page chunks) so repeating characters across pages are stored once, delivering DjVu-class compression with **mathematically zero glyph-substitution errors**.
   - Emits PDF-compliant JBIG2 fragment streams (no file header, sequential organization, `EndOfPage` omitted as required by ISO 32000-1 Section 7.4.7) with `/Filter /JBIG2Decode` and optional `/DecodeParms << /JBIG2Globals N 0 R >>`.
   - Every JBIG2 encoding mode is validated in unit tests by round-tripping through `ecclesia-mupdf` and asserting exact pixel match against the input `BilevelBitmap`.

### 5.3 True 3-Layer MRC PDF Compositor (`ecclesia-core::mrc_pdf`)

Each decoded DjVu page is classified automatically into the cleanest PDF representation:

1. **Bi-Level Page (mask only, no background/foreground color):**
   - Single 1-bit XObject (`JBIG2Decode`, `CCITTFaxDecode`, or `FlateDecode`) drawn at full page box (`W_pt x H_pt`), `/ColorSpace /DeviceGray`, `/BitsPerComponent 1`, `/Decode [1 0]` (or `/BlackIs1 true`).
2. **Compound MRC Page (1-bit mask + BG color + FG color):**
   - **Background XObject (`ImBg`):** Subsampled RGB JPEG (`DCTDecode`, YCbCr 4:2:0) or lossless Flate (`Lossless` preset) drawn first covering the full page box.
   - **Foreground:**
     - **Fast path (uniform ink color, e.g., black text on tinted paper):** Single 1-bit `/ImageMask true` stencil XObject (`ImMask`) drawn with `r g b rg` fill color in the page content stream, avoiding foreground RGB image overhead.
     - **Multi-color foreground (colored headings/highlights/diagrams):** Subsampled RGB JPEG/Flate foreground XObject (`ImFg`) with `/Mask <ImMaskRef>` referencing the full-DPI 1-bit `JBIG2Decode`/`CCITTFaxDecode` mask XObject (standard PDF 1.3+ explicit mask, supported cleanly by MuPDF, Adobe Acrobat, Chrome/PDFium, and Apple Preview).
3. **Photo / Continuous-Tone Page (IW44 background only, no JB2 mask):**
   - Single RGB XObject (`DCTDecode` JPEG or `FlateDecode` for lossless) at the target DPI and quality.
4. **Fallback Path (Internal):**
   - If a DjVu page cannot be decomposed into clean MRC layers, automatically fall back to compositing the page via `djvu-rs` at the target DPI and encoding as high-clarity JPEG/Flate without failing the conversion. This fallback stays internal rather than adding an extra user-facing mode flag.

### 5.4 Fidelity: Searchable Text, Bookmarks, Links & Metadata

- **Invisible Searchable Text Layer (from DjVu `TXTz`/`TXTa` or OCR):**
  - Rendered before or after page graphics using PDF text rendering mode `3 Tr` (invisible, selectable, searchable).
  - Positioned accurately per word/line bounding box mapped from DjVu's bottom-up pixel coordinate system to PDF points (`pt = px * 72.0 / dpi`), scaling horizontal width (`Tz`) so drag-selection highlights match the underlying glyph boxes tightly.
  - Uses a CID Type0 font (or embedded minimal subset / standard font + full UTF-16BE `/ToUnicode` CMap) so Latin, Greek, Cyrillic, Hebrew, Arabic, math symbols, and accented characters copy and search accurately.
- **Bookmarks (`NAVM` -> PDF `/Outlines`):**
  - Preserves nested bookmark trees with exact destination pages (`[page_ref /Fit]`).
- **Hyperlinks (`ANTz`/`ANTa` -> PDF `/Link` annotations):**
  - Converts DjVu page-link and URI-link map areas into clickable PDF `/Annot /Subtype /Link` rectangles (both `/GoTo` internal page jumps and `/URI` web links).
- **Document Info:**
  - Copies title, author, subject, keywords (when present in DjVu metadata), and sets `/Creator (EcclesiaPDF DjVu Converter)`.

### 5.5 Presets, Output Formats, and OCR Modes

#### Output Formats (`DjvuOutputFormat`)
All formats supported by `djvu-rs` plus Markdown:
- `Pdf` (`.pdf`) - In-house MRC / JBIG2 / CCITT G4 / Raster PDF with text, bookmarks, links, optional OCR
- `Epub` (`.epub`) - EPUB 3 eBook supporting user-selectable layout (`EpubLayout::Fixed` default via `djvu-rs` preserving scanned page images + selectable text overlay, or `EpubLayout::Reflowable` generating clean reflowable XHTML chapters/paragraphs from embedded DjVu text or OCR + `NAVM` TOC via our workspace `zip` EPUB 3 packager)
- `Cbz` (`.cbz`) - Comic Book ZIP archive via `djvu-rs`
- `Tiff` (`.tiff`) - Multi-page TIFF via `djvu-rs` (supporting color/grayscale/bilevel)
- `Png` (folder of `page-0001.png`...) - Lossless per-page PNGs
- `Jpeg` (folder of `page-0001.jpg`...) - Compact per-page JPEGs
- `Webp` (folder of `page-0001.webp`...) - Modern compact per-page WebP images (builder confirms codec availability in workspace dependencies)
- `Text` (`.txt`) - Extracted embedded text or OCR text
- `Markdown` (`.md`) - Structured Markdown with page headings & bookmarks from extracted/OCR text

#### PDF Quality/Size Presets (`DjvuPdfPreset`)
| Preset | Mask Codec (1-bit) | Mask DPI | BG / FG Color DPI | Color Encoding | Typical Result |
|---|---|---|---|---|---|
| `UltraSmall` | JBIG2 (`ExactSymbolDictionary` + shared globals) | Native (up to 300) | Capped at 100 DPI | JPEG `q=55` | Smallest possible PDF, crisp text, tiny size |
| `Balanced` *(default)* | JBIG2 (`LosslessGeneric` or `ExactSymbolDictionary`) | Native (up to 400) | Capped at 150 DPI | JPEG `q=75` | Near-original DjVu fidelity & size |
| `HighClarity` | JBIG2 / CCITT G4 (lossless) | Native (up to 600) | Full native BG DPI | JPEG `q=90` | Maximum visual clarity for diagrams & print |
| `Lossless` | CCITT Group 4 (lossless) | Native (unchanged) | Full native BG DPI | Flate (lossless) | Zero lossy recompression, archival grade |

All preset parameters remain overridable via explicit `DjvuPdfOptions` (mask codec `Jbig2` / `CcittG4` / `Flate`, DPI override `Native` or `72..=600`, JPEG quality `40..=98`, page range, preserve bookmarks/links/text flags).

#### OCR Modes (`DjvuOcrMode`)
- `Off` (default): Keep existing DjVu `TXTz`/`TXTa` text only; run no OCR.
- `MissingTextOnly`: Keep existing DjVu text on pages that already contain non-empty text; run `AutoOcrEngine` (Windows OCR or Tesseract) on pages without text.
- `ForceAll`: Run `AutoOcrEngine` on every converted page, replacing any poor-quality legacy DjVu text layer.

OCR respects the user's configured `ocr_tesseract_path` setting (from `settings.toml`) and language list (e.g., `eng`, `eng+fra`).

**OCR Deskew & Coordinate Alignment (Builder Call):**
- To preserve bit-exact 1-bit `ExactSymbolDictionary` deduplication and lossless fidelity, OCR deskew never rotates the DjVu MRC image layers.
- When `DeskewMode::Auto` detects page skew on the temporary OCR bitmap, the converter inverse-rotates the recognized OCR word boxes back into native DjVu page coordinates (using rotated PDF `Tm` text matrices where needed) so drag-selection highlights remain tightly aligned with the un-rotated page ink.

### 5.6 Input Formats, Parallel Execution, Streaming Memory & Cancellation

- **Supported DjVu Container Types (Builder Call):** Supports single-page (`FORM:DJVU`), bundled multi-page (`FORM:DJVM`), and **indirect multi-file** (`FORM:DJVM` index referencing sibling `.djvu`/`.djbz` component files on disk).
  - File-path conversion opens documents with disk-backed component resolution (relative to the index directory); in-memory byte-slice conversion handles single-page and bundled `DJVM` documents and returns a typed error on indirect indices.
  - Under `ToolContext::with_root` (MCP / `ecclesia-cli run`), every resolved indirect component path is canonicalized and confined strictly within `--root` to prevent path traversal.
- Conversion runs on a bounded worker pool (`threads = options.threads.unwrap_or_else(available_parallelism).clamp(1, 16)`).
- Pages are processed in ordered chunks (e.g., batches of `max(threads * 2, 16)` pages):
  1. Decode page layers from `djvu-rs` in parallel (opening lightweight per-thread handles over the input path / shared bytes so decoding requires zero global lock).
  2. Encode 1-bit mask (JBIG2/CCITT G4) + BG/FG JPEG/Flate streams in parallel.
  3. If OCR is needed for that page, run `AutoOcrEngine` on the rendered grayscale/RGB page image in the same worker pass (eliminating a second PDF render pass!).
  4. Flush completed page objects sequentially into the PDF writer / archive writer and drop the decoded pixel buffers before starting the next batch.
- Progress callback (`DjvuConvertProgress { current_page, total_pages, stage, bytes_written_so_far }`) and atomic cancellation token (`Arc<AtomicBool>`) drive live UI progress and clean user cancellation, writing outputs atomically (`.tmp` -> rename) so cancelled/failed runs never leave corrupted files.

### 5.7 Batch Semantics, GUI & CLI Surfaces

#### Multi-Input & Batch Rules (Builder Call)
- **Single input + `-o <OUTPUT>`:** Writes one file (or output directory for per-page PNG/JPEG/WebP).
- **Multiple inputs or folder input:** Requires `--out-dir <DIR>` (passing multiple inputs with `-o <FILE>` is a clear CLI usage error; users who want a single merged PDF use `ecclesia-cli merge` or Tool #1 Create PDF -> Multi-File).
- **Folder discovery:** Top-level `.djvu`/`.djv` files by default, with opt-in `--recursive` mirroring subdirectory layout under `--out-dir`. Any sibling `.djvu` component files referenced by an indirect `FORM:DJVM` `DIRM` index in the same directory are automatically skipped so an indirect book converts once as a whole document rather than emitting broken per-page outputs.
- **Error & overwrite behavior:** Batch runs continue past per-file failures, collect per-file results in the final summary / JSON report, and return a non-zero CLI exit code if any file failed. Existing destination files are overwritten atomically (matching `ecclesia-cli ocr`, `compress`, and `export`).
- **MCP Tool (`doc.djvu_convert`):** Single-file contract (`path` + `output` / `out_dir` + conversion options, matching `doc.ocr` in `crates/ecclesia-cli/src/ocr_tools.rs`), confined to `ToolContext::root` including indirect sibling component resolution.

#### GUI (All Tools Converter)
- Inside **Tool #2 (`Export / Convert`)** in [all_tools_panels.rs](file:///c:/dev/EcclesiaPDF/crates/ecclesia-app/src/shell/all_tools_panels.rs), add a top-level source mode switch: **Active PDF** | **Convert DjVu** (automatically pre-selecting **Convert DjVu** if the active document or picked file is `.djvu`/`.djv`).
- Inside **Tool #1 (`Create PDF -> Multi-File`)**, also accept `.djvu`/`.djv` files and convert them through the default `Balanced` MRC pipeline so mixed file creation works seamlessly.
- The **Convert DjVu** panel exposes:
  - File picker (single `.djvu`/`.djv` or multi-file batch) + Folder batch option
  - Output Format selector (`PDF`, `EPUB 3`, `CBZ`, `TIFF`, `PNG`, `JPEG`, `WebP`, `Plain Text`, `Markdown`)
  - EPUB Layout selector (`Fixed Layout` default | `Reflowable`, shown when `EPUB 3` is selected)
  - Preset chips (`Ultra-Small`, `Balanced`, `High Clarity`, `Lossless`)
  - OCR toggle (`Off`, `Missing text only`, `Force all pages`) + language field (reusing our Tesseract status/setup helper when Tesseract is chosen and missing)
  - Collapsible Advanced options (Mask Codec, Target DPI, JPEG Quality, Page Range, Preserve Bookmarks & Links)
  - Live progress status (`Page X / N`, Cancel button) and completion summary (pages converted, input -> output size & % reduction, elapsed time, and **"Open in EcclesiaPDF"** button for PDF outputs).

#### CLI (`ecclesia-cli`)
```text
ecclesia-cli djvu-convert <INPUT>... [-o <OUTPUT> | --out-dir <DIR>] [OPTIONS]

Options:
  --format <pdf|epub|cbz|tiff|png|jpg|webp|txt|md>  Output format (inferred from -o if omitted; default: pdf)
  --epub-layout <fixed|reflowable>                  EPUB 3 layout mode (default: fixed)
  --preset <ultra-small|balanced|high-clarity|lossless>  PDF preset (default: balanced)
  --mask-codec <jbig2|ccitt|flate>                  Override 1-bit mask codec
  --dpi <native|72..600>                            Override target resolution
  --quality <40..98>                                Override JPEG quality
  --pages <RANGE>                                   1-based page range, e.g. "1-10,15"
  --ocr <off|missing|force>                         OCR mode (default: off)
  --lang <CODES>                                    OCR language(s), e.g. "eng+deu"
  --ocr-engine <auto|tesseract|windows>             OCR backend (default: auto)
  --no-bookmarks                                    Skip NAVM outline conversion
  --no-links                                        Skip ANTz/ANTa link conversion
  --no-text-layer                                   Skip invisible searchable text layer
  --threads <N>                                     Worker thread count (default: CPU count)
  --recursive                                       Recurse into subdirectories for folder inputs
  --json                                            Emit structured JSON conversion report
```

Also registered in `ecclesia-cli`'s `ToolRegistry` as `doc.djvu_convert` for scripted `run` and MCP invocations.

## 6. Left to the Builder

- Exact `djvu-rs` crate version pin (latest compatible MIT release on crates.io) and exact `djvu-rs` API method signatures after adding it to workspace `Cargo.toml` (inspecting whether `djvu-rs` exposes raw decoded JB2/IW44 layers directly or via `segment` / `djvu_render`, and wiring our MRC extractor cleanly to whichever method gives exact 1-bit mask + BG/FG separation without redundant work).
- Exact JPEG encoding path (reusing existing image/JPEG crate already in workspace dependency tree or adding minimal pure-Rust `jpeg-encoder` if not yet present) and verifying whether WebP encoding is already available in workspace dependencies.
- Exact UI layout polish, locale string keys in `app/locales/en.json`, and unit/integration test fixture construction (synthetic DjVu files generated via `djvu-rs` encoder in tests covering bi-level, 3-layer compound MRC, photo-only, embedded `TXTz`, `NAVM` bookmarks, and OCR modes, round-trip verified with `ecclesia-mupdf`).
