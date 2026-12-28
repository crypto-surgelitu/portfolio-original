import localFont from "next/font/local";

/**
 * Local font configuration — offline-safe builds.
 *
 * WHY: `next/font/google` fetches Google Fonts CSS at build time, which fails
 * in network-restricted build environments. These committed woff2 files are
 * rendering-identical to the Google-served fonts they replace (verified
 * glyph-outline-by-glyph-outline at weights 400/600/700).
 *
 * PROVENANCE: Google Fonts, SIL Open Font License 1.1, generated from the
 * upstream variable masters (google/fonts):
 * - Hanken Grotesk     — ofl/hankengrotesk/HankenGrotesk[wght].ttf
 * - Inter              — ofl/inter/Inter[opsz,wght].ttf (optical size pinned to
 *                         14 to match the previous wght-only Google files)
 * - Cormorant Garamond — ofl/cormorantgaramond/CormorantGaramond[wght].ttf
 *
 * COVERAGE: latin + latin-ext subsets (same unicode ranges as the previous
 * Google CSS). Each family is a single variable woff2; the per-weight src
 * entries mirror the previous @font-face structure (400/600/700).
 */

export const hankenGrotesk = localFont({
  src: [
    { path: "../assets/fonts/HankenGrotesk-Variable.woff2", weight: "400", style: "normal" },
    { path: "../assets/fonts/HankenGrotesk-Variable.woff2", weight: "600", style: "normal" },
    { path: "../assets/fonts/HankenGrotesk-Variable.woff2", weight: "700", style: "normal" },
  ],
  display: "swap",
  variable: "--font-hanken-grotesk",
});

export const inter = localFont({
  src: [
    { path: "../assets/fonts/Inter-Variable.woff2", weight: "400", style: "normal" },
    { path: "../assets/fonts/Inter-Variable.woff2", weight: "600", style: "normal" },
  ],
  display: "swap",
  variable: "--font-inter",
});

export const cormorantGaramond = localFont({
  src: [
    { path: "../assets/fonts/CormorantGaramond-Variable.woff2", weight: "400", style: "normal" },
    { path: "../assets/fonts/CormorantGaramond-Variable.woff2", weight: "600", style: "normal" },
    { path: "../assets/fonts/CormorantGaramond-Variable.woff2", weight: "700", style: "normal" },
  ],
  display: "swap",
  variable: "--font-cormorant-garamond",
});
