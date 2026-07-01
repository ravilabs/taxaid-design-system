/**
 * FilingTag
 * Monospace tag for filing type codes (GSTR, TDS, ITR, etc.).
 *
 * Props:
 *   children  node    required  — the tag text, e.g. "GSTR-1"
 *   type      string  optional  — "gst" | "tds" | "it" | "info" | "error"
 *                                 controls color, defaults to "gst"
 *
 * Example:
 *   <FilingTag type="gst">GSTR-3B</FilingTag>
 *   <FilingTag type="tds">TDS Q2</FilingTag>
 */

const TAG_COLORS = {
  gst: { bg: "#EEF1FF", text: "#3A52C4" },
  tds: { bg: "#FDF5E8", text: "#9D6A00" },
  it: { bg: "#E6F9F2", text: "#0B7A56" },
  info: { bg: "#EBF5FE", text: "#1470B8" },
  error: { bg: "#FEEDED", text: "#C23535" },
};

export default function FilingTag({ children, type = "gst" }) {
  const colors = TAG_COLORS[type] || TAG_COLORS.gst;

  return (
    <span
      style={{
        fontFamily: "'Source Code Pro', monospace",
        fontSize: 11,
        fontWeight: 600,
        padding: "3px 10px",
        borderRadius: 4,
        background: colors.bg,
        color: colors.text,
        display: "inline-block",
        letterSpacing: "0.02em",
      }}
    >
      {children}
    </span>
  );
}
