/* ==========================================================================
   NJABULO BONGANI XULU — EDITORIAL TERMINAL STYLESHEET
   Direction: Economist's terminal meets editorial magazine
   Rules: Dark obsidian canvas, single sharp amber accent, Newsreader serif
          headings, IBM Plex Mono data labels, zero stock gradients, zero emojis.
   ========================================================================== */

:root {
  /* Core Palette */
  --bg-canvas: #0b0d0f;
  --bg-surface: #111417;
  --bg-elevated: #171b20;
  --bg-input: #0e1114;

  /* Hairline Rules */
  --border-subtle: #22272d;
  --border-strong: #363e47;

  /* Text Hierarchy (WCAG AAA / AA compliant on #0b0d0f) */
  --text-primary: #eceae4;
  --text-secondary: #b6bdc4;
  --text-muted: #8b949d;

  /* Single Sharp Editorial Accent */
  --accent: #d9a441;
  --accent-hover: #e6b65c;
  --accent-tint: rgba(217, 164, 65, 0.12);
  --accent-border: rgba(217, 164, 65, 0.45);

  /* Semantic Status & Model Colours (used strictly for badges and data health) */
  --state-sound: #4bb57d;
  --state-sound-bg: rgba(75, 181, 125, 0.12);
  --state-warn: #d9a441;
  --state-warn-bg: rgba(217, 164, 65, 0.12);
  --state-distress: #d95c5c;
  --state-distress-bg: rgba(217, 92, 92, 0.12);
  --state-research: #8ea6bf;
  --state-research-bg: rgba(142, 166, 191, 0.12);

  /* Typography */
  --font-serif: 'Newsreader', Georgia, 'Times New Roman', serif;
  --font-sans: 'IBM Plex Sans', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
  --font-mono: 'IBM Plex Mono', ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;

  /* Layout & Spacing */
  --container-max: 1180px;
  --gutter: clamp(1rem, 3.5vw, 2.25rem);
  --radius: 2px;
  --transition: 160ms ease;
}

/* ==========================================================================
   BASE & RESET
   ========================================================================== */

*,
*::before,
*::after {
  box-sizing: border-box;
}

html {
  scroll-behavior: smooth;
  background-color: var(--bg-canvas);
  color: var(--text-primary);
  font-size: 16px;
  -webkit-text-size-adjust: 100%;
}

body {
  margin: 0;
  font-family: var(--font-sans);
  line-height: 1.6;
  background-color: var(--bg-canvas);
  color: var(--text-primary);
  overflow-x: clip;
}

img {
  max-width: 100%;
  display: block;
}

button,
input {
  font: inherit;
  color: inherit;
}

a {
  color: var(--accent);
  text-decoration-thickness: 1px;
  text-underline-offset: 3px;
}

a:hover {
  color: var(--accent-hover);
}

/* Crisp keyboard focus states */
:focus-visible {
  outline: 2px solid var(--accent);
  outline-offset: 2px;
}

.sr-only {
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  white-space: nowrap;
  border: 0;
}

.skip-link {
  position: absolute;
  top: -100px;
  left: 1rem;
  z-index: 1000;
  padding: 0.75rem 1rem;
  background-color: var(--accent);
  color: #0b0d0f;
  font-family: var(--font-mono);
  font-size: 0.8125rem;
  font-weight: 600;
  text-decoration: none;
}

.skip-link:focus {
  top: 0.75rem;
}

.container {
  width: 100%;
  max-width: var(--container-max);
  margin-inline: auto;
  padding-inline: var(--gutter);
}

/* ==========================================================================
   MASTHEAD & NAVIGATION
   ========================================================================== */

.masthead-bar {
  border-bottom: 1px solid var(--border-subtle);
  background-color: var(--bg-surface);
}

.masthead-inner {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: center;
  gap: 0.5rem 1.25rem;
  padding-block: 0.55rem;
}

.mono-meta {
  font-family: var(--font-mono);
  font-size: 0.7rem;
  letter-spacing: 0.06em;
  color: var(--text-muted);
}

.masthead-center {
  display: none;
}

