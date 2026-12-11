# Built-In DjVu Converter & Ebook/Document-to-PDF Converter Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build a blazing-fast, completely built-in DjVu multi-format converter (in-house 3-layer MRC + CCITT Group 4 + JBIG2 PDF engine, Fixed/Reflowable EPUB 3, CBZ, Multi-page TIFF, PNG/JPEG/WebP, Plain Text, Markdown, with optional OCR) AND a built-in vector Ebook/Document-to-PDF converter (`.epub`, `.mobi`, `.prc`, `.fb2`, `.xps`, `.oxps`, `.cbz`, `.svg`) integrated into EcclesiaPDF's All Tools Converter UI, `ecclesia-cli`, and MCP `ToolRegistry`.

**Architecture:** Vendor MIT-licensed `djvu-rs v0.9.0` into `third_party/djvu-rs` (adapted cleanly to workspace-cached dependencies so the entire workspace compiles 100% offline with zero new crates.io fetches) and expose direct MRC layer decoding. Build reusable, pure-Rust CCITT Group 4, JBIG2 (MQ + Generic Region + Exact-Match Symbol Dictionary with `/JBIG2Globals`), Multi-page TIFF, 3-layer MRC PDF compositor, and MuPDF-backed vector Ebook-to-PDF modules in `ecclesia-core`. Orchestrate bounded multi-core DjVu conversion and inverse-rotated deskew OCR in `ecclesia-features::djvu_convert`, then surface both converters uniformly in `ecclesia-cli` / MCP and `ecclesia-app` All Tools.

**Tech Stack:** Rust 2024 (`rust-version = "1.99"`), vendored MIT `djvu-rs v0.9.0`, `ecclesia-core` (`RawPdfWriter`, `flate2`, `image 0.25`, `image-webp 0.2`, `png 0.18`, `zip 9.5`), Artifex MuPDF `1.28.7` (`ecclesia-mupdf::Writer`), `ecclesia-features::ocr::AutoOcrEngine`, `nsh-core` / `nsh-base` 0.9.0.

**Spec:** `docs/superpowers/specs/2026-12-10-djvu-converter-design.md` (extended per user request to include EPUB/MOBI/FB2/XPS/CBZ/SVG -> vector PDF conversion alongside DjVu conversion, and user-selectable `EpubLayout::Fixed` [default] vs `EpubLayout::Reflowable`).

## Global Constraints

- Rust edition 2024, `rust-best-practices` strictly enforced: typed `Error + Display + Send + Sync + 'static` errors, enums instead of `bool` parameters in public APIs, `#[must_use]` on pure functions and error types, `///` doc comments on all public items (`missing_docs = "warn"`, `unreachable_pub = "deny"`), zero non-test `.unwrap()`/`.expect()`, zero `#[allow]` outside generated code.
- Zero Unicode em dashes (U+2014) anywhere in code, docs, or locale files.
- Permissive licenses only (MIT/Apache-2.0); zero GPL dependencies; zero external codec crates for CCITT G4 or JBIG2 (`no jbig2enc-rust`, `no fax`); builds 100% offline using workspace-cached crates in `Cargo.lock`.
- Always prepend `$env:PATH = "$env:USERPROFILE\.cargo\bin;$env:PATH"` before every `cargo` command; never run concurrent `cargo` commands; never run `cargo clean`; never kill running `ecclesiapdf.exe`.
- Every converted PDF must open, render, and extract text/bookmarks cleanly through `ecclesia-mupdf` in automated tests.
- Never commit or push to GitHub unless explicitly requested by the user (local commits during SDD only if working on a feature branch; here we work cleanly in `C:\dev\EcclesiaPDF` without pushing and keep changes clean and reviewable).

## Review Focus

