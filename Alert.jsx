/**
 * StatusBadge
 * Pill-shaped status indicator for filing states.
 *
 * Props:
 *   status  string  required  — "filed" | "processing" | "pending" | "overdue" | "draft"
 *   label   string  optional  — override the default label text for the status
 *
 * Example:
 *   <StatusBadge status="filed" />
 *   <StatusBadge status="overdue" label="2 days late" />
 */

const STATUS_CONFIG = {
  filed: { bg: "#E6F9F2", text: "#0B7A56", dot: "#34C38F", defaultLabel: "Filed" },
  processing: { bg: "#EBF5FE", text: "#1470B8", dot: "#50A5F1", defaultLabel: "Processing" },
  pending: { bg: "#FDF5E8", text: "#9D6A00", dot: "#F1B44C", defaultLabel: "Pending" },
  overdue: { bg: "#FEEDED", text: "#C23535", dot: "#F46A6A", defaultLabel: "Overdue" },
  draft: { bg: "#F8F8FB", text: "#74788D", dot: "#ADB5BD", defaultLabel: "Draft" },
};

export default function StatusBadge({ status, label }) {
  const config = STATUS_CONFIG[status] || STATUS_CONFIG.draft;

  return (
    <span
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: 5,
        fontFamily: "Poppins, sans-serif",
        fontSize: 11,
        fontWeight: 500,
        padding: "4px 12px",
        borderRadius: 50,
        background: config.bg,
        color: config.text,
        border: status === "draft" ? "1px solid #EFF2F7" : "none",
      }}
    >
      <span
        style={{
          width: 6,
          height: 6,
          borderRadius: "50%",
          background: config.dot,
          display: "inline-block",
        }}
      />
      {label || config.defaultLabel}
    </span>
  );
}
