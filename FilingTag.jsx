/**
 * ComplianceRing
 * Signature Taxaid component — an SVG donut indicator showing obligation-level
 * filing completion (e.g. GST, TDS, Income Tax, PF/ESI).
 *
 * Props:
 *   percentage  number   required  — 0 to 100
 *   label       string   required  — short label below the ring (e.g. "GST")
 *   sublabel    string   optional  — secondary text below the label (e.g. "22 / 24 filed")
 *   color       string   optional  — "primary" | "success" | "warning" | "danger" | "info"
 *                                    defaults to "primary"
 *   size        number   optional  — ring diameter in px, defaults to 90
 *
 * Example:
 *   <ComplianceRing percentage={94} label="GST" sublabel="22 / 24 filed" color="primary" />
 */

const RING_COLORS = {
  primary: "#556EE6",
  success: "#34C38F",
  warning: "#F1B44C",
  danger: "#F46A6A",
  info: "#50A5F1",
};

export default function ComplianceRing({
  percentage,
  label,
  sublabel,
  color = "primary",
  size = 90,
}) {
  const clamped = Math.max(0, Math.min(100, percentage));
  const strokeWidth = size * 0.1;
  const radius = (size - strokeWidth) / 2 - 2;
  const circumference = 2 * Math.PI * radius;
  const dashoffset = circumference * (1 - clamped / 100);
  const center = size / 2;
  const stroke = RING_COLORS[color] || RING_COLORS.primary;

  return (
    <div style={{ textAlign: "center" }}>
      <svg
        width={size}
        height={size}
        viewBox={`0 0 ${size} ${size}`}
        role="img"
        aria-label={`${label} compliance ${clamped}%`}
      >
        <circle
          cx={center}
          cy={center}
          r={radius}
          fill="none"
          stroke="#EFF2F7"
          strokeWidth={strokeWidth}
        />
        <circle
          cx={center}
          cy={center}
          r={radius}
          fill="none"
          stroke={stroke}
          strokeWidth={strokeWidth}
          strokeDasharray={circumference}
          strokeDashoffset={dashoffset}
          strokeLinecap="round"
          transform={`rotate(-90 ${center} ${center})`}
        />
        <text
          x={center}
          y={center + size * 0.05}
          textAnchor="middle"
          fontFamily="Poppins, sans-serif"
          fontSize={size * 0.145}
          fontWeight="600"
          fill="#495057"
        >
          {clamped}%
        </text>
      </svg>
      <div
        style={{
          fontSize: 12,
          fontWeight: 500,
          color: "#495057",
          marginTop: 6,
          fontFamily: "Poppins, sans-serif",
        }}
      >
        {label}
      </div>
      {sublabel && (
        <div
          style={{
            fontSize: 10,
            color: "#74788D",
            fontFamily: "Poppins, sans-serif",
          }}
        >
          {sublabel}
        </div>
      )}
    </div>
  );
}