1. **Indirect multi-file DjVu path traversal & folder-batch duplicate conversion:** An indirect `FORM:DJVM` `DIRM` index referencing `../secret.djvu` must be rejected under `ToolContext::root`, and folder batch must skip sibling `.djvu` component files owned by an index so it converts the book once. (Pinned in Task 4 & Task 5 tests.)
2. **Malformed/truncated DjVu or zero-dimension pages:** Truncated `AT&TFORM` bytes, missing `INFO` chunks, or 0x0 dimensions must return typed `Err(...)`, never panic or divide by zero. (Pinned in Task 2 & Task 4 tests.)
3. **Bit-exact 1-bit codec edge cases:** All-white, all-black, 1x1, non-multiple-of-8 widths (e.g., 13x7, 317x19), and repeating glyph grids must round-trip bit-identically through both CCITT G4 and JBIG2 (Generic + Exact Symbol Dictionary + shared `/JBIG2Globals`) when decoded by `ecclesia-mupdf`. (Pinned in Task 2 tests.)
4. **OCR deskew inverse-rotation coordinate fidelity:** Recognizing a slightly tilted scan with `DeskewMode::Auto` must keep MRC layers un-rotated while mapping OCR word boxes back onto the un-rotated page coordinates within tolerance. (Pinned in Task 3 & Task 4 tests.)
5. **Cancellation & atomic output hygiene:** Cancelling a conversion mid-batch must stop promptly, return `DjvuConvertError::Cancelled`, and leave no partial `.tmp` or corrupt destination file behind. (Pinned in Task 4 tests.)

---

### Task 1: Vendor MIT `djvu-rs v0.9.0` into `third_party/djvu-rs` & Expose MRC Layer Extractor

**Files:**
- Create: `third_party/djvu-rs/**` (copied from `djvu-rs v0.9.0`, MIT license preserved)
- Modify: `third_party/djvu-rs/Cargo.toml`
- Modify: `third_party/djvu-rs/src/iw44_new.rs` (replace `wide::i32x8` in 2 functions with `[i32; 8]` scalar auto-vectorized loops)
- Modify: `third_party/djvu-rs/src/djvu_render.rs` (add `pub struct DecodedMrcLayers`, `pub enum DecodedForeground`, `pub fn decode_mrc_layers(&DjVuPage, bool) -> Result<DecodedMrcLayers, RenderError>`)
- Modify: `third_party/djvu-rs/src/djvu_document.rs` (expose `pub fn indirect_component_names(&self) -> Vec<String>` for folder-batch component exclusion)
- Modify: `Cargo.toml` (`[workspace.dependencies]` add `djvu-rs = { path = "third_party/djvu-rs", default-features = false, features = ["std", "epub"] }`, `image = { version = "0.25", default-features = false, features = ["jpeg", "png", "gif"] }`, `image-webp = "0.2"`, `png = "0.18"`, `thiserror = "2"`)

**Interfaces:**
- Produces:
  - `djvu_rs::djvu_document::{DjVuDocument, DjVuPage, DjVuBookmark, DocError}` with `DjVuDocument::parse(&[u8])`, `DjVuDocument::parse_with_resolver(&[u8], impl Fn(&str) -> Result<Vec<u8>, DocError>)`, and `DjVuDocument::indirect_component_names(&self) -> Vec<String>`
  - `djvu_rs::djvu_render::{DecodedMrcLayers, DecodedForeground, decode_mrc_layers, render_pixmap, RenderOptions, RenderError}`
  - `djvu_rs::text::{TextLayer, TextZone, TextZoneKind}`, `djvu_rs::annotation::{Annotation, MapArea, Shape}`, `djvu_rs::metadata::DjVuMetadata`
  - `djvu_rs::epub::djvu_to_epub`

