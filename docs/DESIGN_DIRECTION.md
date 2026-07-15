# MIRAGE: Visual Design Direction

This document establishes the UI/UX design direction, color systems, component architecture, and page-level layouts for the frontend client of **MIRAGE** (*Mocked Interaction Risk Analysis and Guided Education*).

---

## 1. Design Philosophy & Visual Personality
The user interface is designed to emulate a professional, enterprise-grade cybersecurity threat intelligence application rather than a gamified or student-project-like layout.

*   **Calm & Analytical**: Emphasizes clean space, structured grids, and logical hierarchy over busy graphics.
*   **Trustworthy & Premium**: Default dark-mode theme utilizing a deeply saturated navy/slate foundation.
*   **Slightly Futuristic**: Micro-borders, thin dividers, and subtle glows that reflect modern web dashboards.
*   **Human-Centered**: Keeps technical information explainable and accessible to everyday users.
*   **Anti-Boilerplate / Anti-Cliché**: Strictly avoids skulls, green terminal matrix rain, lock icons on every button, or stereotypical "hacker" overlays.

---

## 2. Visual Palette (Design Tokens)

### 2.1 Colors (Tailwind Tokens)
We use a cohesive HSL-derived palette designed for dark interfaces, ensuring high contrast and readable text:

*   **Background (Canvas)**: Deep Slate/Near-Black (`bg-[#0B0F19]`)
*   **Surface (Cards & Panels)**: Dark Slate Blue (`bg-[#151D30]`)
*   **Borders**: Muted Steel Blue (`border-[#232D45]`)
*   **Text (Primary)**: Cool White (`text-[#F1F5F9]`)
*   **Text (Secondary)**: Muted Blue-Grey (`text-[#94A3B8]`)
*   **Brand Primary (Accent)**: Electric Cyan/Teal (`text-[#06B6D4]`, `bg-[#0891B2]`)
*   **Risk Level Colors**:
    *   **Low / Trust**: Emerald Green (`#10B981` / `text-emerald-400` / `bg-emerald-500/10`)
    *   **Medium**: Yellow/Amber (`#F59E0B` / `text-amber-400` / `bg-amber-500/10`)
    *   **High / Critical**: Crimson Red (`#EF4444` / `text-red-400` / `bg-red-500/10`)

### 2.2 Typography
*   **Font Family**: Clean sans-serif, using system fonts (`Inter`, `system-ui`, `-apple-system`) to match modern web architectures.
*   **Sizes & Weights**: Bold headings (`font-bold`, `tracking-tight`) with thin borders below, regular body spacing (`leading-relaxed`).

---

## 3. Core UI Principles
1.  **Report Screenshot Ready**: Every page must have clean margins, defined alignments, and complete data visualizations to look professional in final printed evaluations.
2.  **Instant Score Legibility**: Use colored circular progress indicators or bold numeric bars for risk ratings.
3.  **Visual Separation of Flags**: Red flags (threat indicators) and trust signals (mitigating factors) must render in distinct panels (Rose vs Emerald backgrounds).
4.  **Explainability Tooltips**: Complex keywords (e.g. homographs) must feature helper bubbles explaining the threat vector in plain English.
5.  **Professional Microcopy**: Use analytical terminology like *Indicators of Compromise (IoC)* and *Analysis Complete* instead of casual text.

---

## 4. Reusable Component Specifications

### 4.1 PageHeader
*   **Layout**: Left-aligned bold heading (`text-3xl font-bold tracking-tight`) with a cyan top accent strip or subtitle.
*   **Action Row**: Right-aligned buttons for quick utility transitions.

### 4.2 ScoreMeter
*   **Layout**: A central circular indicator (SVG path) or a horizontal thick segmented track.
*   **Behavior**: Colors dynamically interpolate based on the score (Green for 0-24, Amber for 25-49, Red for 50-100).
*   **Center Label**: Display score number as `XX/100` alongside the risk tier text (e.g., `CRITICAL`).

### 4.3 RiskBadge
*   **Layout**: Rounded small pill (`px-2.5 py-0.5 text-xs font-semibold`).
*   **Styling**:
    *   Low: `bg-emerald-500/10 text-emerald-400 border border-emerald-500/20`
    *   Medium: `bg-amber-500/10 text-amber-400 border border-amber-500/20`
    *   High/Critical: `bg-red-500/10 text-red-400 border border-red-500/20`

### 4.4 RedFlagList & TrustSignalList
*   **Layout**: List elements where each row is a structured warning block.
*   **Styling**:
    *   RedFlag: Prepend with a caution icon (Amber/Red), wrapped in a light red pill card.
    *   TrustSignal: Prepend with a shield check icon (Emerald), wrapped in a light green pill card.

### 4.5 ResultCard
*   **Layout**: Two-column layout shown after scanning.
    *   Left column: ScoreMeter + RiskBadge + Recommended Action alert box.
    *   Right column: Detailed explanation text + RedFlagList + TrustSignalList.

### 4.6 StatCard
*   **Layout**: Card containing a micro-graph or trend indicator.
*   **Elements**: Top label in small caps grey text, large numeric value in the center, and bottom context descriptor.

### 4.7 SimulationCard
*   **Layout**: Emulated email listing row.
*   **Elements**: Sender abbreviation avatar badge, subject line, snippet text, and a status pill indicating completed or unread state.

---

## 5. Page-Level Layout Design

### 5.1 Home (The Workspace Overview)
*   **Concept**: Threat intelligence center dashboard.
*   **Sections**:
    *   Hero grid containing quick-links to the Email Analyzer and URL Trust Analyzer.
    *   Status panel showing the health of the risk-parsing modules.
    *   Highlights from the simulation lab showing completion progress.

### 5.2 Email Risk Analyzer
*   **Concept**: Split-screen workbench.
*   **Left Pane**: Text inputs (Sender input, Subject input, Body textbox, comma-separated Links, and simulated attachments names).
*   **Right Pane**: Dynamic results panel. Initially displays a guide placeholder, and transitions to the ResultCard with animated score indicators once scanned.

### 5.3 URL Trust Analyzer
*   **Concept**: Domain inspection portal.
*   **Layout**: Single prominent input bar with a "Scan Link" button.
*   **Visuals**: Splitting the input domain into segments (protocol, subdomain, brand claimed, TLD) to visually highlight where red flags were caught.

### 5.4 Controlled Simulation Lab
*   **Concept**: Interactive sandboxed mail client.
*   **Layout**: Standard split-pane email client.
    *   Left sidebar: Inbox list of 5 mock emails (Scholarship, Expiry, Delivery, Internship, Bank).
    *   Middle pane: Full email content view.
    *   Right drawer/drawer overlay: Guided Feedback Engine containing possible actions (Trust, Report, Archive) and explanation drawer showing missed flags on incorrect submissions.

### 5.5 Analytics Dashboard
*   **Concept**: Institutional risk reporting.
*   **Widgets**:
    *   Completion accuracy charts (Pass vs Fail ratios).
    *   Bar charts representing the ranking counts of caught red flags.
    *   Aggregated score metrics suited for security training reviews.

### 5.6 Methodology (About MIRAGE)
*   **Concept**: Interactive project documentation.
*   **Layout**: Readable typography grid explaining the heuristic scoring formulas, ethical constraints, and academic resources list.
