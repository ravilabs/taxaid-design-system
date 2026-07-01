# Components

Six dependency-free React components implementing the Taxaid Design System. Each file is self-contained — copy the one you need into your project. All use inline styles with the exact Taxaid hex values, so they work whether or not you've merged the Tailwind config.

| Component | Purpose |
|---|---|
| `ComplianceRing.jsx` | SVG donut showing obligation-level filing completion — the signature Taxaid element |
| `StatusBadge.jsx` | Pill badge for filing states: filed, processing, pending, overdue, draft |
| `FilingTag.jsx` | Monospace tag for filing type codes: GSTR, TDS, ITR |
| `KpiCard.jsx` | Summary metric card with left-border accent and icon box |
| `Alert.jsx` | Left-border accent banner for confirmations, deadlines, and errors |
| `SidebarNavItem.jsx` | A single row for the dark sidebar navigation |

## Usage

```jsx
import ComplianceRing from "./components/ComplianceRing"
import StatusBadge from "./components/StatusBadge"
import FilingTag from "./components/FilingTag"
import KpiCard from "./components/KpiCard"
import Alert from "./components/Alert"
import SidebarNavItem from "./components/SidebarNavItem"

function FilingDashboard() {
  return (
    <div>
      <ComplianceRing percentage={94} label="GST" sublabel="22 / 24 filed" color="primary" />

      <StatusBadge status="overdue" />

      <FilingTag type="tds">TDS Q2</FilingTag>

      <KpiCard
        label="Compliance rate"
        value="94%"
        trend="+6% from last month"
        color="success"
        icon={<i className="ti ti-shield-check" />}
      />

      <Alert variant="danger" title="TDS Q2 return is overdue" icon={<i className="ti ti-circle-x" />}>
        Deadline was 31 Oct 2024 · Late fee ₹200/day applies.
      </Alert>

      <div style={{ background: "#2B3A67", width: 240 }}>
        <SidebarNavItem
          icon={<i className="ti ti-file-text" />}
          label="GST Filings"
          badge="3"
          active
        />
      </div>
    </div>
  )
}
```

## Icons

Components accept any icon as a React node via the `icon` prop — no icon library is bundled. The live demo uses [Tabler Icons](https://tabler.io/icons) via webfont (`<i className="ti ti-name" />`), but `lucide-react`, `@tabler/icons-react`, or inline SVG all work identically.

## Fonts

Components assume Poppins and Source Code Pro are loaded on the page:

```html
<link href="https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600&family=Source+Code+Pro:wght@400;500&display=swap" rel="stylesheet">
```

## Adding a component

See [../CONTRIBUTING.md](../CONTRIBUTING.md) for the token-first rules before submitting a new one.