- [ ] **Step 1: Copy `djvu-rs v0.9.0` source & MIT `LICENSE` into `third_party/djvu-rs`** (exclude `.git`, `src/bin`, `benches`, `tests/corpus`, `references`, `fuzz`).
- [ ] **Step 2: Adapt `third_party/djvu-rs/Cargo.toml` and `iw44_new.rs` / `pdf.rs` / `epub.rs` to workspace-cached crates (`thiserror = "2"`, `miniz_oxide = "0.8"`, `zune-jpeg = "0.5"`, `png = "0.18"`, `zip = "9.5"`, `image = { version = "0.25", default-features = false, features = ["jpeg", "png"] }`)** so zero crates.io network access is needed.
- [ ] **Step 3: Add `DecodedMrcLayers`, `DecodedForeground`, `decode_mrc_layers` in `djvu_render.rs` and `indirect_component_names` in `djvu_document.rs`**, applying `INFO` page rotation consistently to `mask`, `bg`, and `fg` so all returned layers share the page's display orientation.
- [ ] **Step 4: Write unit tests in `third_party/djvu-rs/src/djvu_render.rs`** verifying `decode_mrc_layers` on synthetic bi-level, IW44 photo-only, and rotated pages, plus `indirect_component_names` on a synthetic indirect `DIRM` index.
- [ ] **Step 5: Verify**
  Run: `$env:PATH = "$env:USERPROFILE\.cargo\bin;$env:PATH"; cargo test --manifest-path C:\dev\EcclesiaPDF\Cargo.toml -p djvu-rs --lib`
  Expected: PASS (0 failures, 0 warnings).

---

### Task 2: In-House CCITT Group 4, JBIG2, and Multi-Page TIFF Codecs (`ecclesia-core`)

**Files:**
- Create: `crates/ecclesia-core/src/bilevel_codecs.rs`
- Modify: `crates/ecclesia-core/src/lib.rs` (export `pub mod bilevel_codecs;`)
- Modify: `crates/ecclesia-core/Cargo.toml` (add `image.workspace = true`)

**Interfaces:**
- Produces in `ecclesia_core::bilevel_codecs`:
  - `pub enum BilevelCodecError { InvalidDimensions(String), BufferLengthMismatch { expected: usize, actual: usize }, EncodingFailed(String) }`
  - `pub struct BilevelBitmap { width: u32, height: u32, row_stride: usize, data: Vec<u8> }` (`1` = ink/black, `0` = white, MSB-first) with `try_new`, `from_bytes_threshold`, `get_pixel`, `set_pixel`, `width`, `height`, `row_stride`, `as_bytes`, `is_empty_ink`
  - `pub enum MaskCodec { Jbig2, CcittG4, Flate }`
  - `pub enum Jbig2Mode { LosslessGeneric, ExactSymbolDictionary }`
  - `pub struct Jbig2EncodedPage { pub page_stream: Vec<u8> }`
  - `pub struct Jbig2EncodedBatch { pub globals: Option<Vec<u8>>, pub pages: Vec<Vec<u8>> }`
  - `pub fn encode_ccitt_g4(bitmap: &BilevelBitmap) -> Result<Vec<u8>, BilevelCodecError>`
  - `pub fn encode_jbig2_page(bitmap: &BilevelBitmap, mode: Jbig2Mode) -> Result<Vec<u8>, BilevelCodecError>`
  - `pub fn encode_jbig2_batch(bitmaps: &[&BilevelBitmap], mode: Jbig2Mode) -> Result<Jbig2EncodedBatch, BilevelCodecError>`
  - `pub enum TiffPageData<'a> { Bilevel(&'a BilevelBitmap), Gray8 { width: u32, height: u32, pixels: &'a [u8] }, Rgb8 { width: u32, height: u32, pixels: &'a [u8] } }`
  - `pub struct TiffPageInput<'a> { pub data: TiffPageData<'a>, pub dpi_x: u32, pub dpi_y: u32 }`
  - `pub fn write_multipage_tiff(pages: &[TiffPageInput<'_>]) -> Result<Vec<u8>, BilevelCodecError>`

- [ ] **Step 1: Write failing unit tests in `crates/ecclesia-core/src/bilevel_codecs.rs`** covering:
  - `ccitt_g4_round_trips_bit_exact_through_mupdf` (all-white, all-black, 1x1, 13x7 checkerboard, 317x64 synthetic text/lines embedded in a minimal PDF `/CCITTFaxDecode` XObject and decoded back via `ecclesia_mupdf::Document`)
  - `jbig2_generic_round_trips_bit_exact_through_mupdf` (same patterns via `/JBIG2Decode`)
  - `jbig2_exact_symbol_dict_and_shared_globals_round_trip_bit_exact_through_mupdf` (2-page document with repeated identical glyph blocks + large line graphic, verifying both bit-exact pixels AND smaller total size than CCITT G4)
  - `multipage_tiff_writes_valid_bilevel_and_rgb_ifds` (verifies header, IFD chain, CCITT G4 compression tag=4 for bilevel, Deflate tag=8 for RGB, and decodable via `ecclesia_mupdf::Document`)
  - `invalid_dimensions_return_typed_errors` (0x10, truncated buffer)