.site-header {
  position: sticky;
  top: 0;
  z-index: 100;
  background-color: rgba(11, 13, 15, 0.94);
  backdrop-filter: blur(8px);
  border-bottom: 1px solid var(--border-subtle);
}

.header-inner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  min-height: 60px;
  gap: 1rem;
}

.brand-mark {
  display: inline-flex;
  align-items: center;
  gap: 0.45rem;
  font-family: var(--font-mono);
  font-size: 0.875rem;
  font-weight: 600;
  letter-spacing: 0.08em;
  color: var(--text-primary);
  text-decoration: none;
  padding-block: 0.5rem;
}

.brand-code {
  color: var(--accent);
}

.brand-divider {
  color: var(--border-strong);
}

.nav-toggle {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-width: 44px;
  min-height: 44px;
  padding: 0.5rem 0.85rem;
  background-color: var(--bg-surface);
  border: 1px solid var(--border-strong);
  border-radius: var(--radius);
  font-family: var(--font-mono);
  font-size: 0.75rem;
  letter-spacing: 0.08em;
  cursor: pointer;
}

.nav-toggle:hover {
  border-color: var(--accent);
  color: var(--accent);
}

.primary-nav {
  display: none;
  position: absolute;
  top: 100%;
  left: 0;
  right: 0;
  background-color: var(--bg-surface);
  border-bottom: 1px solid var(--border-strong);
  padding: 0.75rem var(--gutter) 1rem;
}

.primary-nav.is-open {
  display: block;
}

.nav-list {
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
}

.nav-link {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  min-height: 44px;
  padding: 0.5rem 0.25rem;
  font-family: var(--font-mono);
  font-size: 0.8rem;
  letter-spacing: 0.04em;
  color: var(--text-secondary);
  text-decoration: none;
  border-bottom: 1px solid var(--border-subtle);
  transition: color var(--transition);
}

.nav-list li:last-child .nav-link {
  border-bottom: none;
}

.nav-link:hover {
  color: var(--text-primary);
}

.nav-idx {
  color: var(--accent);
  font-size: 0.72rem;
}

/* ==========================================================================
   HERO SECTION & INTERACTIVE TERMINAL
   ========================================================================== */

.hero-section {
  padding-block: clamp(2.25rem, 5vw, 4.25rem) clamp(2.75rem, 6vw, 4.75rem);
  border-bottom: 1px solid var(--border-subtle);
}

.hero-grid {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: 2.25rem;
  align-items: start;
}

.eyebrow {
  margin: 0 0 0.75rem;
  font-family: var(--font-mono);
  font-size: 0.75rem;
  letter-spacing: 0.12em;
  color: var(--accent);
}

.hero-title {
  margin: 0 0 0.85rem;
  font-family: var(--font-serif);
  font-size: clamp(2.25rem, 6.5vw, 4.1rem);
  font-weight: 500;
  line-height: 1.06;
  letter-spacing: -0.02em;
  color: var(--text-primary);
}

.hero-positioning {
  margin: 0 0 1.75rem;
  font-family: var(--font-serif);
  font-style: italic;
  font-size: clamp(1.2rem, 2.8vw, 1.65rem);
  line-height: 1.35;
  color: var(--text-secondary);
  max-width: 34ch;
}

/* Profile Dossier */
.dossier-grid {
  margin: 0 0 2rem;
  padding-block: 1rem;
  border-top: 1px solid var(--border-strong);
  border-bottom: 1px solid var(--border-subtle);
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: 0.9rem;
}

.dossier-item dt {
  font-family: var(--font-mono);
  font-size: 0.7rem;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  color: var(--text-muted);
  margin-bottom: 0.2rem;
}

.dossier-item dd {
  margin: 0;
  font-size: 0.92rem;
  color: var(--text-primary);
}

/* Interactive Command Line */
.terminal-box {
  background-color: var(--bg-surface);
  border: 1px solid var(--border-strong);
  border-radius: var(--radius);
  overflow: hidden;
}

.terminal-header {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: center;
  gap: 0.5rem;
  padding: 0.65rem 0.9rem;
  background-color: var(--bg-elevated);
  border-bottom: 1px solid var(--border-subtle);
  font-family: var(--font-mono);
  font-size: 0.7rem;
  letter-spacing: 0.06em;
}

