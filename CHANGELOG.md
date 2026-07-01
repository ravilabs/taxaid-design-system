// =========================================================
// Taxaid Design System — v3.7
// Business Tax & Financial Compliance
// Author: Ravi Bheesetty
//
// LOVABLE.DEV SETUP:
// Merge the `extend` object below into your
// tailwind.config.ts → theme → extend section.
//
// Example:
//   import type { Config } from "tailwindcss"
//   import { taxaidExtend } from "./taxaid-tailwind.config"
//
//   const config: Config = {
//     theme: { extend: { ...taxaidExtend } }
//   }
// =========================================================

export const taxaidExtend = {
  fontFamily: {
    sans: ["Poppins", "-apple-system", "BlinkMacSystemFont", "sans-serif"],
    mono: ["Source Code Pro", "'Courier New'", "Courier", "monospace"],
  },

  colors: {
    taxaid: {
      // ── Primary Indigo Scale ──────────────────────────────
      primary:            "#556EE6",
      "primary-hover":    "#4458CC",
      "primary-50":       "#EEF1FF",
      "primary-200":      "#C4CDFA",
      "primary-400":      "#8B98F2",
      "primary-600":      "#556EE6",
      "primary-700":      "#3A52C4",
      "primary-800":      "#2B3A8C",
      "primary-900":      "#1C2660",

      // ── Semantic ─────────────────────────────────────────
      success:            "#34C38F",
      "success-subtle":   "#E6F9F2",
      "success-text":     "#0B7A56",

      warning:            "#F1B44C",
      "warning-subtle":   "#FDF5E8",
      "warning-text":     "#9D6A00",

      danger:             "#F46A6A",
      "danger-subtle":    "#FEEDED",
      "danger-text":      "#C23535",

      info:               "#50A5F1",
      "info-subtle":      "#EBF5FE",
      "info-text":        "#1470B8",

      // ── Surface & Layout ─────────────────────────────────
      sidebar:            "#2B3A67",
      "sidebar-hover":    "#344578",
      "page-bg":          "#F8F8FB",
      surface:            "#FFFFFF",
      "surface-alt":      "#FAFAFA",
      border:             "#EFF2F7",
      "border-strong":    "#DEE2E6",

      // ── Text ─────────────────────────────────────────────
      "text-primary":     "#495057",
      "text-secondary":   "#74788D",
      "text-muted":       "#ADB5BD",
    },
  },

  borderRadius: {
    "taxaid-sm":   "4px",    // Tags, chips, code badges
    "taxaid-md":   "6px",    // Buttons, inputs, dropdowns
    "taxaid-lg":   "8px",    // Cards, panels, KPI blocks
    "taxaid-xl":   "12px",   // Modals, drawers
    "taxaid-full": "50px",   // Status pills, count badges
  },

  boxShadow: {
    "taxaid-sm": "0 2px 4px rgba(0, 0, 0, 0.06)",    // Default card
    "taxaid-md": "0 4px 12px rgba(0, 0, 0, 0.10)",   // Dropdown, tooltip
    "taxaid-lg": "0 8px 24px rgba(0, 0, 0, 0.14)",   // Modal, sidebar
  },

  spacing: {
    "taxaid-1":  "4px",
    "taxaid-2":  "8px",
    "taxaid-3":  "12px",
    "taxaid-4":  "16px",
    "taxaid-5":  "20px",
    "taxaid-6":  "24px",
    "taxaid-8":  "32px",
    "taxaid-10": "40px",
    "taxaid-12": "48px",
  },

  fontSize: {
    "taxaid-display": ["24px", { lineHeight: "1.2", fontWeight: "600" }],  // Page titles
    "taxaid-h1":      ["18px", { lineHeight: "1.3", fontWeight: "600" }],  // Section headings
    "taxaid-h2":      ["15px", { lineHeight: "1.4", fontWeight: "600" }],  // Card headings
    "taxaid-h3":      ["13px", { lineHeight: "1.5", fontWeight: "500" }],  // Sub-section
    "taxaid-body":    ["13px", { lineHeight: "1.6", fontWeight: "400" }],  // Body copy
    "taxaid-label":   ["10px", { lineHeight: "1.4", fontWeight: "500", letterSpacing: "0.05em" }], // UPPERCASE labels
    "taxaid-mono":    ["13px", { lineHeight: "1.6", fontWeight: "400" }],  // GSTINs, amounts
  },
};

// ── Component Patterns Reference ────────────────────────────
//
// KPI Card:
//   className="bg-white rounded-taxaid-lg p-taxaid-5 shadow-taxaid-sm
//              border-l-[3px] border-l-taxaid-primary"
//
// Status Badge — Filed:
//   className="bg-taxaid-success-subtle text-taxaid-success-text
//              text-[11px] font-medium px-3 py-1 rounded-taxaid-full"
//
// Filing Tag — GSTR:
//   className="bg-taxaid-primary-50 text-taxaid-primary-700
//              font-mono text-[11px] font-semibold px-2.5 py-0.5
//              rounded-taxaid-sm"
//
// Sidebar Nav Item (active):
//   className="flex items-center gap-2.5 px-3 py-2 mx-2 rounded-taxaid-md
//              bg-white/[0.12] text-white font-medium text-[13px]"
//
// Alert — Warning:
//   className="bg-taxaid-warning-subtle border-l-[3px] border-l-taxaid-warning
//              rounded-r-taxaid-md px-4 py-3 flex items-start gap-3"
//
// Data Table Header:
//   className="text-[10px] font-semibold uppercase tracking-wider
//              text-taxaid-text-secondary py-2.5 px-3 border-b-2
//              border-taxaid-border"
//
// ── Compliance Ring (SVG) Reference ─────────────────────────
//
// circumference (r=28, stroke-width=8) = 175.9px
// dashoffset = 175.9 × (1 - percentage / 100)
//
// Example: 94% compliance
//   <svg width="90" height="90" viewBox="0 0 90 90">
//     {/* Track */}
//     <circle cx="45" cy="45" r="28" fill="none"
//       stroke="#EFF2F7" strokeWidth="9" />
//     {/* Progress */}
//     <circle cx="45" cy="45" r="28" fill="none"
//       stroke="#556EE6" strokeWidth="9"
//       strokeDasharray="175.9"
//       strokeDashoffset={175.9 * (1 - compliance / 100)}
//       strokeLinecap="round"
//       transform="rotate(-90 45 45)" />
//     <text x="45" y="50" textAnchor="middle"
//       fontFamily="Poppins, sans-serif"
//       fontSize="13" fontWeight="600" fill="#495057">
//       {compliance}%
//     </text>
//   </svg>
