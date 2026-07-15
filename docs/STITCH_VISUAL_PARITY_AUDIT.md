# MIRAGE: Stitch Visual Parity Audit

This document summarizes the visual mismatches between the current React frontend and the finalized Stitch design system, and defines the tokens and component changes required to achieve parity.

---

## 1. Stitch Design Summary

The finalized Stitch design defines a sophisticated, clean, **academic and institutional research console** visual style. It avoids typical dark "cyberpunk hacker" overlays and neon grids.
*   **Visual Philosophy**: Structured modular bento-box layouts, sharp typography, clean alignments, and professional microcopy (e.g. *Indicators of Compromise*, *Institutional Access*).
*   **Canvas Tone**: Light neutral gray-beige (`#fcf9f8` / `#F8F7F4`) which mimics high-end editorial and research publications.
*   **Branding & Style**:
    *   Primary Accent: Slate-teal (`#306372` / `#4a7c8c` / `#326574`)
    *   Borders: Muted steel gray-variant (`#c0c8cb` / `#E5E4E0`)
    *   Primary Text: Dark slate-black (`#1c1b1b`)
    *   Secondary Text: Muted slate gray (`#40484b`)
    *   Risk Indicators: High saturation, minimal area (Red `#ba1a1a`, Amber `#F59E0B`, Green `#10B981`)
    *   Shapes: Architectural, subtle 2px/4px rounding for default inputs/buttons, 8px/12px for bento cards.

---

## 2. Current Frontend Visual Mismatch Summary

*   **Color Theme**: The current React frontend is dark-themed (`#0B0F19` background and `#151D30` cards), whereas the finalized Stitch mockup uses a light-themed institutional palette (`#F8F7F4` background and `#ffffff` cards).
*   **Layout Composition**: The current layout uses a floating flex topbar and sidebar with rounded card containers, failing to match the structured static editorial grid and side panel layout of Stitch.
*   **Grid Density**: Current dashboard has very high margin-paddings and loose spacing, whereas Stitch utilizes a tighter bento-box grid with 24px gutters.
*   **Aesthetic Details**: Current components use glowing neon elements, shadow boxes, and rounded outlines, which conflict with the flat, precise, 1px solid border design system of Stitch.

---

## 3. Page-by-Page Mismatch List

| # | Page | Current State | Stitch Finalized Design Target |
| :--- | :--- | :--- | :--- |
| 1 | **Secure Login / Auth** | Neon glowing cards on pure black background, floating center form. | Split-pane grid. Left pane: student credentials and project details. Right pane: form fields, 1px border cards, demo login button. |
| 2 | **Overview / Home** | Standard dashboard cards with icons. | Bento grid structure, Hero with centered titles, Student Detail Card (MIT ADT University 2026), How MIRAGE Works step connectors, and Credibility Strip. |
| 3 | **Email Risk Analyzer** | Multi-step wizards or plain vertical forms. | Split workbench layout. Left column: Input parameters (Sender, Subject, Body, links). Right column: detailed scan reports, SVG circle gauge, action buttons. |
| 4 | **URL Trust Analyzer** | Single text field on dark panel. | URL input panel, parsed domain segment highlights (Protocol, Subdomain, Root Domain, Keywords), and Risk/Trust indicator blocks. |
| 5 | **Controlled Simulation Lab** | Custom client view with dark elements. | Editorial email client interface. Top scenario progress bar (e.g. 20%), list of incoming mock emails, interactive panels for action logs (Click Link, Reply, Report). |
| 6 | **Awareness Dashboard** | High-level chart panels. | Aggregated stats cards (84% Average Awareness), common red flag horizontal bar charts, operational module status panels, and a recent activity log table. |
| 7 | **Methodology / About** | Unformatted text blocks. | Structured research manuscript view, mathematical score calculation formula, tech stack table, and 2026 copyright footers. |

---

## 4. Components to Rewrite

1.  **Layout & Navbar**: Switch from dark floating design to side-docked panel and top app bar with research metadata and student bio.
2.  **ScoreMeter**: Rewrite the radial gauge to use a clean circular SVG track with exact color transitions (Green/Amber/Red) and numeric overlays.
3.  **RiskBadge**: Standardize data chips with subtle colors and border strokes.
4.  **StatCard**: Refactor stats to match the clean metrics panels.
5.  **ResultCard**: Redesign container with dual-column layout and recommendation alerts.
6.  **RedFlagList & TrustSignalList**: Standardize lists using soft background alerts.
7.  **SimulationCard**: Refactor to render email listing rows with sender avatars.

---

## 5. CSS/Tailwind Design Tokens to Implement

We will define the following styling tokens in `tailwind.config.js` and `frontend/src/index.css`:

```javascript
colors: {
  background: "#F8F7F4",           // Canvas / Body bg
  surface: "#ffffff",              // Bento card bg
  "surface-container-low": "#f6f3f2",
  "surface-container": "#f0eded",
  "surface-container-high": "#eae7e7",
  "surface-container-highest": "#e5e2e1",
  primary: "#306372",              // Main Slate-Teal Brand
  "primary-container": "#4a7c8c",
  outline: "#70787b",              // Main borders
  "outline-variant": "#c0c8cb",    // Secondary borders
  "on-surface": "#1c1b1b",         // Primary Text
  "on-surface-variant": "#40484b", // Secondary Text
  error: "#ba1a1a",                // High risk
  "error-container": "#ffdad6",
  "on-error-container": "#93000a",
}
```

---

## 6. Implementation Action Plan

*   **Phase 1**: centralized design tokens setup (`index.css` & `tailwind.config.js`).
*   **Phase 2**: layout, navigation shell, page header components refactor.
*   **Phase 3**: core custom widgets (`ScoreMeter`, `RiskBadge`, list components).
*   **Phase 4**: login page and main overview page implementation.
*   **Phase 5**: analyzer and lab screens.
*   **Phase 6**: dashboard and methodology pages.
*   **Phase 7**: verification, screenshot generation, and logging.
