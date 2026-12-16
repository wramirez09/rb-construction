# Self-hosted fonts

All three are Google Fonts under the SIL Open Font License 1.1 (license texts
alongside). They are trimmed to what the site uses, which makes the files that
load first much smaller. Keeping them here also means the build never fetches
a font from Google, which failed a Cloudflare build on Dec 15, 2026.

| File | Family | Kept |
|---|---|---|
| `inter-latin-400-700.woff2` | Inter | Latin, weight 400–700 |
| `archivo-latin-600-800-wdth72-100.woff2` | Archivo | Latin, weight 600–800, width 72–100 |
| `jetbrains-mono-latin-400.woff2`, `jetbrains-mono-latin-500.woff2` | JetBrains Mono | Latin, weights 400 and 500 (from `@fontsource/jetbrains-mono` 5.3.1, the same files Google Fonts serves) |

The site uses Archivo at width 72 for condensed headlines and at width 100 for
other headings. If a page needs a weight or width outside these ranges,
regenerate the file from the full Google Fonts variable font with fontTools:

```
pip install fonttools brotli
fonttools varLib.instancer Archivo.woff2 wght=600:800 wdth=72:100 -o archivo-latin-600-800-wdth72-100.woff2
```

Subset to Latin first (`pyftsubset --unicodes=U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+0304,U+0308,U+0329,U+2000-206F,U+20AC,U+2122,U+2191,U+2193,U+2212,U+2215,U+FEFF,U+FFFD --flavor=woff2`) if you start from the full font.