- [ ] **Step 2: Implement `BilevelBitmap`, ITU-T T.6 CCITT Group 4 encoder, ITU-T T.88 MQ arithmetic coder + Generic Region (Template 0 + TPGDON) + Exact-Match Connected-Component Symbol Dictionary / Text Region with cross-page `/JBIG2Globals`, and Multi-page TIFF IFD writer.**
- [ ] **Step 3: Verify**
  Run: `$env:PATH = "$env:USERPROFILE\.cargo\bin;$env:PATH"; cargo test --manifest-path C:\dev\EcclesiaPDF\Cargo.toml -p ecclesia-core --lib bilevel_codecs`
  Expected: PASS (all tests green, 0 warnings).

---

### Task 3: 3-Layer MRC PDF Compositor (`mrc_pdf.rs`) & Vector Ebook/Document-to-PDF Engine (`ebook_pdf.rs`)

**Files:**
- Create: `crates/ecclesia-core/src/mrc_pdf.rs`
- Create: `crates/ecclesia-core/src/ebook_pdf.rs`
- Modify: `crates/ecclesia-core/src/lib.rs` (export `pub mod mrc_pdf;` and `pub mod ebook_pdf;`)
- Modify: `crates/ecclesia-core/src/create_pdf.rs` (route `.epub`, `.mobi`, `.prc`, `.fb2`, `.xps`, `.oxps`, `.cbz`, `.svg` in `file_to_pdf_bytes` through `ebook_pdf::convert_ebook_file_to_pdf`)

**Interfaces:**
- Consumes: `bilevel_codecs::{BilevelBitmap, MaskCodec, Jbig2Mode, encode_ccitt_g4, encode_jbig2_batch}`, `page_ops::pdf_doc::{RawPdfWriter, PdfVal, StreamEncoding, make_stream, PdfDocError}`, `ecclesia_mupdf::{Document, Writer, OutlineItem}`, `formats::{ReflowStyle, build_reflow_css}`.
- Produces:
  - In `ecclesia_core::mrc_pdf`:
    - `pub enum MrcForeground { UniformRgb([u8; 3]), ImageRgb { width: u32, height: u32, rgb: Vec<u8> } }`
    - `pub enum MrcPageContent { Bilevel { mask: BilevelBitmap, ink_rgb: [u8; 3] }, Compound { mask: BilevelBitmap, bg_width: u32, bg_height: u32, bg_rgb: Vec<u8>, fg: MrcForeground }, ContinuousTone { width: u32, height: u32, rgb: Vec<u8> } }`
    - `pub struct MrcTextWord { pub text: String, pub x_pt: f32, pub y_pt: f32, pub width_pt: f32, pub height_pt: f32, pub angle_deg: f32 }`
    - `pub enum MrcLinkTarget { Page(usize), Uri(String) }`
    - `pub struct MrcLinkAnnot { pub rect_pt: [f32; 4], pub target: MrcLinkTarget }`
    - `pub struct MrcOutlineNode { pub title: String, pub page_index: Option<usize>, pub children: Vec<MrcOutlineNode> }`
    - `pub struct MrcDocMetadata { pub title: Option<String>, pub author: Option<String>, pub subject: Option<String>, pub keywords: Option<String>, pub creator: String }`
    - `pub struct MrcPageSpec { pub width_pt: f32, pub height_pt: f32, pub content: MrcPageContent, pub words: Vec<MrcTextWord>, pub links: Vec<MrcLinkAnnot> }`
    - `pub struct MrcPdfOptions { pub mask_codec: MaskCodec, pub jbig2_mode: Jbig2Mode, pub jpeg_quality: u8, pub lossless_color: bool, pub shared_jbig2_batch_size: usize }`
    - `pub fn build_mrc_pdf(pages: &[MrcPageSpec], outlines: &[MrcOutlineNode], metadata: &MrcDocMetadata, options: &MrcPdfOptions) -> Result<Vec<u8>, PdfDocError>`
  - In `ecclesia_core::ebook_pdf`:
    - `pub struct EbookPdfOptions { pub paper: PdfPaperSize, pub orientation: PageOrientation, pub margins_pt: [f32; 4], pub font_size_pt: f32, pub font_family: Option<String>, pub pages: Option<Vec<usize>> }`
    - `pub struct EbookConvertReport { pub page_count: usize, pub input_bytes: u64, pub output_bytes: u64, pub outline_entries: usize }`
    - `pub fn is_mupdf_ebook_or_doc_ext(ext: &str) -> bool` (`.epub`, `.mobi`, `.prc`, `.fb2`, `.xps`, `.oxps`, `.cbz`, `.svg`)
    - `pub fn convert_ebook_bytes_to_pdf(bytes: &[u8], hint: &str, options: &EbookPdfOptions) -> Result<(Vec<u8>, EbookConvertReport), PdfDocError>`
    - `pub fn convert_ebook_file_to_pdf(input: &Path, options: &EbookPdfOptions) -> Result<(Vec<u8>, EbookConvertReport), PdfDocError>`
    - `pub fn convert_ebook_to_pdf_file(input: &Path, output: &Path, options: &EbookPdfOptions) -> Result<EbookConvertReport, PdfDocError>`