.terminal-title {
  color: var(--text-primary);
  font-weight: 500;
}

.terminal-hint {
  color: var(--text-muted);
}

.terminal-output {
  height: 210px;
  overflow-y: auto;
  padding: 0.9rem;
  font-family: var(--font-mono);
  font-size: 0.8rem;
  line-height: 1.55;
  background-color: var(--bg-input);
  border-bottom: 1px solid var(--border-subtle);
}

.term-line {
  margin-bottom: 0.45rem;
  word-break: break-word;
}

.term-line:last-child {
  margin-bottom: 0;
}

.term-muted {
  color: var(--text-muted);
}

.term-echo {
  color: var(--text-secondary);
  margin-top: 0.65rem;
}

.term-cmd {
  color: var(--accent);
  font-weight: 500;
}

.term-error {
  color: var(--state-distress);
}

.term-block {
  margin: 0.35rem 0 0.65rem;
  padding-left: 0.75rem;
  border-left: 2px solid var(--accent-border);
  color: var(--text-primary);
}

.term-block p {
  margin: 0 0 0.35rem;
}

.term-block p:last-child {
  margin-bottom: 0;
}

.terminal-input-row {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.55rem 0.75rem;
  background-color: var(--bg-surface);
  border-bottom: 1px solid var(--border-subtle);
}

.term-prompt {
  font-family: var(--font-mono);
  font-size: 0.8rem;
  color: var(--accent);
  white-space: nowrap;
  flex-shrink: 0;
}

.terminal-input {
  flex: 1;
  min-width: 0;
  min-height: 36px;
  background: transparent;
  border: none;
  font-family: var(--font-mono);
  font-size: 0.85rem;
  color: var(--text-primary);
  padding: 0.25rem 0;
}

.terminal-input::placeholder {
  color: var(--text-muted);
}

.terminal-input:focus {
  outline: none;
}

.terminal-input-row:focus-within {
  box-shadow: inset 0 0 0 1px var(--accent);
}

.term-submit {
  min-height: 36px;
  padding: 0.35rem 0.75rem;
  background-color: var(--accent);
  color: #0b0d0f;
  border: 1px solid var(--accent);
  border-radius: var(--radius);
  font-family: var(--font-mono);
  font-size: 0.75rem;
  font-weight: 600;
  letter-spacing: 0.06em;
  cursor: pointer;
  flex-shrink: 0;
  transition: background-color var(--transition);
}

.term-submit:hover {
  background-color: var(--accent-hover);
}

.terminal-shortcuts {
  display: flex;
  flex-wrap: wrap;
  gap: 0.45rem;
  padding: 0.65rem 0.75rem;
  background-color: var(--bg-surface);
}

.term-chip {
  min-height: 34px;
  padding: 0.3rem 0.65rem;
  background-color: var(--bg-elevated);
  border: 1px solid var(--border-subtle);
  border-radius: var(--radius);
  font-family: var(--font-mono);
  font-size: 0.75rem;
  color: var(--text-secondary);
  cursor: pointer;
  transition: border-color var(--transition), color var(--transition);
}

.term-chip:hover {
  border-color: var(--accent);
  color: var(--accent);
}

/* Editorial Portrait Column */
.hero-portrait-col {
  display: flex;
  flex-direction: column;
  gap: 1.25rem;
  max-width: 420px;
  width: 100%;
}

.portrait-figure {
  margin: 0;
  background-color: var(--bg-surface);
  border: 1px solid var(--border-strong);
  border-radius: var(--radius);
  overflow: hidden;
}

.portrait-frame {
  position: relative;
  width: 100%;
  aspect-ratio: 4 / 4.5;
  overflow: hidden;
  background-color: var(--bg-elevated);
}

/* Tight editorial framing tuned to the subject position in 24602.jpg */
.portrait-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: 44% 78%;
  transform: scale(1.42);
  transform-origin: 44% 66%;
  filter: contrast(1.04) saturate(0.92);
}

.portrait-fallback {
  position: absolute;
  inset: 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  text-align: center;
  padding: 1.5rem;
  gap: 0.5rem;
  background-color: var(--bg-elevated);
}

.portrait-fallback[hidden] {
  display: none;
}

