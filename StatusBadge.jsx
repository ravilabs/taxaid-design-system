/**
 * KpiCard
 * Summary metric card with a left-border accent and icon box.
 * Pair with any Tabler icon component or icon font class for the `icon` prop.
 *
 * Props:
 *   label      string  required  — uppercase label, e.g. "Total Filings"
 *   value      string  required  — the metric value, e.g. "24" or "₹12,400"
 *   trend      string  optional  — small trend line below the value, e.g. "+3 vs last quarter"
 *   trendUp    boolean optional  — true colors the trend green, false colors it red, defaults to true
 *   color      string  optional  — "primary" | "success" | "warning" | "danger" | "info"
 *                                  controls the left border and icon box, defaults to "primary"
 *   icon       node    optional  — icon element rendered in the top-right box (e.g. <i className="ti ti-file-check" />)
 *   mono       boolean optional  — render the value in Source Code Pro (for currency amounts), defaults to false
 *
 * Example:
 *   <KpiCard
 *     label="Compliance rate"
 *     value="94%"
 *     trend="+6% from last month"
 *     color="success"
 *     icon={<i className="ti ti-shield-check" />}
 *   />
 */

const COLOR_MAP = {
  primary: { border: "#556EE6", iconBg: "#EEF1FF", iconColor: "#556EE6" },
  success: { border: "#34C38F", iconBg: "#E6F9F2", iconColor: "#34C38F" },
  warning: { border: "#F1B44C", iconBg: "#FDF5E8", iconColor: "#F1B44C" },
  danger: { border: "#F46A6A", iconBg: "#FEEDED", iconColor: "#F46A6A" },
  info: { border: "#50A5F1", iconBg: "#EBF5FE", iconColor: "#50A5F1" },
};

export default function KpiCard({
  label,
  value,
  trend,
  trendUp = true,
  color = "primary",
  icon,
  mono = false,
}) {
  const palette = COLOR_MAP[color] || COLOR_MAP.primary;

  return (
    <div
      style={{
        background: "#FFFFFF",
        borderRadius: 8,
        padding: 18,
        boxShadow: "0 2px 4px rgba(0,0,0,0.06)",
        borderLeft: `3px solid ${palette.border}`,
        fontFamily: "Poppins, sans-serif",
      }}
    >
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
        <div>
          <div
            style={{
              fontSize: 10,
              fontWeight: 500,
              letterSpacing: "0.05em",
              textTransform: "uppercase",
              color: "#74788D",
              marginBottom: 8,
            }}
          >
            {label}
          </div>
          <div
            style={{
              fontSize: 22,
              fontWeight: 600,
              color: "#495057",
              fontFamily: mono ? "'Source Code Pro', monospace" : "Poppins, sans-serif",
            }}
          >
            {value}
          </div>
        </div>
        {icon && (
          <div
            style={{
              background: palette.iconBg,
              color: palette.iconColor,
              width: 40,
              height: 40,
              borderRadius: 8,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              flexShrink: 0,
              fontSize: 20,
            }}
          >
            {icon}
          </div>
        )}
      </div>
      {trend && (
        <div
          style={{
            marginTop: 10,
            fontSize: 11,
            color: trendUp ? "#34C38F" : "#F46A6A",
          }}
        >
          {trend}
        </div>
      )}
    </div>
  );
}