- [ ] **Step 1: Write failing tests in `mrc_pdf.rs` and `ebook_pdf.rs`** covering:
  - `mrc_pdf_renders_bilevel_compound_uniform_compound_multicolor_and_photo_pages` (verifies `ecclesia_mupdf::Document` opens, renders non-blank accurate colors, and MRC compound PDF is substantially smaller than flat JPEG at equivalent 300 DPI clarity)
  - `mrc_pdf_embeds_unicode_searchable_text_with_rotated_tm_outlines_and_links` (verifies Latin + Greek + accented text extraction, rotated word matrix, nested `/Outlines`, and `/GoTo` + `/URI` links via `ecclesia_mupdf`)
  - `ebook_pdf_converts_epub_fb2_svg_and_cbz_to_vector_pdfs_with_outlines` (builds minimal in-memory EPUB 3 zip with chapter + TOC, FB2 XML, and SVG, converts to vector PDF, checks exact paper dimensions, real extractable text, and preserved outline count)
- [ ] **Step 2: Implement `mrc_pdf.rs`** (JPEG via `image::codecs::jpeg::JpegEncoder`, Flate lossless RGB, `/ImageMask true` fast path & `/Mask` multicolor path, CID/Identity or Type1+`ToUnicode` Unicode invisible `3 Tr` text layer with `Tm` rotation support, `/Outlines`, `/Link` annotations, `/Info`).
- [ ] **Step 3: Implement `ebook_pdf.rs`** using `ecclesia_mupdf::{Document, Writer}` with `doc.layout(...)`, custom reflow CSS (`margins_pt`, `font_family`), page-range filtering, outline preservation onto the written PDF (via `RawPdfWriter` outline injection when `Writer` drops reflowable TOCs), and atomic write helper; update `create_pdf::file_to_pdf_bytes`.
- [ ] **Step 4: Verify**
  Run: `$env:PATH = "$env:USERPROFILE\.cargo\bin;$env:PATH"; cargo test --manifest-path C:\dev\EcclesiaPDF\Cargo.toml -p ecclesia-core --lib "mrc_pdf|ebook_pdf|create_pdf"`
  Expected: PASS (0 failures, 0 warnings).

---

### Task 4: Built-In DjVu Multi-Format Converter & Parallel OCR Engine (`crates/ecclesia-features/src/djvu_convert.rs`)

**Files:**
- Create: `crates/ecclesia-features/src/djvu_convert.rs`
- Modify: `crates/ecclesia-features/src/lib.rs` (export `pub mod djvu_convert;`)
- Modify: `crates/ecclesia-features/Cargo.toml` (add `djvu-rs.workspace = true`, `image.workspace = true`, `image-webp.workspace = true`, `png.workspace = true`)

