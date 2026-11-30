# d-bruna.github.io

Personal site of Daniel García Bruña. Plain static HTML, CSS and JavaScript: no build step, no framework, no tracking.

## Layout
- `index.html`: all copy
- `assets/css/site.css`: styles (research-note direction: warm paper, ink, one terracotta accent; follows the system dark mode)
- `assets/js/site.js`: the four figures (ROI histogram, DML coverage toggle, IPO scatter, qcml benchmark) and the click-to-reveal email
- `assets/data/ipo.json`: day-one and one-year excess returns for the 881 IPOs (from `ipo-performance-prediction`)
- `assets/fonts/`: JetBrains Mono, Source Serif 4 (SIL OFL, licences included)
- `robots.txt`: opts out of AI crawlers; the CV is available on request rather than published

## Figures
Figures 2, 3 and 4 use real project results (DML coverage from the paper's Fig. 1, IPO sample, qcml benchmark). Figure 1 is illustrative and says so in its caption.

## Local preview
`python3 -m http.server` in this folder, then open http://localhost:8000 (the IPO figure loads its data with fetch, so opening the file directly will not show it).