.portrait-fallback-code {
  font-family: var(--font-serif);
  font-size: 3rem;
  color: var(--accent);
}

.portrait-fallback-note {
  font-family: var(--font-mono);
  font-size: 0.75rem;
  color: var(--text-muted);
}

.portrait-caption {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 0.75rem;
  padding: 0.7rem 0.9rem;
  border-top: 1px solid var(--border-subtle);
  font-family: var(--font-mono);
  font-size: 0.72rem;
}

.caption-fig {
  color: var(--accent);
  font-weight: 500;
}

.caption-text {
  color: var(--text-muted);
  text-align: right;
}

/* Status Ledger under Portrait */
.status-ledger {
  background-color: var(--bg-surface);
  border: 1px solid var(--border-subtle);
  border-radius: var(--radius);
  padding: 0.9rem 1rem;
}

.ledger-header {
  font-family: var(--font-mono);
  font-size: 0.7rem;
  letter-spacing: 0.08em;
  color: var(--text-muted);
  padding-bottom: 0.55rem;
  margin-bottom: 0.55rem;
  border-bottom: 1px solid var(--border-subtle);
}

.ledger-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding-block: 0.4rem;
  gap: 0.75rem;
}

.ledger-name {
  font-size: 0.875rem;
  color: var(--text-primary);
}

/* ==========================================================================
   STATUS BADGES & SHARED EDITORIAL SECTION STYLES
   ========================================================================== */

.status-badge {
  display: inline-flex;
  align-items: center;
  padding: 0.2rem 0.55rem;
  font-family: var(--font-mono);
  font-size: 0.68rem;
  font-weight: 600;
  letter-spacing: 0.08em;
  border-radius: var(--radius);
  border: 1px solid transparent;
  white-space: nowrap;
}

.status-live {
  color: var(--state-sound);
  background-color: var(--state-sound-bg);
  border-color: rgba(75, 181, 125, 0.35);
}

.status-dev {
  color: var(--state-warn);
  background-color: var(--state-warn-bg);
  border-color: var(--accent-border);
}

.status-research {
  color: var(--state-research);
  background-color: var(--state-research-bg);
  border-color: rgba(142, 166, 191, 0.35);
}

.editorial-section {
  padding-block: clamp(2.75rem, 6vw, 4.75rem);
  border-bottom: 1px solid var(--border-subtle);
}

.section-last {
  border-bottom: none;
}

.section-header {
  margin-bottom: 2rem;
}

.section-header-row {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 1rem;
}

.section-index {
  font-family: var(--font-mono);
  font-size: 0.74rem;
  letter-spacing: 0.1em;
  color: var(--accent);
  margin-bottom: 0.5rem;
}

.section-title {
  margin: 0 0 0.65rem;
  font-family: var(--font-serif);
  font-size: clamp(1.75rem, 4vw, 2.5rem);
  font-weight: 500;
  line-height: 1.15;
  letter-spacing: -0.015em;
  color: var(--text-primary);
}

.section-lead {
  margin: 0;
  max-width: 64ch;
  font-size: 0.96rem;
  color: var(--text-secondary);
}

.disclosure-tag {
  display: inline-block;
  padding: 0.45rem 0.8rem;
  background-color: var(--accent-tint);
  border: 1px solid var(--accent-border);
  border-radius: var(--radius);
  font-family: var(--font-mono);
  font-size: 0.74rem;
  font-weight: 500;
  color: var(--accent);
  white-space: nowrap;
}

/* ==========================================================================
   SECTION 01: VENTURES BOARD
   ========================================================================== */

.ventures-grid {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: 1.25rem;
  align-items: start;
}

.venture-card {
  background-color: var(--bg-surface);
  border: 1px solid var(--border-subtle);
  border-radius: var(--radius);
  transition: border-color var(--transition);
}

.venture-card.is-expanded {
  border-color: var(--accent-border);
}

.venture-trigger {
  width: 100%;
  text-align: left;
  background: transparent;
  border: none;
  padding: 1.35rem;
  cursor: pointer;
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
}

.venture-trigger:hover .venture-title {
  color: var(--accent);
}

.venture-top {
  width: 100%;
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 0.75rem;
}