**Interfaces:**
- Consumes: `djvu_rs::*`, `ecclesia_core::{bilevel_codecs, mrc_pdf}`, `crate::ocr::{AutoOcrEngine, DeskewMode, DeterministicTestEngine, OcrConfig, OcrEngine, PageImageInput, PixelFormat, PreprocessConfig, TesseractCliEngine, WindowsOcrEngine, preprocess_image}`.
- Produces in `ecclesia_features::djvu_convert`:
  - `pub enum DjvuConvertError { Io(std::io::Error), Decode(String), Pdf(String), Encode(String), Ocr(String), InvalidOption(String), PathTraversal(String), Cancelled }`
  - `pub enum DjvuOutputFormat { Pdf, Epub, Cbz, Tiff, Png, Jpeg, Webp, Text, Markdown }` (with `FromStr`, `extension()`, `is_directory_output()`, `ALL`)
  - `pub enum EpubLayout { Fixed, Reflowable }` (`#[default] Fixed`)
  - `pub enum DjvuPdfPreset { UltraSmall, Balanced, HighClarity, Lossless }` (`#[default] Balanced`)
  - `pub enum DpiTarget { Native, Fixed(u32) }`
  - `pub enum DjvuOcrMode { Off, MissingTextOnly, ForceAll }` (`#[default] Off`)
  - `pub enum DjvuOcrBackend { Auto, Tesseract, Windows, Test(String) }`
  - `pub struct DjvuConvertOptions { pub format: DjvuOutputFormat, pub epub_layout: EpubLayout, pub preset: DjvuPdfPreset, pub mask_codec: Option<MaskCodec>, pub dpi: DpiTarget, pub jpeg_quality: Option<u8>, pub pages: Option<Vec<usize>>, pub preserve_bookmarks: bool, pub preserve_links: bool, pub preserve_text: bool, pub ocr_mode: DjvuOcrMode, pub ocr_languages: Vec<String>, pub ocr_backend: DjvuOcrBackend, pub ocr_tesseract_path: Option<PathBuf>, pub threads: Option<usize>, pub allowed_root: Option<PathBuf> }`
  - `pub struct DjvuConvertProgress { pub current_page: usize, pub total_pages: usize, pub stage: String, pub bytes_written: u64 }`
  - `pub struct DjvuConvertReport { pub input: PathBuf, pub output: PathBuf, pub format: DjvuOutputFormat, pub total_pages: usize, pub converted_pages: usize, pub pages_ocred: usize, pub mrc_pages: usize, pub input_bytes: u64, pub output_bytes: u64, pub elapsed_ms: u64 }`
  - `pub struct DjvuBatchFileOutcome { pub input: PathBuf, pub output: Option<PathBuf>, pub report: Option<DjvuConvertReport>, pub error: Option<String> }`
  - `pub struct DjvuBatchReport { pub outcomes: Vec<DjvuBatchFileOutcome>, pub succeeded: usize, pub failed: usize }`
  - `pub fn inverse_rotate_ocr_box(box_px: [f32; 4], img_w: f32, img_h: f32, skew_deg: f32) -> ([f32; 4], f32)`
  - `pub fn discover_djvu_inputs(inputs: &[PathBuf], recursive: bool) -> Result<Vec<PathBuf>, DjvuConvertError>` (skips sibling indirect `DIRM` components!)
  - `pub fn convert_djvu_file(input: &Path, output: &Path, options: &DjvuConvertOptions, progress: Option<&(dyn Fn(DjvuConvertProgress) + Send + Sync)>, cancel: Option<&AtomicBool>) -> Result<DjvuConvertReport, DjvuConvertError>`
  - `pub fn convert_djvu_batch(inputs: &[PathBuf], out_dir: &Path, recursive: bool, options: &DjvuConvertOptions, progress: Option<&(dyn Fn(usize, usize, &Path, DjvuConvertProgress) + Send + Sync)>, cancel: Option<&AtomicBool>) -> Result<DjvuBatchReport, DjvuConvertError>`

