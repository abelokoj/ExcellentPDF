# ADR 0003: Upstream Artifex MuPDF with EcclesiaPDF Patch Series

- **Status:** accepted (updated 2026-12-02: decoupled from SumatraPDF onto upstream Artifex MuPDF 1.28.7)
- **Date:** 2026-11-09 (revised 2026-12-02)
- **Decision:** D3 (plan §3)

## Context

EcclesiaPDF originally imported MuPDF 1.28.5 from SumatraPDF's downstream fork (`third_party/sumatra/` + 76 SumatraPDF patches). Tracking upstream Artifex MuPDF directly gives immediate access to upstream security fixes, layout improvements, and future releases (1.28.7, 1.29+) without depending on SumatraPDF's release cycle or carrying SumatraPDF GPL-3.0 code.

## Decision

1. Vendor **vanilla upstream Artifex MuPDF** (`1.28.7`, tag `7f219ad8`) directly in `third_party/mupdf/`.
2. Maintain **7 clean, non-overlapping EcclesiaPDF patches** in `third_party/mupdf-patches/` covering performance, image codecs, RTL/BiDi text extraction, annotation appearances, HTML/EPUB layout + Knuth-Plass justification + Windows path wrapping, Typst-parity hyphenation, and SVG math typography.
3. Own all external MuPDF extensions directly in EcclesiaPDF (`crates/ecclesia-mupdf-sys/csrc/ecclesia/` and `crates/ecclesia-mupdf/src/`): built-in font callback bridge, teardown-safe HarfBuzz allocator, pure-Rust `jxl-oxide` JPEG-XL decoder, and native GB/T 33190 OFD document handler.
4. Upgrade upstream MuPDF directly via `scripts/update-mupdf.ps1 -Tag <tag>`.

## Consequences

- Zero `third_party/sumatra/` or `jxldec/` code remains in the repository.
- Unused `source/tools/*.c` CLI binaries and legacy SumatraPDF shims are no longer compiled.
- Any upstream MuPDF point release or major release can be pulled directly from Artifex and replayed against our 7 patches.