.venture-num {
  font-family: var(--font-mono);
  font-size: 0.72rem;
  color: var(--text-muted);
}

.venture-title {
  margin: 0;
  font-family: var(--font-serif);
  font-size: 1.45rem;
  font-weight: 500;
  line-height: 1.2;
  color: var(--text-primary);
  transition: color var(--transition);
}

.venture-summary {
  margin: 0;
  font-size: 0.92rem;
  color: var(--text-secondary);
}

.venture-action {
  margin-top: 0.35rem;
  padding-top: 0.75rem;
  border-top: 1px solid var(--border-subtle);
  width: 100%;
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-family: var(--font-mono);
  font-size: 0.72rem;
  letter-spacing: 0.08em;
  color: var(--accent);
}

.action-indicator {
  font-size: 1rem;
  line-height: 1;
}

.venture-details {
  padding: 0 1.35rem 1.35rem;
  border-top: 1px solid var(--border-subtle);
  background-color: var(--bg-input);
}

.venture-details[hidden] {
  display: none;
}

.detail-list {
  margin: 0;
  padding-top: 1rem;
  display: flex;
  flex-direction: column;
  gap: 0.95rem;
}

.detail-row dt {
  font-family: var(--font-mono);
  font-size: 0.7rem;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  color: var(--accent);
  margin-bottom: 0.2rem;
}

.detail-row dd {
  margin: 0;
  font-size: 0.89rem;
  color: var(--text-secondary);
}

/* ==========================================================================
   SECTION 02: THRYVE MUNICIPAL FINANCE DEMO
   ========================================================================== */

.interactive-panel {
  background-color: var(--bg-surface);
  border: 1px solid var(--border-strong);
  border-radius: var(--radius);
}

.thryve-panel {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
}

.thryve-controls {
  padding: clamp(1.15rem, 3vw, 1.75rem);
  border-bottom: 1px solid var(--border-subtle);
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
}

.presets-bar {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.5rem;
  padding-bottom: 1rem;
  border-bottom: 1px solid var(--border-subtle);
}

.presets-label {
  font-family: var(--font-mono);
  font-size: 0.7rem;
  letter-spacing: 0.06em;
  color: var(--text-muted);
  margin-right: 0.25rem;
}

.preset-btn {
  min-height: 36px;
  padding: 0.35rem 0.7rem;
  background-color: var(--bg-elevated);
  border: 1px solid var(--border-subtle);
  border-radius: var(--radius);
  font-family: var(--font-mono);
  font-size: 0.72rem;
  color: var(--text-secondary);
  cursor: pointer;
  transition: border-color var(--transition), color var(--transition);
}

.preset-btn:hover {
  border-color: var(--accent);
  color: var(--accent);
}

.slider-group {
  display: flex;
  flex-direction: column;
  gap: 0.45rem;
}

.slider-header {
  display: flex;
  justify-content: space-between;
  align-items: baseline;
  gap: 0.75rem;
}

.slider-label {
  font-size: 0.9rem;
  font-weight: 500;
  color: var(--text-primary);
}

.slider-value {
  font-family: var(--font-mono);
  font-size: 1rem;
  font-weight: 600;
  color: var(--accent);
}

/* Custom Range Input for precision terminal feel & accessible touch size */
.range-input {
  -webkit-appearance: none;
  appearance: none;
  width: 100%;
  height: 32px;
  background: transparent;
  cursor: pointer;
  margin: 0;
}

.range-input::-webkit-slider-runnable-track {
  height: 4px;
  background-color: var(--border-strong);
  border-radius: 0;
}

.range-input::-webkit-slider-thumb {
  -webkit-appearance: none;
  appearance: none;
  width: 20px;
  height: 20px;
  margin-top: -8px;
  background-color: var(--accent);
  border: 2px solid #0b0d0f;
  border-radius: var(--radius);
}

.range-input::-moz-range-track {
  height: 4px;
  background-color: var(--border-strong);
  border-radius: 0;
}

.range-input::-moz-range-thumb {
  width: 20px;
  height: 20px;
  background-color: var(--accent);
  border: 2px solid #0b0d0f;
  border-radius: var(--radius);
}