- [ ] **Step 1: Write failing unit/integration tests in `crates/ecclesia-features/src/djvu_convert.rs`** covering:
  - `converts_djvu_to_pdf_across_all_four_presets_and_verifies_with_mupdf` (synthetic DjVu with JB2 text mask + BG44 color + `TXTa` text + `NAVM` outline; asserts `UltraSmall` and `Balanced` render cleanly in MuPDF, preserve text & bookmarks, and `UltraSmall` is compact)
  - `converts_djvu_to_all_supported_formats` (EPUB Fixed, EPUB Reflowable, CBZ, Multi-page TIFF, PNG folder, JPEG folder, WebP folder, Plain Text, Markdown)
  - `ocr_missing_and_force_modes_inject_searchable_text_with_inverse_deskew` (uses `DjvuOcrBackend::Test("Recognized DjVu Text")`, tests `inverse_rotate_ocr_box` round-trip accuracy, verifies OCR text in PDF, Fixed EPUB, Reflowable EPUB, and TXT)
  - `indirect_djvu_resolves_siblings_confines_to_root_and_batch_skips_components` (creates indirect `DIRM` index + sibling component + `../escape.djvu` traversal test)
  - `malformed_input_and_cancellation_fail_cleanly_without_leaving_temp_files`
- [ ] **Step 2: Implement `djvu_convert.rs`** with bounded multi-core `std::thread::scope` batching, MRC layer downsampling for BG/FG color caps (100 DPI for `UltraSmall`, 150 DPI for `Balanced`, full native for `HighClarity`/`Lossless`), Fixed & Reflowable EPUB 3 writers (using `djvu-rs` for Fixed without OCR and our clean `zip` EPUB 3 builder for Fixed+OCR and Reflowable), CBZ/TIFF/PNG/JPEG/WebP/TXT/MD writers, atomic temp-file writes, and `discover_djvu_inputs`.
- [ ] **Step 3: Verify**
  Run: `$env:PATH = "$env:USERPROFILE\.cargo\bin;$env:PATH"; cargo test --manifest-path C:\dev\EcclesiaPDF\Cargo.toml -p ecclesia-features --lib djvu_convert`
  Expected: PASS (0 failures, 0 warnings).

---

### Task 5: CLI (`ecclesia-cli`) & MCP Tool Registry (`doc.djvu_convert`, `doc.convert_to_pdf`)

**Files:**
- Modify: `crates/ecclesia-cli/src/args.rs` (add `Command::DjvuConvert`, `Command::ConvertPdf`, help text, flag parsing, validation rejecting multiple inputs with `-o`)
- Modify: `crates/ecclesia-cli/src/commands.rs` (implement execution + human & `--json` output for `DjvuConvert` and `ConvertPdf`)
- Modify: `crates/ecclesia-cli/src/ocr_tools.rs` (register `doc.djvu_convert` and `doc.convert_to_pdf` in `register_feature_tools` with strict `ToolContext::root` confinement)

**Interfaces:**
- Consumes: `ecclesia_features::djvu_convert::*`, `ecclesia_core::ebook_pdf::*`.
- Produces:
  - CLI subcommands: `ecclesia-cli djvu-convert <INPUT>... [-o <OUTPUT> | --out-dir <DIR>] ...` and `ecclesia-cli convert-pdf <INPUT>... [-o <OUTPUT> | --out-dir <DIR>] ...`
  - MCP / `ecclesia-cli run` tools: `doc.djvu_convert`, `doc.convert_to_pdf`

- [ ] **Step 1: Write failing tests in `crates/ecclesia-cli`** covering:
  - Argument parsing for `djvu-convert` (all flags including `--epub-layout`, `--preset`, `--mask-codec`, `--ocr`, `--recursive`, `--json`) and `convert-pdf` (`--paper`, `--orientation`, `--margin`, `--font-size`, `--font-family`)
  - Multiple inputs + `-o <FILE>` returns clear CLI usage error
  - End-to-end `run_cli_with_io` for `djvu-convert --json` and `convert-pdf --json` on temp fixtures
  - `build_full_tool_registry()` executes `doc.djvu_convert` and `doc.convert_to_pdf` and rejects `..` escape outside `ToolContext::with_root`
