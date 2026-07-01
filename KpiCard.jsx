/**
 * SidebarNavItem
 * A single navigation row for the Taxaid dark sidebar (#2B3A67).
 * Render inside a container styled with background: var(--taxaid-sidebar).
 *
 * Props:
 *   icon      node     required  — icon element (e.g. <i className="ti ti-layout-dashboard" />)
 *   label     string   required  — nav item text
 *   active    boolean  optional  — highlights the item as the current page, defaults to false
 *   badge     string   optional  — small count badge on the right (e.g. "3")
 *   badgeColor string  optional  — "danger" | "warning", defaults to "danger"
 *   onClick   func     optional  — click handler
 *
 * Example:
 *   <SidebarNavItem
 *     icon={<i className="ti ti-file-text" />}
 *     label="GST Filings"
 *     badge="3"
 *     onClick={() => navigate("/gst-filings")}
 *   />
 */

export default function SidebarNavItem({
  icon,
  label,
  active = false,
  badge,
  badgeColor = "danger",
  onClick,
}) {
  const badgeBg = badgeColor === "warning" ? "#F1B44C" : "#F46A6A";

  return (
    <div
      onClick={onClick}
      role={onClick ? "button" : undefined}
      tabIndex={onClick ? 0 : undefined}
      style={{
        display: "flex",
        alignItems: "center",
        gap: 9,
        padding: "9px 12px",
        margin: "1px 8px",
        borderRadius: 6,
        cursor: onClick ? "pointer" : "default",
        background: active ? "rgba(255,255,255,0.12)" : "transparent",
        fontFamily: "Poppins, sans-serif",
      }}
    >
      <span
        style={{
          fontSize: 15,
          color: active ? "#FFFFFF" : "rgba(255,255,255,0.55)",
          display: "flex",
        }}
      >
        {icon}
      </span>
      <span
        style={{
          fontSize: 12,
          color: active ? "#FFFFFF" : "rgba(255,255,255,0.65)",
          fontWeight: active ? 500 : 400,
        }}
      >
        {label}
      </span>
      {badge && (
        <span
          style={{
            background: badgeBg,
            color: "#FFFFFF",
            fontSize: 9,
            fontWeight: 600,
            padding: "2px 6px",
            borderRadius: 10,
            marginLeft: "auto",
          }}
        >
          {badge}
        </span>
      )}
    </div>
  );
}