.slider-scale {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 0.5rem;
  font-family: var(--font-mono);
  font-size: 0.7rem;
  color: var(--text-muted);
}

.norm-marker {
  color: var(--text-secondary);
  text-align: center;
}

/* Thryve Score Readout */
.thryve-readout {
  padding: clamp(1.15rem, 3vw, 1.75rem);
  background-color: var(--bg-input);
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 1.15rem;
}

.readout-top {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 0.75rem;
}

.readout-label {
  font-family: var(--font-mono);
  font-size: 0.72rem;
  letter-spacing: 0.08em;
  color: var(--text-muted);
}

.readout-band {
  font-family: var(--font-mono);
  font-size: 0.74rem;
  font-weight: 600;
  letter-spacing: 0.08em;
  padding: 0.25rem 0.6rem;
  border-radius: var(--radius);
  border: 1px solid transparent;
}

.band-sound {
  color: var(--state-sound);
  background-color: var(--state-sound-bg);
  border-color: rgba(75, 181, 125, 0.4);
}

.band-constrained {
  color: var(--state-warn);
  background-color: var(--state-warn-bg);
  border-color: var(--accent-border);
}

.band-distressed {
  color: var(--state-distress);
  background-color: var(--state-distress-bg);
  border-color: rgba(217, 92, 92, 0.4);
}

.score-display {
  display: flex;
  align-items: baseline;
  gap: 0.45rem;
}

.score-number {
  font-family: var(--font-mono);
  font-size: clamp(2.75rem, 6vw, 3.75rem);
  font-weight: 600;
  line-height: 1;
}

.score-denom {
  font-family: var(--font-mono);
  font-size: 1rem;
  color: var(--text-muted);
}

.score-meter-track {
  width: 100%;
  height: 6px;
  background-color: var(--border-subtle);
  overflow: hidden;
}

.score-meter-fill {
  height: 100%;
  width: 67%;
  background-color: var(--state-warn);
  transition: width var(--transition), background-color var(--transition);
}

.readout-explanation {
  margin: 0;
  font-family: var(--font-serif);
  font-size: 1.18rem;
  line-height: 1.4;
  color: var(--text-primary);
}

.subscores-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 0.6rem;
  padding-top: 0.9rem;
  border-top: 1px solid var(--border-subtle);
}

.subscore-cell {
  background-color: var(--bg-surface);
  border: 1px solid var(--border-subtle);
  padding: 0.6rem 0.65rem;
  display: flex;
  flex-direction: column;
  gap: 0.2rem;
}

.subscore-name {
  font-family: var(--font-mono);
  font-size: 0.64rem;
  color: var(--text-muted);
}

.subscore-val {
  font-family: var(--font-mono);
  font-size: 0.92rem;
  font-weight: 600;
  color: var(--text-primary);
}

.model-footnote {
  margin: 0;
  font-size: 0.78rem;
  line-height: 1.5;
  color: var(--text-muted);
}

/* ==========================================================================
   SECTION 03: QUANT RESEARCH DEMO
   ========================================================================== */

.quant-panel {
  padding: clamp(1rem, 3vw, 1.65rem);
  display: flex;
  flex-direction: column;
  gap: 1.25rem;
}

.quant-toolbar {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: center;
  gap: 0.85rem;
  padding-bottom: 1rem;
  border-bottom: 1px solid var(--border-subtle);
}

.quant-meta-group {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
}

.mono-pill {
  padding: 0.35rem 0.65rem;
  background-color: var(--bg-input);
  border: 1px solid var(--border-subtle);
  border-radius: var(--radius);
  font-family: var(--font-mono);
  font-size: 0.7rem;
  color: var(--text-secondary);
}

.btn-accent {
  min-height: 44px;
  padding: 0.55rem 1.1rem;
  background-color: var(--accent);
  color: #0b0d0f;
  border: 1px solid var(--accent);
  border-radius: var(--radius);
  font-family: var(--font-mono);
  font-size: 0.76rem;
  font-weight: 600;
  letter-spacing: 0.08em;
  cursor: pointer;
  transition: background-color var(--transition);
}

.btn-accent:hover {
  background-color: var(--accent-hover);
}