- [ ] **Step 2: Implement CLI args, command handlers, and MCP tool registrations.**
- [ ] **Step 3: Verify**
  Run: `$env:PATH = "$env:USERPROFILE\.cargo\bin;$env:PATH"; cargo test --manifest-path C:\dev\EcclesiaPDF\Cargo.toml -p ecclesia-cli`
  Expected: PASS (0 failures, 0 warnings).

---

### Task 6: GUI Integration in All Tools Converter (`ecclesia-app`)

**Files:**
- Modify: `crates/ecclesia-app/src/shell/all_tools_ui.rs` (add `ConverterSourceMode { ActivePdf, ConvertDjvu, EbookToPdf }`, DjVu converter state signals, Ebook-to-PDF state signals, live progress + `Arc<AtomicBool>` cancel token, last converted output path for "Open in EcclesiaPDF")
- Modify: `crates/ecclesia-app/src/shell/all_tools_panels.rs` (upgrade `panel_02_export_pdf` with the 3-mode Converter UI; extend `panel_01_create_pdf` Multi-File picker & handler to include `.djvu`, `.djv`, `.epub`, `.mobi`, `.prc`, `.fb2`, `.xps`, `.oxps`, `.cbz`, `.svg`; reuse `ocr_tesseract_path` setting & Tesseract setup hint when OCR is enabled)

**Interfaces:**
- Consumes: `ecclesia_features::djvu_convert::*`, `ecclesia_core::ebook_pdf::*`, `crate::settings::Live` (`ocr_tesseract_path`), `crate::workspaces::Workspaces`.
- Produces: Complete native GUI for DjVu multi-format conversion (single file + batch folder, all 9 formats, Fixed/Reflowable EPUB 3 toggle, 4 PDF presets, OCR controls, Advanced options, live progress & cancellation, Open Output button) and Ebook/Document -> PDF conversion inside All Tools.

- [ ] **Step 1: Add unit tests in `crates/ecclesia-app/src/shell/all_tools_ui.rs`** verifying default converter state (`EpubLayout::Fixed`, `DjvuPdfPreset::Balanced`, `DjvuOcrMode::Off`), format/preset option mapping, and file-extension routing for `.djvu`/`.epub`/`.mobi`.
- [ ] **Step 2: Implement `all_tools_ui.rs` state & `all_tools_panels.rs` UI panels** cleanly without blocking the UI thread (all conversions run inside `blocking(...)` with progress channel/signal updates and atomic cancel token).
- [ ] **Step 3: Verify**
  Run: `$env:PATH = "$env:USERPROFILE\.cargo\bin;$env:PATH"; cargo test --manifest-path C:\dev\EcclesiaPDF\Cargo.toml -p ecclesia-app --lib`
  Expected: PASS (0 failures, 0 warnings).

---

### Task 7: Whole-Branch Verification, Clippy & Final Quality Review

- [ ] **Step 1: Run full workspace tests sequentially**
  - `cargo test --manifest-path C:\dev\EcclesiaPDF\Cargo.toml -p djvu-rs --lib`
  - `cargo test --manifest-path C:\dev\EcclesiaPDF\Cargo.toml -p ecclesia-core --lib`
  - `cargo test --manifest-path C:\dev\EcclesiaPDF\Cargo.toml -p ecclesia-features --lib djvu_convert`
  - `cargo test --manifest-path C:\dev\EcclesiaPDF\Cargo.toml -p ecclesia-cli`
  - `cargo test --manifest-path C:\dev\EcclesiaPDF\Cargo.toml -p ecclesia-app --lib`
- [ ] **Step 2: Run full workspace clippy with warnings denied**
  - `cargo clippy --manifest-path C:\dev\EcclesiaPDF\Cargo.toml --workspace --all-targets -- -D warnings`
- [ ] **Step 3: Verify zero Unicode em dashes (`U+2014`) across all created/modified files.**
- [ ] **Step 4: Dispatch fresh whole-branch code reviewer subagent (`research`)** to audit spec compliance, `rust-best-practices`, security/path confinement, and edge cases; fix any Important/Critical findings and re-verify!