.chart-stage {
  position: relative;
  width: 100%;
  height: clamp(250px, 42vw, 370px);
  background-color: var(--bg-input);
  border: 1px solid var(--border-subtle);
  padding: 0.75rem;
}

.chart-fallback {
  position: absolute;
  inset: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 1.5rem;
  text-align: center;
  font-family: var(--font-mono);
  font-size: 0.82rem;
  color: var(--text-muted);
}

.chart-fallback[hidden] {
  display: none;
}

.quant-metrics {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 0.75rem;
}

.metric-cell {
  background-color: var(--bg-input);
  border: 1px solid var(--border-subtle);
  padding: 0.75rem 0.85rem;
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
}

.metric-label {
  font-family: var(--font-mono);
  font-size: 0.66rem;
  letter-spacing: 0.06em;
  color: var(--text-muted);
}

.metric-value {
  font-family: var(--font-mono);
  font-size: 1.05rem;
  font-weight: 600;
  color: var(--text-primary);
}

.metric-pos {
  color: var(--state-sound);
}

.metric-neg {
  color: var(--state-distress);
}

.research-callout {
  display: flex;
  flex-direction: column;
  gap: 0.45rem;
  padding: 0.95rem 1.05rem;
  background-color: var(--bg-input);
  border-left: 3px solid var(--accent);
  border-top: 1px solid var(--border-subtle);
  border-right: 1px solid var(--border-subtle);
  border-bottom: 1px solid var(--border-subtle);
}

.callout-tag {
  font-family: var(--font-mono);
  font-size: 0.7rem;
  font-weight: 600;
  letter-spacing: 0.08em;
  color: var(--accent);
}

.callout-text {
  margin: 0;
  font-size: 0.87rem;
  color: var(--text-secondary);
}

.callout-text strong {
  color: var(--text-primary);
}

/* ==========================================================================
   SECTION 04: SKILLS FILTERABLE LIST
   ========================================================================== */

.skills-toolbar {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: center;
  gap: 1rem;
  margin-bottom: 1.25rem;
}

.filter-group {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
}

.filter-btn {
  display: inline-flex;
  align-items: center;
  gap: 0.45rem;
  min-height: 44px;
  padding: 0.45rem 0.95rem;
  background-color: var(--bg-surface);
  border: 1px solid var(--border-strong);
  border-radius: var(--radius);
  font-family: var(--font-mono);
  font-size: 0.78rem;
  color: var(--text-secondary);
  cursor: pointer;
  transition: border-color var(--transition), background-color var(--transition), color var(--transition);
}

.filter-btn:hover {
  border-color: var(--accent);
  color: var(--text-primary);
}

.filter-btn.is-active {
  background-color: var(--accent);
  border-color: var(--accent);
  color: #0b0d0f;
  font-weight: 600;
}

.filter-count {
  font-size: 0.7rem;
  opacity: 0.8;
}

.skills-status {
  margin: 0;
  font-family: var(--font-mono);
  font-size: 0.76rem;
  color: var(--text-muted);
}

.skills-list {
  list-style: none;
  margin: 0;
  padding: 0;
  border-top: 1px solid var(--border-strong);
}

.skill-row {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  justify-content: space-between;
  gap: 0.6rem;
  padding: 1.05rem 0.25rem;
  border-bottom: 1px solid var(--border-subtle);
}

.skill-row[hidden] {
  display: none;
}

.skill-main {
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
}

.skill-name {
  font-family: var(--font-serif);
  font-size: 1.22rem;
  font-weight: 500;
  color: var(--text-primary);
}

.skill-context {
  font-size: 0.9rem;
  color: var(--text-secondary);
}

.skill-group-tag {
  font-family: var(--font-mono);
  font-size: 0.68rem;
  letter-spacing: 0.08em;
  color: var(--accent);
  padding: 0.22rem 0.55rem;
  border: 1px solid var(--accent-border);
  background-color: var(--accent-tint);
  border-radius: var(--radius);
  white-space: nowrap;
}

/* ==========================================================================
   SECTION 05: CONTACT & FOOTER
   ========================================================================== */

.contact-grid {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: 1.15rem;
}

.contact-card {
  background-color: var(--bg-surface);
  border: 1px solid var(--border-subtle);
  border-radius: var(--radius);
  padding: 1.35rem;
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
}

.contact-type {
  font-family: var(--font-mono);
  font-size: 0.7rem;
  letter-spacing: 0.08em;
  color: var(--text-muted);
}

.contact-value {
  margin: 0;
  font-family: var(--font-mono);
  font-size: 0.95rem;
  color: var(--text-primary);
  text-decoration: none;
  word-break: break-word;
}

a.contact-value:hover {
  color: var(--accent);
}

.contact-placeholder {
  color: var(--text-muted);
}

.contact-actions {
  margin-top: auto;
  padding-top: 0.65rem;
  border-top: 1px solid var(--border-subtle);
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.75rem;
}

.contact-link {
  display: inline-flex;
  align-items: center;
  min-height: 36px;
  font-family: var(--font-mono);
  font-size: 0.74rem;
  font-weight: 500;
  letter-spacing: 0.06em;
  color: var(--accent);
  text-decoration: none;
}

.contact-link:hover {
  text-decoration: underline;
}

.copy-btn {
  min-height: 36px;
  padding: 0.3rem 0.7rem;
  background-color: var(--bg-elevated);
  border: 1px solid var(--border-strong);
  border-radius: var(--radius);
  font-family: var(--font-mono);
  font-size: 0.72rem;
  color: var(--text-secondary);
  cursor: pointer;
  transition: border-color var(--transition), color var(--transition);
}

.copy-btn:hover {
  border-color: var(--accent);
  color: var(--accent);
}

.contact-note {
  font-family: var(--font-mono);
  font-size: 0.72rem;
  color: var(--text-muted);
}

.copy-feedback {
  min-height: 1.4rem;
  margin: 0.9rem 0 0;
  font-family: var(--font-mono);
  font-size: 0.78rem;
  color: var(--state-sound);
}

.site-footer {
  border-top: 1px solid var(--border-strong);
  background-color: var(--bg-surface);
  padding-block: 1.5rem;
}

.footer-inner {
  display: flex;
  flex-direction: column;
  gap: 0.45rem;
}

.footer-copy,
.footer-tech {
  margin: 0;
  font-family: var(--font-mono);
  font-size: 0.74rem;
  color: var(--text-muted);
}

/* ==========================================================================
   RESPONSIVE BREAKPOINTS (360px mobile-first -> tablet -> desktop)
   ========================================================================== */

@media (min-width: 640px) {
  .dossier-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  .dossier-item:last-child {
    grid-column: 1 / -1;
  }

  .quant-metrics {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }

  .skill-row {
    flex-direction: row;
    align-items: center;
  }
}

@media (min-width: 860px) {
  .masthead-center {
    display: inline;
  }

  .nav-toggle {
    display: none;
  }

  .primary-nav {
    display: block;
    position: static;
    background: transparent;
    border-bottom: none;
    padding: 0;
  }

  .nav-list {
    flex-direction: row;
    align-items: center;
    gap: 1.5rem;
  }

  .nav-link {
    border-bottom: none;
    padding: 0.4rem 0;
  }

  .hero-grid {
    grid-template-columns: minmax(0, 1.45fr) minmax(280px, 0.85fr);
    gap: 3rem;
  }

  .hero-portrait-col {
    max-width: none;
  }

  .section-header-row {
    flex-direction: row;
    justify-content: space-between;
    align-items: flex-end;
  }

  .ventures-grid {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }

  .thryve-panel {
    grid-template-columns: minmax(0, 1.15fr) minmax(0, 0.85fr);
  }

  .thryve-controls {
    border-bottom: none;
    border-right: 1px solid var(--border-subtle);
  }

  .quant-metrics {
    grid-template-columns: repeat(5, minmax(0, 1fr));
  }

  .contact-grid {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }

  .footer-inner {
    flex-direction: row;
    justify-content: space-between;
    align-items: center;
  }
}

/* ==========================================================================
   PREFERS-REDUCED-MOTION SUPPORT
   ========================================================================== */

@media (prefers-reduced-motion: reduce) {
  html {
    scroll-behavior: auto;
  }

  *,
  *::before,
  *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
  }
}