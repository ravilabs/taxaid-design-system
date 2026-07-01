<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>Taxaid Design System — v3.7</title>
<meta name="description" content="An open-source design system for Indian tax and financial compliance software. Tokens, components, and a live reference dashboard for GST, TDS, Income Tax, and PF/ESI filing products.">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600&family=Source+Code+Pro:wght@400;500&display=swap" rel="stylesheet">
<link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/tabler-icons/3.35.0/tabler-icons.min.css">
<style>
  * { box-sizing: border-box; margin: 0; padding: 0; }
  html { scroll-behavior: smooth; }
  body {
    font-family: 'Poppins', -apple-system, sans-serif;
    font-size: 13px;
    color: #495057;
    background: #F1F1F5;
    line-height: 1.6;
  }
  .sr-only {
    position: absolute; width: 1px; height: 1px; padding: 0; margin: -1px;
    overflow: hidden; clip: rect(0,0,0,0); white-space: nowrap; border: 0;
  }
  a { color: inherit; }

  .page-header {
    background: #1C2660;
    padding: 56px 24px 64px;
    text-align: center;
    color: #fff;
  }
  .page-header .eyebrow {
    font-size: 11px; font-weight: 500; letter-spacing: 1px; text-transform: uppercase;
    color: rgba(255,255,255,.5); margin-bottom: 12px;
  }
  .page-header h1 {
    font-size: 32px; font-weight: 600; margin-bottom: 12px; letter-spacing: -0.5px;
  }
  .page-header p {
    font-size: 14px; color: rgba(255,255,255,.65); max-width: 560px; margin: 0 auto 28px;
  }
  .header-links { display: flex; gap: 10px; justify-content: center; flex-wrap: wrap; }
  .header-links a {
    display: inline-flex; align-items: center; gap: 6px;
    font-size: 12px; font-weight: 500; text-decoration: none;
    padding: 9px 18px; border-radius: 6px; transition: opacity .15s;
  }
  .header-links a:hover { opacity: .85; }
  .btn-primary { background: #556EE6; color: #fff; }
  .btn-ghost { background: rgba(255,255,255,.1); color: #fff; border: 1px solid rgba(255,255,255,.2); }

  .page-wrap { max-width: 1040px; margin: -36px auto 0; padding: 0 20px 60px; }

  .page-footer {
    text-align: center; padding: 36px 20px 48px; font-size: 12px; color: #74788D;
  }
  .page-footer a { color: #556EE6; text-decoration: none; font-weight: 500; }
  .page-footer .divider { color: #ADB5BD; margin: 0 8px; }

  .tcd { font-family: 'Poppins', sans-serif; font-size: 13px; color: #495057; border: 1px solid #EFF2F7; border-radius: 10px; overflow: hidden; background: #fff; box-shadow: 0 8px 24px rgba(28,38,96,.10); }
  .tcd-tab { background: none; border: none; border-bottom: 2px solid transparent; padding: 15px 16px; font-family: 'Poppins', sans-serif; font-size: 12px; font-weight: 500; color: #74788D; cursor: pointer; white-space: nowrap; transition: color .15s; }
  .tcd-tab:hover { color: #495057; }
  .tcd-tab.on { color: #556EE6; border-bottom-color: #556EE6; }
  .tcd-tabs { background: #fff; border-bottom: 1px solid #EFF2F7; display: flex; overflow-x: auto; }
  .tcd-sec { padding: 28px; background: #F8F8FB; min-height: 200px; }
  .tcd-h { font-size: 10px; font-weight: 600; letter-spacing: .8px; text-transform: uppercase; color: #74788D; padding-bottom: 10px; border-bottom: 1px solid #EFF2F7; margin-bottom: 18px; }
  .tcd-subh { font-size: 10px; font-weight: 600; letter-spacing: .6px; text-transform: uppercase; color: #ADB5BD; margin: 16px 0 10px; }
  .tcd-card { background: #fff; border-radius: 8px; padding: 20px; box-shadow: 0 2px 4px rgba(0,0,0,.06); }
  .tcd-grid { display: grid; gap: 12px; margin-bottom: 20px; }
  .mono { font-family: 'Source Code Pro', monospace; }
  .tcd-row { display: flex; flex-wrap: wrap; gap: 10px; align-items: center; margin-bottom: 14px; }
  .code-blk { background: #1C2660; color: #C4CDFA; font-family: 'Source Code Pro', monospace; font-size: 11px; border-radius: 6px; padding: 14px 16px; width: 100%; border: none; resize: none; line-height: 1.75; outline: none; letter-spacing: .02em; }
  .copy-btn { position: absolute; top: 10px; right: 10px; background: #556EE6; color: #fff; border: none; border-radius: 5px; font-family: 'Poppins', sans-serif; font-size: 10px; font-weight: 500; padding: 5px 11px; cursor: pointer; transition: background .2s; }
  @media (max-width: 640px) {
    .page-header h1 { font-size: 24px; }
    .tcd-sec { padding: 18px; }
  }
</style>
</head>
<body>

<header class="page-header">
  <div class="eyebrow">Open source · MIT licensed</div>
  <h1>Taxaid Design System</h1>
  <p>A UI design system built specifically for Indian tax and financial compliance software — GST, TDS, Income Tax, and PF/ESI filing products. Tokens, components, and a live reference layout, free to use in any project.</p>
  <div class="header-links">
    <a class="btn-primary" href="https://github.com/ravilabs/taxaid-design-system"><i class="ti ti-brand-github" aria-hidden="true"></i> View on GitHub</a>
    <a class="btn-ghost" href="#tokens"><i class="ti ti-download" aria-hidden="true"></i> Get tokens</a>
    <a class="btn-ghost" href="https://github.com/ravilabs/taxaid-design-system/tree/main/components"><i class="ti ti-puzzle" aria-hidden="true"></i> Components</a>
  </div>
</header>

<main class="page-wrap">
<div class="tcd">
<h2 class="sr-only">Taxaid Design System v3.7 — interactive reference covering foundations, components, navigation, data display, feedback patterns, and a full dashboard layout</h2>

<div style="background:#2B3A67;padding:18px 24px;display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px">
  <div>
    <div style="font-size:17px;font-weight:600;color:#fff;letter-spacing:-.2px">Taxaid <span style="font-weight:400;color:rgba(255,255,255,.45)">Design System</span></div>
    <div style="font-size:11px;color:rgba(255,255,255,.4);margin-top:3px">Business Tax &amp; Financial Compliance · v3.7 · Ravi Bheesetty</div>
  </div>
  <div style="display:flex;gap:6px;flex-wrap:wrap">
    <code style="font-family:'Source Code Pro',monospace;font-size:10px;color:rgba(255,255,255,.5);background:rgba(255,255,255,.08);padding:3px 9px;border-radius:4px">Poppins</code>
    <code style="font-family:'Source Code Pro',monospace;font-size:10px;color:rgba(255,255,255,.5);background:rgba(255,255,255,.08);padding:3px 9px;border-radius:4px">#556EE6</code>
    <code style="font-family:'Source Code Pro',monospace;font-size:10px;color:rgba(255,255,255,.5);background:rgba(255,255,255,.08);padding:3px 9px;border-radius:4px">MIT</code>
  </div>
</div>

<div class="tcd-tabs">
  <button class="tcd-tab on" data-t="tcd-f">Foundations</button>
  <button class="tcd-tab" data-t="tcd-c">Components</button>
  <button class="tcd-tab" data-t="tcd-n">Navigation</button>
  <button class="tcd-tab" data-t="tcd-d">Data</button>
  <button class="tcd-tab" data-t="tcd-fb">Feedback</button>
  <button class="tcd-tab" data-t="tcd-l">Layout</button>
  <button class="tcd-tab" data-t="tcd-dt" style="color:#34C38F" id="tokens">Get Started</button>
</div>

<div id="tcd-f" class="tcd-sec">
  <div class="tcd-h">Color System</div>
  <div class="tcd-grid" style="grid-template-columns:repeat(auto-fit,minmax(200px,1fr))">
    <div class="tcd-card">
      <div style="font-size:11px;font-weight:500;color:#74788D;margin-bottom:12px">Primary · Indigo Scale</div>
      <div style="display:flex;gap:4px;margin-bottom:12px">
        <div style="flex:1;height:32px;background:#EEF1FF;border-radius:4px" title="#EEF1FF · 50"></div>
        <div style="flex:1;height:32px;background:#C4CDFA;border-radius:4px" title="#C4CDFA · 200"></div>
        <div style="flex:1;height:32px;background:#8B98F2;border-radius:4px" title="#8B98F2 · 400"></div>
        <div style="flex:1.5;height:32px;background:#556EE6;border-radius:4px" title="#556EE6 · 600 primary"></div>
        <div style="flex:1;height:32px;background:#3A52C4;border-radius:4px" title="#3A52C4 · 700"></div>
        <div style="flex:1;height:32px;background:#2B3A8C;border-radius:4px" title="#2B3A8C · 800"></div>
        <div style="flex:1;height:32px;background:#2B3A67;border-radius:4px" title="#2B3A67 · Sidebar"></div>
      </div>
      <div style="display:flex;flex-wrap:wrap;gap:6px">
        <span style="background:#EEF1FF;color:#3A52C4;font-size:10px;font-weight:500;padding:3px 8px;border-radius:4px" class="mono">50</span>
        <span style="background:#556EE6;color:#fff;font-size:10px;font-weight:500;padding:3px 8px;border-radius:4px" class="mono">600 · Primary</span>
        <span style="background:#2B3A67;color:#fff;font-size:10px;font-weight:500;padding:3px 8px;border-radius:4px" class="mono">Sidebar</span>
      </div>
    </div>
    <div class="tcd-card">
      <div style="font-size:11px;font-weight:500;color:#74788D;margin-bottom:12px">Semantic Palette</div>
      <div style="display:flex;flex-direction:column;gap:8px">
        <div style="display:flex;align-items:center;gap:10px"><div style="width:36px;height:36px;border-radius:6px;background:#34C38F;flex-shrink:0"></div><div><div style="font-size:12px;font-weight:500">Success</div><div class="mono" style="font-size:10px;color:#74788D">#34C38F · Filed</div></div><div style="width:36px;height:36px;border-radius:6px;background:#E6F9F2;border:1px solid #D0F0E4;flex-shrink:0;margin-left:auto"></div></div>
        <div style="display:flex;align-items:center;gap:10px"><div style="width:36px;height:36px;border-radius:6px;background:#F1B44C;flex-shrink:0"></div><div><div style="font-size:12px;font-weight:500">Warning</div><div class="mono" style="font-size:10px;color:#74788D">#F1B44C · Pending</div></div><div style="width:36px;height:36px;border-radius:6px;background:#FDF5E8;border:1px solid #FAE8C4;flex-shrink:0;margin-left:auto"></div></div>
        <div style="display:flex;align-items:center;gap:10px"><div style="width:36px;height:36px;border-radius:6px;background:#F46A6A;flex-shrink:0"></div><div><div style="font-size:12px;font-weight:500">Danger</div><div class="mono" style="font-size:10px;color:#74788D">#F46A6A · Overdue</div></div><div style="width:36px;height:36px;border-radius:6px;background:#FEEDED;border:1px solid #FAD0D0;flex-shrink:0;margin-left:auto"></div></div>
        <div style="display:flex;align-items:center;gap:10px"><div style="width:36px;height:36px;border-radius:6px;background:#50A5F1;flex-shrink:0"></div><div><div style="font-size:12px;font-weight:500">Info</div><div class="mono" style="font-size:10px;color:#74788D">#50A5F1 · Processing</div></div><div style="width:36px;height:36px;border-radius:6px;background:#EBF5FE;border:1px solid #C8E5FB;flex-shrink:0;margin-left:auto"></div></div>
      </div>
    </div>
    <div class="tcd-card">
      <div style="font-size:11px;font-weight:500;color:#74788D;margin-bottom:12px">Surface &amp; Text Tokens</div>
      <div style="display:flex;flex-direction:column;gap:7px">
        <div style="display:flex;align-items:center;justify-content:space-between;padding:7px 10px;background:#F8F8FB;border-radius:6px;border:1px solid #EFF2F7"><span style="font-size:12px">Page Background</span><code class="mono" style="font-size:10px;color:#74788D">#F8F8FB</code></div>
        <div style="display:flex;align-items:center;justify-content:space-between;padding:7px 10px;background:#fff;border-radius:6px;border:1px solid #EFF2F7"><span style="font-size:12px">Surface / Card</span><code class="mono" style="font-size:10px;color:#74788D">#FFFFFF</code></div>
        <div style="display:flex;align-items:center;justify-content:space-between;padding:7px 10px;background:#EFF2F7;border-radius:6px"><span style="font-size:12px">Border</span><code class="mono" style="font-size:10px;color:#74788D">#EFF2F7</code></div>
        <div style="display:flex;align-items:center;justify-content:space-between;padding:7px 10px;background:#fff;border-radius:6px;border:1px solid #EFF2F7"><span style="font-size:12px;color:#495057">Text Primary</span><code class="mono" style="font-size:10px;color:#74788D">#495057</code></div>
        <div style="display:flex;align-items:center;justify-content:space-between;padding:7px 10px;background:#fff;border-radius:6px;border:1px solid #EFF2F7"><span style="font-size:12px;color:#74788D">Text Secondary</span><code class="mono" style="font-size:10px;color:#74788D">#74788D</code></div>
        <div style="display:flex;align-items:center;justify-content:space-between;padding:7px 10px;background:#fff;border-radius:6px;border:1px solid #EFF2F7"><span style="font-size:12px;color:#ADB5BD">Text Muted</span><code class="mono" style="font-size:10px;color:#ADB5BD">#ADB5BD</code></div>
      </div>
    </div>
  </div>

  <div class="tcd-h">Typography · Poppins + Source Code Pro</div>
  <div class="tcd-grid" style="grid-template-columns:1fr 1fr">
    <div class="tcd-card">
      <div style="font-size:11px;font-weight:500;color:#74788D;margin-bottom:16px">Type Scale · Poppins</div>
      <div style="border-bottom:1px solid #EFF2F7;padding-bottom:12px;margin-bottom:10px"><div style="font-size:24px;font-weight:600;color:#495057;line-height:1.2">GSTIN Filing Portal</div><div style="font-size:10px;color:#ADB5BD;margin-top:3px">Display · 24px / 600</div></div>
      <div style="border-bottom:1px solid #EFF2F7;padding-bottom:10px;margin-bottom:10px"><div style="font-size:18px;font-weight:600;color:#495057">Compliance Overview</div><div style="font-size:10px;color:#ADB5BD;margin-top:2px">H1 · 18px / 600</div></div>
      <div style="border-bottom:1px solid #EFF2F7;padding-bottom:10px;margin-bottom:10px"><div style="font-size:15px;font-weight:600;color:#495057">GST Filing Status</div><div style="font-size:10px;color:#ADB5BD;margin-top:2px">H2 · 15px / 600</div></div>
      <div style="border-bottom:1px solid #EFF2F7;padding-bottom:10px;margin-bottom:10px"><div style="font-size:13px;font-weight:500;color:#495057">GSTR-3B · October 2024</div><div style="font-size:10px;color:#ADB5BD;margin-top:2px">H3 · 13px / 500</div></div>
      <div style="border-bottom:1px solid #EFF2F7;padding-bottom:10px;margin-bottom:10px"><div style="font-size:13px;font-weight:400;color:#495057">File your monthly return before the 20th to avoid late fees and notices.</div><div style="font-size:10px;color:#ADB5BD;margin-top:2px">Body · 13px / 400 · 1.6 lh</div></div>
      <div><div style="font-size:10px;font-weight:500;letter-spacing:.8px;text-transform:uppercase;color:#74788D">Filing Period · Oct 2024</div><div style="font-size:10px;color:#ADB5BD;margin-top:2px">Label · 10px / 500 / UPPERCASE</div></div>
    </div>
    <div class="tcd-card">
      <div style="font-size:11px;font-weight:500;color:#74788D;margin-bottom:16px">Mono · Source Code Pro — Tax IDs, Amounts, Codes</div>
      <div style="border-bottom:1px solid #EFF2F7;padding-bottom:12px;margin-bottom:12px"><div class="mono" style="font-size:14px;font-weight:500;color:#495057;letter-spacing:.5px">27AABCU9603R1ZX</div><div style="font-size:10px;color:#ADB5BD;margin-top:4px">GSTIN · 15 chars always</div></div>
      <div style="border-bottom:1px solid #EFF2F7;padding-bottom:12px;margin-bottom:12px"><div class="mono" style="font-size:14px;font-weight:500;color:#495057">₹ 2,47,850.00</div><div style="font-size:10px;color:#ADB5BD;margin-top:4px">Tax Amount · tabular-nums</div></div>
      <div style="border-bottom:1px solid #EFF2F7;padding-bottom:12px;margin-bottom:12px"><div class="mono" style="font-size:13px;color:#556EE6">ARN-234678901234</div><div style="font-size:10px;color:#ADB5BD;margin-top:4px">Acknowledgement Ref No.</div></div>
      <div style="border-bottom:1px solid #EFF2F7;padding-bottom:12px;margin-bottom:12px"><div class="mono" style="font-size:13px;color:#495057">GSTR-1 · Q2 · FY2024-25</div><div style="font-size:10px;color:#ADB5BD;margin-top:4px">Filing code reference</div></div>
      <div><div class="mono" style="font-size:12px;color:#74788D">#TDS-Q2-2024-LATE-0042</div><div style="font-size:10px;color:#ADB5BD;margin-top:4px">Internal reference ID</div></div>
    </div>
  </div>

  <div class="tcd-grid" style="grid-template-columns:repeat(auto-fit,minmax(180px,1fr))">
    <div class="tcd-card">
      <div style="font-size:11px;font-weight:500;color:#74788D;margin-bottom:14px">Spacing · 4px Grid</div>
      <div style="display:flex;flex-direction:column;gap:6px">
        <div style="display:flex;align-items:center;gap:10px"><div style="width:4px;height:16px;background:#556EE6;border-radius:2px"></div><code class="mono" style="font-size:10px;color:#74788D">sp-1 · 4px</code></div>
        <div style="display:flex;align-items:center;gap:10px"><div style="width:8px;height:16px;background:#556EE6;border-radius:2px"></div><code class="mono" style="font-size:10px;color:#74788D">sp-2 · 8px</code></div>
        <div style="display:flex;align-items:center;gap:10px"><div style="width:12px;height:16px;background:#556EE6;border-radius:2px"></div><code class="mono" style="font-size:10px;color:#74788D">sp-3 · 12px</code></div>
        <div style="display:flex;align-items:center;gap:10px"><div style="width:16px;height:16px;background:#556EE6;border-radius:2px"></div><code class="mono" style="font-size:10px;color:#74788D">sp-4 · 16px</code></div>
        <div style="display:flex;align-items:center;gap:10px"><div style="width:24px;height:16px;background:#556EE6;border-radius:2px"></div><code class="mono" style="font-size:10px;color:#74788D">sp-6 · 24px</code></div>
        <div style="display:flex;align-items:center;gap:10px"><div style="width:32px;height:16px;background:#556EE6;border-radius:2px"></div><code class="mono" style="font-size:10px;color:#74788D">sp-8 · 32px</code></div>
        <div style="display:flex;align-items:center;gap:10px"><div style="width:48px;height:16px;background:#556EE6;border-radius:2px"></div><code class="mono" style="font-size:10px;color:#74788D">sp-12 · 48px</code></div>
      </div>
    </div>
    <div class="tcd-card">
      <div style="font-size:11px;font-weight:500;color:#74788D;margin-bottom:14px">Border Radius</div>
      <div style="display:flex;flex-direction:column;gap:10px">
        <div style="display:flex;align-items:center;gap:12px"><div style="width:40px;height:24px;background:#EEF1FF;border:1.5px solid #556EE6;border-radius:4px"></div><div><div style="font-size:12px;font-weight:500">SM · 4px</div><code class="mono" style="font-size:10px;color:#74788D">Tags, chips</code></div></div>
        <div style="display:flex;align-items:center;gap:12px"><div style="width:40px;height:24px;background:#EEF1FF;border:1.5px solid #556EE6;border-radius:6px"></div><div><div style="font-size:12px;font-weight:500">MD · 6px</div><code class="mono" style="font-size:10px;color:#74788D">Buttons, inputs</code></div></div>
        <div style="display:flex;align-items:center;gap:12px"><div style="width:40px;height:24px;background:#EEF1FF;border:1.5px solid #556EE6;border-radius:8px"></div><div><div style="font-size:12px;font-weight:500">LG · 8px</div><code class="mono" style="font-size:10px;color:#74788D">Cards, panels</code></div></div>
        <div style="display:flex;align-items:center;gap:12px"><div style="width:40px;height:24px;background:#EEF1FF;border:1.5px solid #556EE6;border-radius:12px"></div><div><div style="font-size:12px;font-weight:500">XL · 12px</div><code class="mono" style="font-size:10px;color:#74788D">Modals, sheets</code></div></div>
        <div style="display:flex;align-items:center;gap:12px"><div style="width:40px;height:24px;background:#EEF1FF;border:1.5px solid #556EE6;border-radius:50px"></div><div><div style="font-size:12px;font-weight:500">Full · 50px</div><code class="mono" style="font-size:10px;color:#74788D">Badges, pills</code></div></div>
      </div>
    </div>
    <div class="tcd-card">
      <div style="font-size:11px;font-weight:500;color:#74788D;margin-bottom:14px">Elevation</div>
      <div style="display:flex;flex-direction:column;gap:14px">
        <div><div style="background:#fff;border-radius:8px;padding:12px 14px;box-shadow:0 2px 4px rgba(0,0,0,.06);border:1px solid #EFF2F7;font-size:12px">Shadow SM</div><code class="mono" style="font-size:10px;color:#ADB5BD;display:block;margin-top:5px">0 2px 4px rgba(0,0,0,.06) · Cards</code></div>
        <div><div style="background:#fff;border-radius:8px;padding:12px 14px;box-shadow:0 4px 12px rgba(0,0,0,.10);font-size:12px">Shadow MD</div><code class="mono" style="font-size:10px;color:#ADB5BD;display:block;margin-top:5px">0 4px 12px rgba(0,0,0,.10) · Dropdowns</code></div>
        <div><div style="background:#fff;border-radius:8px;padding:12px 14px;box-shadow:0 8px 24px rgba(0,0,0,.14);font-size:12px">Shadow LG</div><code class="mono" style="font-size:10px;color:#ADB5BD;display:block;margin-top:5px">0 8px 24px rgba(0,0,0,.14) · Modals</code></div>
      </div>
    </div>
  </div>
</div>

<div id="tcd-c" class="tcd-sec">
  <div class="tcd-h">Buttons</div>
  <div class="tcd-card" style="margin-bottom:16px">
    <div style="font-size:11px;font-weight:500;color:#74788D;margin-bottom:14px">Filled</div>
    <div class="tcd-row">
      <button style="background:#556EE6;color:#fff;border:none;padding:8px 20px;border-radius:6px;font-family:'Poppins',sans-serif;font-size:13px;font-weight:500;cursor:pointer">Submit Return</button>
      <button style="background:#34C38F;color:#fff;border:none;padding:8px 20px;border-radius:6px;font-family:'Poppins',sans-serif;font-size:13px;font-weight:500;cursor:pointer">Mark Filed</button>
      <button style="background:#F1B44C;color:#fff;border:none;padding:8px 20px;border-radius:6px;font-family:'Poppins',sans-serif;font-size:13px;font-weight:500;cursor:pointer">Request Extension</button>
      <button style="background:#F46A6A;color:#fff;border:none;padding:8px 20px;border-radius:6px;font-family:'Poppins',sans-serif;font-size:13px;font-weight:500;cursor:pointer">Pay Penalty</button>
    </div>
    <div style="font-size:11px;font-weight:500;color:#74788D;margin:14px 0 12px">Outline &amp; Ghost · Sizes · States</div>
    <div class="tcd-row">
      <button style="background:transparent;color:#556EE6;border:1.5px solid #556EE6;padding:7px 20px;border-radius:6px;font-family:'Poppins',sans-serif;font-size:13px;font-weight:500;cursor:pointer">Download PDF</button>
      <button style="background:transparent;color:#34C38F;border:1.5px solid #34C38F;padding:7px 20px;border-radius:6px;font-family:'Poppins',sans-serif;font-size:13px;font-weight:500;cursor:pointer">Verify GSTIN</button>
      <button style="background:transparent;color:#74788D;border:none;padding:8px 16px;border-radius:6px;font-family:'Poppins',sans-serif;font-size:13px;cursor:pointer">Cancel</button>
      <button style="background:#556EE6;color:#fff;border:none;padding:5px 14px;border-radius:6px;font-family:'Poppins',sans-serif;font-size:11px;font-weight:500;cursor:pointer">SM</button>
      <button style="background:#EFF2F7;color:#ADB5BD;border:none;padding:8px 20px;border-radius:6px;font-family:'Poppins',sans-serif;font-size:13px;font-weight:500;cursor:not-allowed">Disabled</button>
    </div>
    <div class="tcd-row" style="margin-bottom:0">
      <button style="background:#556EE6;color:#fff;border:none;padding:8px 18px;border-radius:6px;font-family:'Poppins',sans-serif;font-size:13px;font-weight:500;cursor:pointer;display:flex;align-items:center;gap:6px"><i class="ti ti-upload" aria-hidden="true"></i> Upload Return</button>
      <button style="background:transparent;color:#556EE6;border:1.5px solid #556EE6;padding:7px 18px;border-radius:6px;font-family:'Poppins',sans-serif;font-size:13px;font-weight:500;cursor:pointer;display:flex;align-items:center;gap:6px"><i class="ti ti-download" aria-hidden="true"></i> Export CSV</button>
      <button style="background:#EEF1FF;color:#556EE6;border:none;padding:0;border-radius:6px;cursor:pointer;display:flex;align-items:center;justify-content:center;width:36px;height:36px" aria-label="Refresh"><i class="ti ti-refresh" style="font-size:16px" aria-hidden="true"></i></button>
      <button style="background:#FEEDED;color:#F46A6A;border:none;padding:0;border-radius:6px;cursor:pointer;display:flex;align-items:center;justify-content:center;width:36px;height:36px" aria-label="Delete"><i class="ti ti-trash" style="font-size:16px" aria-hidden="true"></i></button>
    </div>
  </div>

  <div class="tcd-h" style="margin-top:20px">Status Badges &amp; Filing Tags</div>
  <div class="tcd-card" style="margin-bottom:16px">
    <div style="font-size:11px;font-weight:500;color:#74788D;margin-bottom:12px">Filing Status — see <code class="mono">components/StatusBadge.jsx</code></div>
    <div class="tcd-row" style="margin-bottom:18px">
      <span style="background:#E6F9F2;color:#0B7A56;font-size:11px;font-weight:500;padding:4px 12px;border-radius:50px;display:inline-flex;align-items:center;gap:5px"><span style="width:6px;height:6px;border-radius:50%;background:#34C38F;display:inline-block"></span>Filed</span>
      <span style="background:#EBF5FE;color:#1470B8;font-size:11px;font-weight:500;padding:4px 12px;border-radius:50px;display:inline-flex;align-items:center;gap:5px"><span style="width:6px;height:6px;border-radius:50%;background:#50A5F1;display:inline-block"></span>Processing</span>
      <span style="background:#FDF5E8;color:#9D6A00;font-size:11px;font-weight:500;padding:4px 12px;border-radius:50px;display:inline-flex;align-items:center;gap:5px"><span style="width:6px;height:6px;border-radius:50%;background:#F1B44C;display:inline-block"></span>Pending</span>
      <span style="background:#FEEDED;color:#C23535;font-size:11px;font-weight:500;padding:4px 12px;border-radius:50px;display:inline-flex;align-items:center;gap:5px"><span style="width:6px;height:6px;border-radius:50%;background:#F46A6A;display:inline-block"></span>Overdue</span>
      <span style="background:#F8F8FB;color:#74788D;font-size:11px;font-weight:500;padding:4px 12px;border-radius:50px;display:inline-flex;align-items:center;gap:5px;border:1px solid #EFF2F7"><span style="width:6px;height:6px;border-radius:50%;background:#ADB5BD;display:inline-block"></span>Draft</span>
    </div>
    <div style="font-size:11px;font-weight:500;color:#74788D;margin-bottom:12px">Filing Type Tags — see <code class="mono">components/FilingTag.jsx</code></div>
    <div class="tcd-row" style="margin-bottom:0">
      <span style="background:#EEF1FF;color:#3A52C4;font-size:11px;font-weight:600;padding:3px 10px;border-radius:4px" class="mono">GSTR-1</span>
      <span style="background:#EEF1FF;color:#3A52C4;font-size:11px;font-weight:600;padding:3px 10px;border-radius:4px" class="mono">GSTR-3B</span>
      <span style="background:#E6F9F2;color:#0B7A56;font-size:11px;font-weight:600;padding:3px 10px;border-radius:4px" class="mono">ITR-6</span>
      <span style="background:#FDF5E8;color:#9D6A00;font-size:11px;font-weight:600;padding:3px 10px;border-radius:4px" class="mono">TDS Q1</span>
      <span style="background:#FDF5E8;color:#9D6A00;font-size:11px;font-weight:600;padding:3px 10px;border-radius:4px" class="mono">TDS Q2</span>
      <span style="background:#EBF5FE;color:#1470B8;font-size:11px;font-weight:600;padding:3px 10px;border-radius:4px" class="mono">ADV TAX</span>
      <span style="background:#FEEDED;color:#C23535;font-size:11px;font-weight:600;padding:3px 10px;border-radius:4px" class="mono">PF/ESI</span>
    </div>
  </div>

  <div class="tcd-h" style="margin-top:20px">Form Elements</div>
  <div class="tcd-grid" style="grid-template-columns:1fr 1fr">
    <div class="tcd-card">
      <div style="font-size:11px;font-weight:500;color:#74788D;margin-bottom:14px">Inputs</div>
      <div style="margin-bottom:12px"><label style="display:block;font-size:11px;font-weight:500;color:#495057;margin-bottom:5px;text-transform:uppercase;letter-spacing:.5px">GSTIN</label><input type="text" value="27AABCU9603R1ZX" style="width:100%;border:1.5px solid #EFF2F7;border-radius:6px;padding:8px 12px;font-family:'Source Code Pro',monospace;font-size:13px;color:#495057;background:#fff;letter-spacing:.5px" readonly></div>
      <div style="margin-bottom:12px"><label style="display:block;font-size:11px;font-weight:500;color:#495057;margin-bottom:5px;text-transform:uppercase;letter-spacing:.5px">Tax Liability</label><div style="position:relative"><span style="position:absolute;left:12px;top:50%;transform:translateY(-50%);color:#74788D;font-family:'Source Code Pro',monospace;font-size:13px">₹</span><input type="text" value="2,47,850.00" style="width:100%;border:1.5px solid #EFF2F7;border-radius:6px;padding:8px 12px 8px 28px;font-family:'Source Code Pro',monospace;font-size:13px;color:#495057;background:#fff" readonly></div></div>
      <div style="margin-bottom:12px"><label style="display:block;font-size:11px;font-weight:500;color:#495057;margin-bottom:5px;text-transform:uppercase;letter-spacing:.5px">Filing Period</label><select style="width:100%;border:1.5px solid #EFF2F7;border-radius:6px;padding:8px 12px;font-family:'Poppins',sans-serif;font-size:13px;color:#495057;background:#fff"><option>October 2024</option><option>September 2024</option></select></div>
      <div><label style="display:block;font-size:11px;font-weight:500;color:#495057;margin-bottom:5px;text-transform:uppercase;letter-spacing:.5px">Input · Focus state</label><input type="text" value="Focus ring visible" style="width:100%;border:1.5px solid #556EE6;border-radius:6px;padding:8px 12px;font-family:'Poppins',sans-serif;font-size:13px;color:#495057;background:#fff;box-shadow:0 0 0 3px rgba(85,110,230,.15)"></div>
    </div>
    <div class="tcd-card">
      <div style="font-size:11px;font-weight:500;color:#74788D;margin-bottom:14px">Selection Controls</div>
      <div style="margin-bottom:16px"><div style="font-size:11px;font-weight:500;color:#495057;margin-bottom:8px;text-transform:uppercase;letter-spacing:.5px">Filing Type</div><div style="display:flex;flex-direction:column;gap:7px"><label style="display:flex;align-items:center;gap:8px;cursor:pointer;font-size:13px"><input type="radio" name="ft" checked style="accent-color:#556EE6"> GSTR-1 (Outward Supplies)</label><label style="display:flex;align-items:center;gap:8px;cursor:pointer;font-size:13px"><input type="radio" name="ft" style="accent-color:#556EE6"> GSTR-3B (Summary Return)</label><label style="display:flex;align-items:center;gap:8px;cursor:pointer;font-size:13px"><input type="radio" name="ft" style="accent-color:#556EE6"> GSTR-9 (Annual Return)</label></div></div>
      <div><div style="font-size:11px;font-weight:500;color:#495057;margin-bottom:8px;text-transform:uppercase;letter-spacing:.5px">Notify On</div><div style="display:flex;flex-direction:column;gap:7px"><label style="display:flex;align-items:center;gap:8px;cursor:pointer;font-size:13px"><input type="checkbox" checked style="accent-color:#556EE6"> Due date reminders</label><label style="display:flex;align-items:center;gap:8px;cursor:pointer;font-size:13px"><input type="checkbox" style="accent-color:#556EE6"> Late fee alerts</label><label style="display:flex;align-items:center;gap:8px;cursor:pointer;font-size:13px"><input type="checkbox" checked style="accent-color:#556EE6"> Filing confirmation</label></div></div>
    </div>
  </div>

  <div class="tcd-h" style="margin-top:20px">KPI Cards — see <code class="mono" style="text-transform:none;letter-spacing:0;font-size:10px">components/KpiCard.jsx</code></div>
  <div class="tcd-grid" style="grid-template-columns:repeat(auto-fit,minmax(140px,1fr))">
    <div style="background:#fff;border-radius:8px;padding:18px;box-shadow:0 2px 4px rgba(0,0,0,.06);border-left:3px solid #556EE6"><div style="display:flex;justify-content:space-between;align-items:flex-start"><div><div style="font-size:10px;font-weight:500;letter-spacing:.5px;text-transform:uppercase;color:#74788D;margin-bottom:8px">Total Filings</div><div style="font-size:22px;font-weight:600;color:#495057">24</div></div><div style="background:#EEF1FF;width:40px;height:40px;border-radius:8px;display:flex;align-items:center;justify-content:center;flex-shrink:0"><i class="ti ti-file-check" style="font-size:20px;color:#556EE6" aria-hidden="true"></i></div></div><div style="margin-top:10px;font-size:11px;color:#34C38F;display:flex;align-items:center;gap:3px"><i class="ti ti-arrow-up" style="font-size:12px" aria-hidden="true"></i> 3 vs last quarter</div></div>
    <div style="background:#fff;border-radius:8px;padding:18px;box-shadow:0 2px 4px rgba(0,0,0,.06);border-left:3px solid #34C38F"><div style="display:flex;justify-content:space-between;align-items:flex-start"><div><div style="font-size:10px;font-weight:500;letter-spacing:.5px;text-transform:uppercase;color:#74788D;margin-bottom:8px">Compliance Rate</div><div style="font-size:22px;font-weight:600;color:#495057">94%</div></div><div style="background:#E6F9F2;width:40px;height:40px;border-radius:8px;display:flex;align-items:center;justify-content:center;flex-shrink:0"><i class="ti ti-shield-check" style="font-size:20px;color:#34C38F" aria-hidden="true"></i></div></div><div style="margin-top:10px;font-size:11px;color:#34C38F;display:flex;align-items:center;gap:3px"><i class="ti ti-arrow-up" style="font-size:12px" aria-hidden="true"></i> 6% from last month</div></div>
    <div style="background:#fff;border-radius:8px;padding:18px;box-shadow:0 2px 4px rgba(0,0,0,.06);border-left:3px solid #F1B44C"><div style="display:flex;justify-content:space-between;align-items:flex-start"><div><div style="font-size:10px;font-weight:500;letter-spacing:.5px;text-transform:uppercase;color:#74788D;margin-bottom:8px">Pending Filings</div><div style="font-size:22px;font-weight:600;color:#495057">3</div></div><div style="background:#FDF5E8;width:40px;height:40px;border-radius:8px;display:flex;align-items:center;justify-content:center;flex-shrink:0"><i class="ti ti-clock" style="font-size:20px;color:#F1B44C" aria-hidden="true"></i></div></div><div style="margin-top:10px;font-size:11px;color:#F1B44C;display:flex;align-items:center;gap:3px"><i class="ti ti-alert-triangle" style="font-size:12px" aria-hidden="true"></i> Due in 7 days</div></div>
    <div style="background:#fff;border-radius:8px;padding:18px;box-shadow:0 2px 4px rgba(0,0,0,.06);border-left:3px solid #F46A6A"><div style="display:flex;justify-content:space-between;align-items:flex-start"><div><div style="font-size:10px;font-weight:500;letter-spacing:.5px;text-transform:uppercase;color:#74788D;margin-bottom:8px">Late Fee Liability</div><div class="mono" style="font-size:20px;font-weight:600;color:#495057">₹12,400</div></div><div style="background:#FEEDED;width:40px;height:40px;border-radius:8px;display:flex;align-items:center;justify-content:center;flex-shrink:0"><i class="ti ti-receipt" style="font-size:20px;color:#F46A6A" aria-hidden="true"></i></div></div><div style="margin-top:10px;font-size:11px;color:#F46A6A;display:flex;align-items:center;gap:3px"><i class="ti ti-arrow-down" style="font-size:12px" aria-hidden="true"></i> Settle before 25 Nov</div></div>
  </div>

  <div class="tcd-h" style="margin-top:24px">Compliance Rings <span style="font-size:10px;font-weight:400;font-style:normal;color:#ADB5BD;text-transform:none;letter-spacing:0">— signature component, see components/ComplianceRing.jsx</span></div>
  <div class="tcd-card">
    <div style="font-size:11px;font-weight:500;color:#74788D;margin-bottom:18px">Obligation-level compliance at a glance · SVG donut indicators · r=28 · stroke-width=9</div>
    <div style="display:flex;flex-wrap:wrap;gap:24px;justify-content:center">
      <div style="text-align:center"><svg width="90" height="90" viewBox="0 0 90 90" role="img" aria-label="GST compliance 94%"><circle cx="45" cy="45" r="32" fill="none" stroke="#EFF2F7" stroke-width="9"/><circle cx="45" cy="45" r="32" fill="none" stroke="#556EE6" stroke-width="9" stroke-dasharray="201.1" stroke-dashoffset="12.1" stroke-linecap="round" transform="rotate(-90 45 45)"/><text x="45" y="50" text-anchor="middle" font-family="Poppins,sans-serif" font-size="13" font-weight="600" fill="#495057">94%</text></svg><div style="font-size:12px;font-weight:500;color:#495057;margin-top:6px">GST</div><div style="font-size:10px;color:#74788D">22 / 24 filed</div></div>
      <div style="text-align:center"><svg width="90" height="90" viewBox="0 0 90 90" role="img" aria-label="TDS compliance 68%"><circle cx="45" cy="45" r="32" fill="none" stroke="#EFF2F7" stroke-width="9"/><circle cx="45" cy="45" r="32" fill="none" stroke="#50A5F1" stroke-width="9" stroke-dasharray="201.1" stroke-dashoffset="64.4" stroke-linecap="round" transform="rotate(-90 45 45)"/><text x="45" y="50" text-anchor="middle" font-family="Poppins,sans-serif" font-size="13" font-weight="600" fill="#495057">68%</text></svg><div style="font-size:12px;font-weight:500;color:#495057;margin-top:6px">TDS</div><div style="font-size:10px;color:#74788D">17 / 25 filed</div></div>
      <div style="text-align:center"><svg width="90" height="90" viewBox="0 0 90 90" role="img" aria-label="Income Tax compliance 42%"><circle cx="45" cy="45" r="32" fill="none" stroke="#EFF2F7" stroke-width="9"/><circle cx="45" cy="45" r="32" fill="none" stroke="#F1B44C" stroke-width="9" stroke-dasharray="201.1" stroke-dashoffset="116.6" stroke-linecap="round" transform="rotate(-90 45 45)"/><text x="45" y="50" text-anchor="middle" font-family="Poppins,sans-serif" font-size="13" font-weight="600" fill="#495057">42%</text></svg><div style="font-size:12px;font-weight:500;color:#495057;margin-top:6px">Income Tax</div><div style="font-size:10px;color:#74788D">5 / 12 filed</div></div>
      <div style="text-align:center"><svg width="90" height="90" viewBox="0 0 90 90" role="img" aria-label="PF/ESI compliance 100%"><circle cx="45" cy="45" r="32" fill="none" stroke="#EFF2F7" stroke-width="9"/><circle cx="45" cy="45" r="32" fill="none" stroke="#34C38F" stroke-width="9" stroke-dasharray="201.1" stroke-dashoffset="0" stroke-linecap="round" transform="rotate(-90 45 45)"/><text x="45" y="50" text-anchor="middle" font-family="Poppins,sans-serif" font-size="13" font-weight="600" fill="#495057">100%</text></svg><div style="font-size:12px;font-weight:500;color:#495057;margin-top:6px">PF / ESI</div><div style="font-size:10px;color:#74788D">12 / 12 filed</div></div>
    </div>
  </div>
</div>

<div id="tcd-n" class="tcd-sec">
  <div class="tcd-h">Navigation Anatomy</div>
  <div class="tcd-grid" style="grid-template-columns:220px 1fr">
    <div>
      <div class="tcd-subh" style="margin-top:0">Sidebar · #2B3A67</div>
      <div style="background:#2B3A67;border-radius:8px;overflow:hidden;padding:0 0 12px">
        <div style="padding:18px 16px;border-bottom:1px solid rgba(255,255,255,.08)"><div style="font-size:14px;font-weight:600;color:#fff">Taxaid</div><div style="font-size:10px;color:rgba(255,255,255,.4);margin-top:2px">GSTIN: 27AABCU9603R1ZX</div></div>
        <div style="padding:14px 8px 4px;font-size:9px;font-weight:600;letter-spacing:.8px;color:rgba(255,255,255,.3);text-transform:uppercase">Main</div>
        <div style="margin:0 8px 2px;background:rgba(255,255,255,.12);border-radius:6px;padding:9px 12px;display:flex;align-items:center;gap:9px;cursor:pointer"><i class="ti ti-layout-dashboard" style="font-size:15px;color:#fff" aria-hidden="true"></i><span style="font-size:12px;color:#fff;font-weight:500">Dashboard</span></div>
        <div style="margin:0 8px 2px;padding:9px 12px;display:flex;align-items:center;gap:9px;cursor:pointer"><i class="ti ti-file-text" style="font-size:15px;color:rgba(255,255,255,.55)" aria-hidden="true"></i><span style="font-size:12px;color:rgba(255,255,255,.65)">GST Filings</span><span style="background:#F46A6A;color:#fff;font-size:9px;font-weight:600;padding:2px 6px;border-radius:10px;margin-left:auto">3</span></div>
        <div style="margin:0 8px 2px;padding:9px 12px;display:flex;align-items:center;gap:9px;cursor:pointer"><i class="ti ti-receipt-2" style="font-size:15px;color:rgba(255,255,255,.55)" aria-hidden="true"></i><span style="font-size:12px;color:rgba(255,255,255,.65)">TDS Returns</span></div>
        <div style="margin:0 8px 2px;padding:9px 12px;display:flex;align-items:center;gap:9px;cursor:pointer"><i class="ti ti-calendar" style="font-size:15px;color:rgba(255,255,255,.55)" aria-hidden="true"></i><span style="font-size:12px;color:rgba(255,255,255,.65)">Due Dates</span></div>
        <div style="padding:14px 8px 4px;font-size:9px;font-weight:600;letter-spacing:.8px;color:rgba(255,255,255,.3);text-transform:uppercase">Compliance</div>
        <div style="margin:0 8px 2px;padding:9px 12px;display:flex;align-items:center;gap:9px;cursor:pointer"><i class="ti ti-shield-check" style="font-size:15px;color:rgba(255,255,255,.55)" aria-hidden="true"></i><span style="font-size:12px;color:rgba(255,255,255,.65)">Health Score</span></div>
        <div style="margin:0 8px 2px;padding:9px 12px;display:flex;align-items:center;gap:9px;cursor:pointer"><i class="ti ti-bell" style="font-size:15px;color:rgba(255,255,255,.55)" aria-hidden="true"></i><span style="font-size:12px;color:rgba(255,255,255,.65)">Notices</span><span style="background:#F1B44C;color:#fff;font-size:9px;font-weight:600;padding:2px 6px;border-radius:10px;margin-left:auto">1</span></div>
        <div style="margin:0 8px 2px;padding:9px 12px;display:flex;align-items:center;gap:9px;cursor:pointer"><i class="ti ti-chart-bar" style="font-size:15px;color:rgba(255,255,255,.55)" aria-hidden="true"></i><span style="font-size:12px;color:rgba(255,255,255,.65)">Reports</span></div>
      </div>
    </div>
    <div style="display:flex;flex-direction:column;gap:16px">
      <div>
        <div class="tcd-subh" style="margin-top:0">Topbar</div>
        <div style="background:#fff;border-radius:8px;padding:0 16px;height:56px;display:flex;align-items:center;justify-content:space-between;box-shadow:0 2px 4px rgba(0,0,0,.06)">
          <div style="position:relative;flex:1;max-width:280px"><i class="ti ti-search" style="position:absolute;left:10px;top:50%;transform:translateY(-50%);color:#ADB5BD;font-size:14px" aria-hidden="true"></i><input type="text" placeholder="Search filings, GSTINs..." style="width:100%;border:1.5px solid #EFF2F7;border-radius:6px;padding:7px 12px 7px 30px;font-family:'Poppins',sans-serif;font-size:12px;color:#495057;background:#F8F8FB"></div>
          <div style="display:flex;align-items:center;gap:12px">
            <button style="background:none;border:none;cursor:pointer;position:relative;padding:6px" aria-label="Notifications"><i class="ti ti-bell" style="font-size:18px;color:#74788D" aria-hidden="true"></i><span style="position:absolute;top:4px;right:4px;width:8px;height:8px;background:#F46A6A;border-radius:50%;border:2px solid #fff"></span></button>
            <div style="display:flex;align-items:center;gap:8px;cursor:pointer"><div style="width:32px;height:32px;border-radius:50%;background:#EEF1FF;display:flex;align-items:center;justify-content:center;font-size:11px;font-weight:600;color:#556EE6">RB</div><div><div style="font-size:12px;font-weight:500;color:#495057;line-height:1.2">Ravi B.</div><div style="font-size:10px;color:#74788D">Admin</div></div><i class="ti ti-chevron-down" style="font-size:14px;color:#ADB5BD" aria-hidden="true"></i></div>
          </div>
        </div>
      </div>
      <div>
        <div class="tcd-subh">Breadcrumb</div>
        <div class="tcd-card" style="padding:12px 16px"><div style="display:flex;align-items:center;gap:6px;font-size:12px"><a style="color:#556EE6;text-decoration:none;font-weight:500">Home</a><i class="ti ti-chevron-right" style="font-size:13px;color:#ADB5BD" aria-hidden="true"></i><a style="color:#556EE6;text-decoration:none;font-weight:500">GST Filings</a><i class="ti ti-chevron-right" style="font-size:13px;color:#ADB5BD" aria-hidden="true"></i><span style="color:#495057">GSTR-1 · Oct 2024</span></div></div>
      </div>
      <div>
        <div class="tcd-subh">Page Tabs · Underline Style</div>
        <div class="tcd-card" style="padding:0"><div style="display:flex;border-bottom:1px solid #EFF2F7;padding:0 16px"><div style="padding:13px 16px;font-size:12px;font-weight:500;color:#556EE6;border-bottom:2px solid #556EE6;cursor:pointer">All Filings</div><div style="padding:13px 16px;font-size:12px;font-weight:500;color:#74788D;border-bottom:2px solid transparent;cursor:pointer">Pending</div><div style="padding:13px 16px;font-size:12px;font-weight:500;color:#74788D;border-bottom:2px solid transparent;cursor:pointer">Filed</div><div style="padding:13px 16px;font-size:12px;font-weight:500;color:#F46A6A;border-bottom:2px solid transparent;cursor:pointer">Overdue <span style="background:#FEEDED;color:#F46A6A;font-size:10px;padding:1px 7px;border-radius:10px;margin-left:4px">2</span></div></div><div style="padding:14px 16px;font-size:12px;color:#74788D">Tab content area · active tab uses indigo #556EE6 underline</div></div>
      </div>
      <div>
        <div class="tcd-subh">Action Dropdown · Shadow MD</div>
        <div style="background:#fff;border-radius:8px;box-shadow:0 4px 12px rgba(0,0,0,.10);width:220px;overflow:hidden;border:1px solid #EFF2F7"><div style="padding:6px"><div style="padding:8px 12px;display:flex;align-items:center;gap:10px;border-radius:6px;cursor:pointer;color:#495057;font-size:12px"><i class="ti ti-eye" style="font-size:15px;color:#74788D" aria-hidden="true"></i>View details</div><div style="padding:8px 12px;display:flex;align-items:center;gap:10px;border-radius:6px;cursor:pointer;color:#495057;font-size:12px"><i class="ti ti-download" style="font-size:15px;color:#74788D" aria-hidden="true"></i>Download acknowledgement</div><div style="padding:8px 12px;display:flex;align-items:center;gap:10px;border-radius:6px;cursor:pointer;color:#495057;font-size:12px"><i class="ti ti-copy" style="font-size:15px;color:#74788D" aria-hidden="true"></i>Copy ARN</div><div style="height:1px;background:#EFF2F7;margin:4px 0"></div><div style="padding:8px 12px;display:flex;align-items:center;gap:10px;border-radius:6px;cursor:pointer;color:#F46A6A;font-size:12px"><i class="ti ti-trash" style="font-size:15px" aria-hidden="true"></i>Delete draft</div></div></div>
      </div>
    </div>
  </div>
</div>

<div id="tcd-d" class="tcd-sec">
  <div class="tcd-h">Data Components</div>
  <div class="tcd-card" style="margin-bottom:20px;overflow-x:auto">
    <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:16px;flex-wrap:wrap;gap:10px">
      <div><div style="font-size:14px;font-weight:600;color:#495057">Recent Filings</div><div style="font-size:11px;color:#74788D">24 total · FY 2024-25</div></div>
      <div style="display:flex;gap:8px"><button style="background:transparent;color:#74788D;border:1.5px solid #EFF2F7;padding:6px 14px;border-radius:6px;font-family:'Poppins',sans-serif;font-size:11px;cursor:pointer;display:flex;align-items:center;gap:5px"><i class="ti ti-filter" aria-hidden="true"></i>Filter</button><button style="background:transparent;color:#74788D;border:1.5px solid #EFF2F7;padding:6px 14px;border-radius:6px;font-family:'Poppins',sans-serif;font-size:11px;cursor:pointer;display:flex;align-items:center;gap:5px"><i class="ti ti-download" aria-hidden="true"></i>Export</button><button style="background:#556EE6;color:#fff;border:none;padding:6px 14px;border-radius:6px;font-family:'Poppins',sans-serif;font-size:11px;font-weight:500;cursor:pointer;display:flex;align-items:center;gap:5px"><i class="ti ti-plus" aria-hidden="true"></i>New Filing</button></div>
    </div>
    <table style="width:100%;border-collapse:collapse;font-size:12px;min-width:600px">
      <thead><tr style="border-bottom:2px solid #EFF2F7"><th style="text-align:left;padding:10px 12px;font-size:10px;font-weight:600;letter-spacing:.6px;text-transform:uppercase;color:#74788D">Filing</th><th style="text-align:left;padding:10px 12px;font-size:10px;font-weight:600;letter-spacing:.6px;text-transform:uppercase;color:#74788D">Period</th><th style="text-align:left;padding:10px 12px;font-size:10px;font-weight:600;letter-spacing:.6px;text-transform:uppercase;color:#74788D">Due Date</th><th style="text-align:right;padding:10px 12px;font-size:10px;font-weight:600;letter-spacing:.6px;text-transform:uppercase;color:#74788D">Amount</th><th style="text-align:center;padding:10px 12px;font-size:10px;font-weight:600;letter-spacing:.6px;text-transform:uppercase;color:#74788D">Status</th><th style="padding:10px 12px"></th></tr></thead>
      <tbody>
        <tr style="border-bottom:1px solid #EFF2F7"><td style="padding:12px"><span style="background:#EEF1FF;color:#3A52C4;font-size:10px;font-weight:600;padding:3px 8px;border-radius:4px" class="mono">GSTR-1</span></td><td class="mono" style="padding:12px;color:#495057;font-size:12px">Oct 2024</td><td style="padding:12px;color:#34C38F;font-size:12px">11 Nov 2024</td><td class="mono" style="padding:12px;text-align:right;color:#495057">₹ 1,24,680</td><td style="padding:12px;text-align:center"><span style="background:#E6F9F2;color:#0B7A56;font-size:10px;font-weight:500;padding:3px 10px;border-radius:50px">Filed</span></td><td style="padding:12px;text-align:right"><button style="background:none;border:none;cursor:pointer;color:#74788D"><i class="ti ti-dots-vertical" style="font-size:16px" aria-hidden="true"></i></button></td></tr>
        <tr style="border-bottom:1px solid #EFF2F7;background:#FAFAFA"><td style="padding:12px"><span style="background:#EEF1FF;color:#3A52C4;font-size:10px;font-weight:600;padding:3px 8px;border-radius:4px" class="mono">GSTR-3B</span></td><td class="mono" style="padding:12px;color:#495057;font-size:12px">Oct 2024</td><td style="padding:12px;color:#F1B44C;font-size:12px">20 Nov 2024</td><td class="mono" style="padding:12px;text-align:right;color:#495057">₹ 2,47,850</td><td style="padding:12px;text-align:center"><span style="background:#EBF5FE;color:#1470B8;font-size:10px;font-weight:500;padding:3px 10px;border-radius:50px">Processing</span></td><td style="padding:12px;text-align:right"><button style="background:none;border:none;cursor:pointer;color:#74788D"><i class="ti ti-dots-vertical" style="font-size:16px" aria-hidden="true"></i></button></td></tr>
        <tr style="border-bottom:1px solid #EFF2F7"><td style="padding:12px"><span style="background:#FDF5E8;color:#9D6A00;font-size:10px;font-weight:600;padding:3px 8px;border-radius:4px" class="mono">TDS Q2</span></td><td class="mono" style="padding:12px;color:#495057;font-size:12px">Q2 FY25</td><td style="padding:12px;color:#F46A6A;font-size:12px;font-weight:500">31 Oct 2024 !</td><td class="mono" style="padding:12px;text-align:right;color:#495057">₹ 84,200</td><td style="padding:12px;text-align:center"><span style="background:#FEEDED;color:#C23535;font-size:10px;font-weight:500;padding:3px 10px;border-radius:50px">Overdue</span></td><td style="padding:12px;text-align:right"><button style="background:none;border:none;cursor:pointer;color:#74788D"><i class="ti ti-dots-vertical" style="font-size:16px" aria-hidden="true"></i></button></td></tr>
        <tr><td style="padding:12px"><span style="background:#E6F9F2;color:#0B7A56;font-size:10px;font-weight:600;padding:3px 8px;border-radius:4px" class="mono">ITR-6</span></td><td class="mono" style="padding:12px;color:#495057;font-size:12px">FY 2023-24</td><td style="padding:12px;color:#34C38F;font-size:12px">30 Nov 2024</td><td class="mono" style="padding:12px;text-align:right;color:#495057">₹ 5,60,000</td><td style="padding:12px;text-align:center"><span style="background:#F8F8FB;color:#74788D;font-size:10px;font-weight:500;padding:3px 10px;border-radius:50px;border:1px solid #EFF2F7">Draft</span></td><td style="padding:12px;text-align:right"><button style="background:none;border:none;cursor:pointer;color:#74788D"><i class="ti ti-dots-vertical" style="font-size:16px" aria-hidden="true"></i></button></td></tr>
      </tbody>
    </table>
    <div style="display:flex;justify-content:space-between;align-items:center;padding-top:14px;border-top:1px solid #EFF2F7;margin-top:4px"><div style="font-size:11px;color:#74788D">Showing 4 of 24 filings</div><div style="display:flex;gap:4px"><button style="background:transparent;border:1px solid #EFF2F7;padding:5px 10px;border-radius:5px;font-size:11px;cursor:pointer;color:#74788D">Prev</button><button style="background:#556EE6;border:none;color:#fff;padding:5px 10px;border-radius:5px;font-size:11px;cursor:pointer">1</button><button style="background:transparent;border:1px solid #EFF2F7;padding:5px 10px;border-radius:5px;font-size:11px;cursor:pointer;color:#74788D">2</button><button style="background:transparent;border:1px solid #EFF2F7;padding:5px 10px;border-radius:5px;font-size:11px;cursor:pointer;color:#74788D">Next</button></div></div>
  </div>
  <div class="tcd-card">
    <div style="display:flex;justify-content:space-between;align-items:flex-start;margin-bottom:16px;flex-wrap:wrap;gap:10px"><div><div style="font-size:14px;font-weight:600;color:#495057">Compliance Score Trend</div><div style="font-size:11px;color:#74788D">Jun – Nov 2024</div></div><div style="display:flex;align-items:center;gap:6px;font-size:11px;color:#74788D"><span style="width:10px;height:10px;border-radius:2px;background:#556EE6;display:inline-block"></span>Compliance %</div></div>
    <div style="position:relative;height:200px"><canvas id="tc-chart" role="img" aria-label="Line chart showing Taxaid compliance score Jun–Nov 2024, rising from 78% to 94%">Jun 78, Jul 82, Aug 75, Sep 88, Oct 91, Nov 94</canvas></div>
    <div style="display:grid;grid-template-columns:repeat(6,1fr);gap:4px;margin-top:12px">
      <div style="text-align:center;font-size:10px;color:#74788D">Jun<br><strong style="color:#495057">78%</strong></div>
      <div style="text-align:center;font-size:10px;color:#74788D">Jul<br><strong style="color:#495057">82%</strong></div>
      <div style="text-align:center;font-size:10px;color:#74788D">Aug<br><strong style="color:#F1B44C">75%</strong></div>
      <div style="text-align:center;font-size:10px;color:#74788D">Sep<br><strong style="color:#495057">88%</strong></div>
      <div style="text-align:center;font-size:10px;color:#74788D">Oct<br><strong style="color:#495057">91%</strong></div>
      <div style="text-align:center;font-size:10px;color:#74788D">Nov<br><strong style="color:#34C38F">94%</strong></div>
    </div>
  </div>
</div>

<div id="tcd-fb" class="tcd-sec">
  <div class="tcd-h">Feedback Patterns</div>
  <div class="tcd-subh" style="margin-top:0">Alerts — see <code class="mono" style="text-transform:none;letter-spacing:0;font-size:10px">components/Alert.jsx</code></div>
  <div style="display:flex;flex-direction:column;gap:10px;margin-bottom:20px">
    <div style="background:#E6F9F2;border-left:3px solid #34C38F;border-radius:0 6px 6px 0;padding:13px 16px;display:flex;align-items:flex-start;gap:12px"><i class="ti ti-circle-check" style="color:#34C38F;font-size:18px;margin-top:1px;flex-shrink:0" aria-hidden="true"></i><div><div style="font-weight:600;font-size:13px;color:#0B5C3E">GSTR-1 filed successfully</div><div style="font-size:12px;color:#0B7A56;margin-top:3px">ARN: <span class="mono">ARN-234678901234</span> · Oct 2024 · Filed 10 Nov 2024 at 3:42 PM</div></div></div>
    <div style="background:#FDF5E8;border-left:3px solid #F1B44C;border-radius:0 6px 6px 0;padding:13px 16px;display:flex;align-items:flex-start;gap:12px"><i class="ti ti-alert-triangle" style="color:#F1B44C;font-size:18px;margin-top:1px;flex-shrink:0" aria-hidden="true"></i><div><div style="font-weight:600;font-size:13px;color:#7A4F00">GSTR-3B due in 3 days</div><div style="font-size:12px;color:#9D6A00;margin-top:3px">Due: 20 Nov 2024 · Estimated liability ₹2,47,850 · File early to avoid server congestion.</div></div></div>
    <div style="background:#FEEDED;border-left:3px solid #F46A6A;border-radius:0 6px 6px 0;padding:13px 16px;display:flex;align-items:flex-start;gap:12px"><i class="ti ti-circle-x" style="color:#F46A6A;font-size:18px;margin-top:1px;flex-shrink:0" aria-hidden="true"></i><div><div style="font-weight:600;font-size:13px;color:#7A1F1F">TDS Q2 return is overdue</div><div style="font-size:12px;color:#C23535;margin-top:3px">Deadline was 31 Oct 2024 · Late fee ₹200/day · Pay and file immediately.</div></div></div>
    <div style="background:#EBF5FE;border-left:3px solid #50A5F1;border-radius:0 6px 6px 0;padding:13px 16px;display:flex;align-items:flex-start;gap:12px"><i class="ti ti-info-circle" style="color:#50A5F1;font-size:18px;margin-top:1px;flex-shrink:0" aria-hidden="true"></i><div><div style="font-weight:600;font-size:13px;color:#0D4A82">GSTN portal maintenance scheduled</div><div style="font-size:12px;color:#1470B8;margin-top:3px">16 Nov 2024, 11 PM – 2 AM IST · Plan your filings accordingly.</div></div></div>
  </div>
  <div class="tcd-subh">Toasts · Shadow MD</div>
  <div style="display:flex;flex-wrap:wrap;gap:12px;margin-bottom:20px">
    <div style="background:#fff;border-radius:8px;padding:14px 16px;box-shadow:0 4px 12px rgba(0,0,0,.10);border:1px solid #EFF2F7;display:flex;align-items:flex-start;gap:12px;min-width:260px;max-width:320px"><div style="width:36px;height:36px;border-radius:6px;background:#E6F9F2;display:flex;align-items:center;justify-content:center;flex-shrink:0"><i class="ti ti-check" style="color:#34C38F;font-size:18px" aria-hidden="true"></i></div><div style="flex:1"><div style="font-size:13px;font-weight:600;color:#495057">Return filed</div><div style="font-size:11px;color:#74788D;margin-top:2px">GSTR-1 Oct 2024 submitted</div></div><button style="background:none;border:none;cursor:pointer;color:#ADB5BD;padding:0" aria-label="Dismiss"><i class="ti ti-x" style="font-size:15px" aria-hidden="true"></i></button></div>
    <div style="background:#fff;border-radius:8px;padding:14px 16px;box-shadow:0 4px 12px rgba(0,0,0,.10);border:1px solid #EFF2F7;display:flex;align-items:flex-start;gap:12px;min-width:260px;max-width:320px"><div style="width:36px;height:36px;border-radius:6px;background:#FDF5E8;display:flex;align-items:center;justify-content:center;flex-shrink:0"><i class="ti ti-alert-triangle" style="color:#F1B44C;font-size:18px" aria-hidden="true"></i></div><div style="flex:1"><div style="font-size:13px;font-weight:600;color:#495057">Session expiring</div><div style="font-size:11px;color:#74788D;margin-top:2px">You'll be logged out in 5 minutes</div></div><button style="background:none;border:none;cursor:pointer;color:#ADB5BD;padding:0" aria-label="Dismiss"><i class="ti ti-x" style="font-size:15px" aria-hidden="true"></i></button></div>
  </div>
  <div class="tcd-subh">Empty State · Skeleton</div>
  <div class="tcd-grid" style="grid-template-columns:1fr 1fr">
    <div class="tcd-card" style="text-align:center;padding:36px 24px"><div style="width:60px;height:60px;background:#EEF1FF;border-radius:12px;display:flex;align-items:center;justify-content:center;margin:0 auto 14px"><i class="ti ti-file-off" style="font-size:28px;color:#556EE6" aria-hidden="true"></i></div><div style="font-size:15px;font-weight:600;color:#495057;margin-bottom:6px">No filings found</div><div style="font-size:13px;color:#74788D;max-width:220px;margin:0 auto 18px">Adjust filters or start a new filing.</div><button style="background:#556EE6;color:#fff;border:none;padding:9px 22px;border-radius:6px;font-family:'Poppins',sans-serif;font-size:13px;font-weight:500;cursor:pointer;display:inline-flex;align-items:center;gap:6px"><i class="ti ti-plus" aria-hidden="true"></i>Start New Filing</button></div>
    <div class="tcd-card"><div style="font-size:11px;font-weight:500;color:#74788D;margin-bottom:14px">Loading Skeleton</div><div style="display:flex;flex-direction:column;gap:12px"><div style="display:flex;align-items:center;gap:12px"><div style="width:40px;height:40px;border-radius:8px;background:#EFF2F7;flex-shrink:0"></div><div style="flex:1"><div style="height:12px;background:#EFF2F7;border-radius:4px;width:60%;margin-bottom:6px"></div><div style="height:10px;background:#EFF2F7;border-radius:4px;width:40%"></div></div><div style="height:24px;width:60px;background:#EFF2F7;border-radius:50px"></div></div><div style="display:flex;align-items:center;gap:12px"><div style="width:40px;height:40px;border-radius:8px;background:#EFF2F7;flex-shrink:0"></div><div style="flex:1"><div style="height:12px;background:#EFF2F7;border-radius:4px;width:75%;margin-bottom:6px"></div><div style="height:10px;background:#EFF2F7;border-radius:4px;width:35%"></div></div><div style="height:24px;width:60px;background:#EFF2F7;border-radius:50px"></div></div><div style="display:flex;align-items:center;gap:12px"><div style="width:40px;height:40px;border-radius:8px;background:#EFF2F7;flex-shrink:0"></div><div style="flex:1"><div style="height:12px;background:#EFF2F7;border-radius:4px;width:50%;margin-bottom:6px"></div><div style="height:10px;background:#EFF2F7;border-radius:4px;width:45%"></div></div><div style="height:24px;width:60px;background:#EFF2F7;border-radius:50px"></div></div></div></div>
  </div>
</div>

<div id="tcd-l" class="tcd-sec">
  <div class="tcd-h">Dashboard Layout · Taxaid at scale</div>
  <div style="display:flex;border-radius:8px;overflow:hidden;border:1px solid #EFF2F7;height:520px;background:#F8F8FB">
    <div style="width:196px;flex-shrink:0;background:#2B3A67;display:flex;flex-direction:column">
      <div style="padding:16px 12px;border-bottom:1px solid rgba(255,255,255,.08)"><div style="font-size:13px;font-weight:600;color:#fff">Taxaid</div><div style="font-size:9px;color:rgba(255,255,255,.4);margin-top:2px">Admin Portal</div></div>
      <div style="padding:12px 6px 4px;font-size:8px;font-weight:600;letter-spacing:.8px;color:rgba(255,255,255,.3);text-transform:uppercase">Main</div>
      <div style="margin:0 6px 1px;background:rgba(255,255,255,.12);border-radius:5px;padding:8px 10px;display:flex;align-items:center;gap:8px"><i class="ti ti-layout-dashboard" style="font-size:13px;color:#fff;flex-shrink:0" aria-hidden="true"></i><span style="font-size:11px;color:#fff;font-weight:500">Dashboard</span></div>
      <div style="margin:0 6px 1px;padding:8px 10px;display:flex;align-items:center;gap:8px"><i class="ti ti-file-text" style="font-size:13px;color:rgba(255,255,255,.5);flex-shrink:0" aria-hidden="true"></i><span style="font-size:11px;color:rgba(255,255,255,.6)">GST Filings</span><span style="background:#F46A6A;color:#fff;font-size:8px;font-weight:600;padding:1px 5px;border-radius:8px;margin-left:auto">3</span></div>
      <div style="margin:0 6px 1px;padding:8px 10px;display:flex;align-items:center;gap:8px"><i class="ti ti-receipt-2" style="font-size:13px;color:rgba(255,255,255,.5);flex-shrink:0" aria-hidden="true"></i><span style="font-size:11px;color:rgba(255,255,255,.6)">TDS Returns</span></div>
      <div style="margin:0 6px 1px;padding:8px 10px;display:flex;align-items:center;gap:8px"><i class="ti ti-calendar" style="font-size:13px;color:rgba(255,255,255,.5);flex-shrink:0" aria-hidden="true"></i><span style="font-size:11px;color:rgba(255,255,255,.6)">Due Dates</span></div>
      <div style="padding:12px 6px 4px;font-size:8px;font-weight:600;letter-spacing:.8px;color:rgba(255,255,255,.3);text-transform:uppercase">Compliance</div>
      <div style="margin:0 6px 1px;padding:8px 10px;display:flex;align-items:center;gap:8px"><i class="ti ti-shield-check" style="font-size:13px;color:rgba(255,255,255,.5);flex-shrink:0" aria-hidden="true"></i><span style="font-size:11px;color:rgba(255,255,255,.6)">Health Score</span></div>
      <div style="margin:0 6px 1px;padding:8px 10px;display:flex;align-items:center;gap:8px"><i class="ti ti-bell" style="font-size:13px;color:rgba(255,255,255,.5);flex-shrink:0" aria-hidden="true"></i><span style="font-size:11px;color:rgba(255,255,255,.6)">Notices</span><span style="background:#F1B44C;color:#fff;font-size:8px;font-weight:600;padding:1px 5px;border-radius:8px;margin-left:auto">1</span></div>
      <div style="margin:0 6px 1px;padding:8px 10px;display:flex;align-items:center;gap:8px"><i class="ti ti-chart-bar" style="font-size:13px;color:rgba(255,255,255,.5);flex-shrink:0" aria-hidden="true"></i><span style="font-size:11px;color:rgba(255,255,255,.6)">Reports</span></div>
      <div style="margin-top:auto;border-top:1px solid rgba(255,255,255,.08);padding:12px;display:flex;align-items:center;gap:8px"><div style="width:28px;height:28px;border-radius:50%;background:rgba(85,110,230,.5);display:flex;align-items:center;justify-content:center;font-size:10px;font-weight:600;color:#fff;flex-shrink:0">RB</div><div><div style="font-size:11px;font-weight:500;color:#fff;line-height:1.2">Ravi B.</div><div style="font-size:9px;color:rgba(255,255,255,.4)">Admin</div></div></div>
    </div>
    <div style="flex:1;display:flex;flex-direction:column;min-width:0;overflow:hidden">
      <div style="background:#fff;height:52px;border-bottom:1px solid #EFF2F7;display:flex;align-items:center;padding:0 16px;justify-content:space-between;flex-shrink:0"><div><div style="font-size:13px;font-weight:600;color:#495057">Dashboard</div><div style="font-size:10px;color:#74788D;margin-top:1px">Welcome back, Ravi</div></div><div style="display:flex;align-items:center;gap:10px"><button style="background:none;border:none;cursor:pointer;position:relative" aria-label="Notifications"><i class="ti ti-bell" style="font-size:16px;color:#74788D" aria-hidden="true"></i><span style="position:absolute;top:2px;right:2px;width:6px;height:6px;background:#F46A6A;border-radius:50%;border:1.5px solid #fff"></span></button><div style="width:28px;height:28px;border-radius:50%;background:#EEF1FF;display:flex;align-items:center;justify-content:center;font-size:10px;font-weight:600;color:#556EE6">RB</div></div></div>
      <div style="flex:1;overflow-y:auto;padding:16px">
        <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:10px;margin-bottom:14px">
          <div style="background:#fff;border-radius:6px;padding:12px;box-shadow:0 2px 4px rgba(0,0,0,.05);border-left:3px solid #556EE6"><div style="font-size:9px;font-weight:500;letter-spacing:.5px;text-transform:uppercase;color:#74788D;margin-bottom:5px">Filings</div><div style="font-size:18px;font-weight:600;color:#495057">24</div><div style="font-size:9px;color:#34C38F;margin-top:4px">↑ +3</div></div>
          <div style="background:#fff;border-radius:6px;padding:12px;box-shadow:0 2px 4px rgba(0,0,0,.05);border-left:3px solid #34C38F"><div style="font-size:9px;font-weight:500;letter-spacing:.5px;text-transform:uppercase;color:#74788D;margin-bottom:5px">Compliance</div><div style="font-size:18px;font-weight:600;color:#495057">94%</div><div style="font-size:9px;color:#34C38F;margin-top:4px">↑ +6%</div></div>
          <div style="background:#fff;border-radius:6px;padding:12px;box-shadow:0 2px 4px rgba(0,0,0,.05);border-left:3px solid #F1B44C"><div style="font-size:9px;font-weight:500;letter-spacing:.5px;text-transform:uppercase;color:#74788D;margin-bottom:5px">Pending</div><div style="font-size:18px;font-weight:600;color:#495057">3</div><div style="font-size:9px;color:#F1B44C;margin-top:4px">Due in 7d</div></div>
          <div style="background:#fff;border-radius:6px;padding:12px;box-shadow:0 2px 4px rgba(0,0,0,.05);border-left:3px solid #F46A6A"><div style="font-size:9px;font-weight:500;letter-spacing:.5px;text-transform:uppercase;color:#74788D;margin-bottom:5px">Late Fee</div><div class="mono" style="font-size:14px;font-weight:600;color:#495057">₹12.4K</div><div style="font-size:9px;color:#F46A6A;margin-top:4px">Overdue</div></div>
        </div>
        <div style="display:grid;grid-template-columns:1fr 180px;gap:10px">
          <div style="background:#fff;border-radius:6px;padding:14px;box-shadow:0 2px 4px rgba(0,0,0,.05)">
            <div style="font-size:11px;font-weight:600;color:#495057;margin-bottom:12px">Monthly Compliance Score</div>
            <svg width="100%" height="110" viewBox="0 0 310 110" role="img" aria-label="Bar chart of monthly compliance scores for Taxaid Jun–Nov 2024">
              <line x1="0" y1="110" x2="310" y2="110" stroke="#EFF2F7" stroke-width="1"/><line x1="0" y1="83" x2="310" y2="83" stroke="#EFF2F7" stroke-width=".5" stroke-dasharray="4"/><line x1="0" y1="55" x2="310" y2="55" stroke="#EFF2F7" stroke-width=".5" stroke-dasharray="4"/><line x1="0" y1="28" x2="310" y2="28" stroke="#EFF2F7" stroke-width=".5" stroke-dasharray="4"/>
              <rect x="8" y="61" width="30" height="49" fill="#556EE6" rx="3" opacity=".85"/>
              <rect x="56" y="50" width="30" height="60" fill="#556EE6" rx="3" opacity=".85"/>
              <rect x="104" y="74" width="30" height="36" fill="#F1B44C" rx="3" opacity=".85"/>
              <rect x="152" y="38" width="30" height="72" fill="#556EE6" rx="3" opacity=".85"/>
              <rect x="200" y="30" width="30" height="80" fill="#34C38F" rx="3" opacity=".85"/>
              <rect x="248" y="22" width="30" height="88" fill="#34C38F" rx="3"/>
              <text x="23" y="108" text-anchor="middle" font-size="8" fill="#74788D" font-family="Poppins,sans-serif">Jun</text>
              <text x="71" y="108" text-anchor="middle" font-size="8" fill="#74788D" font-family="Poppins,sans-serif">Jul</text>
              <text x="119" y="108" text-anchor="middle" font-size="8" fill="#74788D" font-family="Poppins,sans-serif">Aug</text>
              <text x="167" y="108" text-anchor="middle" font-size="8" fill="#74788D" font-family="Poppins,sans-serif">Sep</text>
              <text x="215" y="108" text-anchor="middle" font-size="8" fill="#74788D" font-family="Poppins,sans-serif">Oct</text>
              <text x="263" y="108" text-anchor="middle" font-size="8" fill="#74788D" font-family="Poppins,sans-serif">Nov</text>
            </svg>
          </div>
          <div style="background:#fff;border-radius:6px;padding:14px;box-shadow:0 2px 4px rgba(0,0,0,.05)">
            <div style="font-size:11px;font-weight:600;color:#495057;margin-bottom:12px">Obligations</div>
            <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px">
              <div style="text-align:center"><svg width="50" height="50" viewBox="0 0 50 50" role="img" aria-label="GST 94%"><circle cx="25" cy="25" r="17" fill="none" stroke="#EFF2F7" stroke-width="6"/><circle cx="25" cy="25" r="17" fill="none" stroke="#556EE6" stroke-width="6" stroke-dasharray="106.8" stroke-dashoffset="6.4" stroke-linecap="round" transform="rotate(-90 25 25)"/><text x="25" y="29" text-anchor="middle" font-family="Poppins,sans-serif" font-size="8" font-weight="600" fill="#495057">94%</text></svg><div style="font-size:9px;color:#74788D;margin-top:2px">GST</div></div>
              <div style="text-align:center"><svg width="50" height="50" viewBox="0 0 50 50" role="img" aria-label="TDS 68%"><circle cx="25" cy="25" r="17" fill="none" stroke="#EFF2F7" stroke-width="6"/><circle cx="25" cy="25" r="17" fill="none" stroke="#50A5F1" stroke-width="6" stroke-dasharray="106.8" stroke-dashoffset="34.2" stroke-linecap="round" transform="rotate(-90 25 25)"/><text x="25" y="29" text-anchor="middle" font-family="Poppins,sans-serif" font-size="8" font-weight="600" fill="#495057">68%</text></svg><div style="font-size:9px;color:#74788D;margin-top:2px">TDS</div></div>
              <div style="text-align:center"><svg width="50" height="50" viewBox="0 0 50 50" role="img" aria-label="Income Tax 42%"><circle cx="25" cy="25" r="17" fill="none" stroke="#EFF2F7" stroke-width="6"/><circle cx="25" cy="25" r="17" fill="none" stroke="#F1B44C" stroke-width="6" stroke-dasharray="106.8" stroke-dashoffset="61.9" stroke-linecap="round" transform="rotate(-90 25 25)"/><text x="25" y="29" text-anchor="middle" font-family="Poppins,sans-serif" font-size="8" font-weight="600" fill="#495057">42%</text></svg><div style="font-size:9px;color:#74788D;margin-top:2px">IT</div></div>
              <div style="text-align:center"><svg width="50" height="50" viewBox="0 0 50 50" role="img" aria-label="PF 100%"><circle cx="25" cy="25" r="17" fill="none" stroke="#EFF2F7" stroke-width="6"/><circle cx="25" cy="25" r="17" fill="none" stroke="#34C38F" stroke-width="6" stroke-dasharray="106.8" stroke-dashoffset="0" stroke-linecap="round" transform="rotate(-90 25 25)"/><text x="25" y="29" text-anchor="middle" font-family="Poppins,sans-serif" font-size="8" font-weight="600" fill="#495057">100%</text></svg><div style="font-size:9px;color:#74788D;margin-top:2px">PF</div></div>
            </div>
          </div>
        </div>
        <div style="background:#fff;border-radius:6px;padding:14px;box-shadow:0 2px 4px rgba(0,0,0,.05);margin-top:10px">
          <div style="font-size:11px;font-weight:600;color:#495057;margin-bottom:10px">Recent Filings</div>
          <table style="width:100%;border-collapse:collapse;font-size:10px">
            <tr style="border-bottom:1px solid #EFF2F7"><td style="padding:7px 8px"><span style="background:#EEF1FF;color:#3A52C4;font-size:9px;font-weight:600;padding:2px 6px;border-radius:3px" class="mono">GSTR-1</span></td><td class="mono" style="padding:7px 8px;color:#74788D">Oct 2024</td><td class="mono" style="padding:7px 8px;color:#495057;text-align:right">₹1,24,680</td><td style="padding:7px 8px;text-align:right"><span style="background:#E6F9F2;color:#0B7A56;font-size:9px;font-weight:500;padding:2px 8px;border-radius:50px">Filed</span></td></tr>
            <tr style="border-bottom:1px solid #EFF2F7;background:#FAFAFA"><td style="padding:7px 8px"><span style="background:#EEF1FF;color:#3A52C4;font-size:9px;font-weight:600;padding:2px 6px;border-radius:3px" class="mono">GSTR-3B</span></td><td class="mono" style="padding:7px 8px;color:#74788D">Oct 2024</td><td class="mono" style="padding:7px 8px;color:#495057;text-align:right">₹2,47,850</td><td style="padding:7px 8px;text-align:right"><span style="background:#EBF5FE;color:#1470B8;font-size:9px;font-weight:500;padding:2px 8px;border-radius:50px">Processing</span></td></tr>
            <tr><td style="padding:7px 8px"><span style="background:#FDF5E8;color:#9D6A00;font-size:9px;font-weight:600;padding:2px 6px;border-radius:3px" class="mono">TDS Q2</span></td><td class="mono" style="padding:7px 8px;color:#74788D">Q2 FY25</td><td class="mono" style="padding:7px 8px;color:#495057;text-align:right">₹84,200</td><td style="padding:7px 8px;text-align:right"><span style="background:#FEEDED;color:#C23535;font-size:9px;font-weight:500;padding:2px 8px;border-radius:50px">Overdue</span></td></tr>
          </table>
        </div>
      </div>
    </div>
  </div>
</div>

<div id="tcd-dt" class="tcd-sec">
  <div class="tcd-h">Get Started · Use Taxaid in your project</div>

  <div style="background:#E6F9F2;border-left:3px solid #34C38F;border-radius:0 6px 6px 0;padding:12px 16px;margin-bottom:20px;font-size:12px;color:#0B7A56">
    <strong>Already in this repo:</strong> <code class="mono" style="font-size:11px">tokens/taxaid-tokens.css</code>, <code class="mono" style="font-size:11px">tokens/taxaid-tailwind.config.js</code>, and six components in <code class="mono" style="font-size:11px">components/</code>. The boxes below are for copy-pasting into Lovable, v0, or any prompt-based tool without cloning the repo.
  </div>

  <div class="tcd-subh" style="margin-top:0">Step 1 — Google Fonts · Paste into your HTML &lt;head&gt;</div>
  <div style="position:relative;margin-bottom:20px">
    <textarea id="ta-fonts" class="code-blk" rows="3" readonly></textarea>
    <button class="copy-btn" onclick="doCopy('ta-fonts',this)">Copy</button>
  </div>

  <div class="tcd-subh">Step 2 — CSS Variables · Paste into your global stylesheet</div>
  <div style="position:relative;margin-bottom:20px">
    <textarea id="ta-css" class="code-blk" rows="14" readonly></textarea>
    <button class="copy-btn" onclick="doCopy('ta-css',this)">Copy</button>
  </div>

  <div class="tcd-subh">Step 3 — Tailwind Config · Merge into tailwind.config.ts → theme → extend</div>
  <div style="position:relative;margin-bottom:20px">
    <textarea id="ta-tw" class="code-blk" rows="14" readonly></textarea>
    <button class="copy-btn" onclick="doCopy('ta-tw',this)">Copy</button>
  </div>

  <div class="tcd-subh">Step 4 — Lovable / v0 / Claude Kickoff Prompt</div>
  <div style="position:relative;margin-bottom:20px">
    <textarea id="ta-prompt" class="code-blk" rows="18" readonly></textarea>
    <button class="copy-btn" onclick="doCopy('ta-prompt',this)">Copy</button>
  </div>

  <div class="tcd-subh">Quick Reference · Tailwind class examples</div>
  <div class="tcd-card">
    <div style="display:grid;grid-template-columns:1fr 1fr;gap:16px;font-size:12px">
      <div>
        <div style="font-size:10px;font-weight:600;letter-spacing:.5px;text-transform:uppercase;color:#74788D;margin-bottom:10px">Color Classes</div>
        <div style="display:flex;flex-direction:column;gap:6px">
          <div style="display:flex;align-items:center;gap:8px"><div style="width:16px;height:16px;border-radius:3px;background:#556EE6;flex-shrink:0"></div><code class="mono" style="font-size:10px;color:#74788D">bg-taxaid-primary</code></div>
          <div style="display:flex;align-items:center;gap:8px"><div style="width:16px;height:16px;border-radius:3px;background:#EEF1FF;border:1px solid #C4CDFA;flex-shrink:0"></div><code class="mono" style="font-size:10px;color:#74788D">bg-taxaid-primary-50</code></div>
          <div style="display:flex;align-items:center;gap:8px"><div style="width:16px;height:16px;border-radius:3px;background:#34C38F;flex-shrink:0"></div><code class="mono" style="font-size:10px;color:#74788D">bg-taxaid-success</code></div>
          <div style="display:flex;align-items:center;gap:8px"><div style="width:16px;height:16px;border-radius:3px;background:#F1B44C;flex-shrink:0"></div><code class="mono" style="font-size:10px;color:#74788D">bg-taxaid-warning</code></div>
          <div style="display:flex;align-items:center;gap:8px"><div style="width:16px;height:16px;border-radius:3px;background:#F46A6A;flex-shrink:0"></div><code class="mono" style="font-size:10px;color:#74788D">bg-taxaid-danger</code></div>
          <div style="display:flex;align-items:center;gap:8px"><div style="width:16px;height:16px;border-radius:3px;background:#2B3A67;flex-shrink:0"></div><code class="mono" style="font-size:10px;color:#74788D">bg-taxaid-sidebar</code></div>
        </div>
      </div>
      <div>
        <div style="font-size:10px;font-weight:600;letter-spacing:.5px;text-transform:uppercase;color:#74788D;margin-bottom:10px">Component Patterns</div>
        <div style="display:flex;flex-direction:column;gap:8px">
          <div><div style="font-size:10px;font-weight:500;color:#495057;margin-bottom:2px">KPI Card</div><code class="mono" style="font-size:9px;color:#74788D">bg-white rounded-taxaid-lg shadow-taxaid-sm border-l-[3px] border-l-taxaid-primary p-5</code></div>
          <div><div style="font-size:10px;font-weight:500;color:#495057;margin-bottom:2px">Filed Badge</div><code class="mono" style="font-size:9px;color:#74788D">bg-taxaid-success-subtle text-taxaid-success-text text-[11px] px-3 py-1 rounded-taxaid-full</code></div>
          <div><div style="font-size:10px;font-weight:500;color:#495057;margin-bottom:2px">GSTR Tag</div><code class="mono" style="font-size:9px;color:#74788D">bg-taxaid-primary-50 text-taxaid-primary-700 font-mono text-[11px] px-2.5 py-0.5 rounded-taxaid-sm</code></div>
          <div><div style="font-size:10px;font-weight:500;color:#495057;margin-bottom:2px">Primary Button</div><code class="mono" style="font-size:9px;color:#74788D">bg-taxaid-primary text-white px-5 py-2 rounded-taxaid-md font-medium hover:bg-taxaid-primary-hover</code></div>
        </div>
      </div>
    </div>
  </div>
</div>

</div>
</main>

<footer class="page-footer">
  Taxaid Design System v3.7 <span class="divider">·</span> MIT License <span class="divider">·</span> Built by <a href="https://tfpm.space">Ravi Bheesetty / TFPM</a> <span class="divider">·</span> <a href="https://github.com/ravilabs/taxaid-design-system">GitHub</a>
</footer>

<script src="https://cdnjs.cloudflare.com/ajax/libs/Chart.js/4.4.1/chart.umd.js"></script>
<script>
document.addEventListener('DOMContentLoaded', function() {
  var secs = document.querySelectorAll('.tcd-sec');
  var tabs = document.querySelectorAll('.tcd-tab');
  secs.forEach(function(s, i) { if (i > 0) s.style.display = 'none'; });
  tabs.forEach(function(t) {
    t.addEventListener('click', function() {
      secs.forEach(function(s) { s.style.display = 'none'; });
      var tgt = document.getElementById(t.getAttribute('data-t'));
      if (tgt) tgt.style.display = 'block';
      tabs.forEach(function(b) { b.classList.remove('on'); });
      t.classList.add('on');
    });
  });

  var ctx = document.getElementById('tc-chart');
  if (ctx && window.Chart) {
    new Chart(ctx, {
      type: 'line',
      data: {
        labels: ['Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov'],
        datasets: [{
          label: 'Compliance %',
          data: [78, 82, 75, 88, 91, 94],
          borderColor: '#556EE6',
          backgroundColor: 'rgba(85,110,230,0.08)',
          borderWidth: 2,
          tension: 0.4,
          fill: true,
          pointBackgroundColor: '#556EE6',
          pointBorderColor: '#fff',
          pointBorderWidth: 2,
          pointRadius: 5
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: { display: false },
          tooltip: { callbacks: { label: function(c) { return Math.round(c.parsed.y) + '%'; } } }
        },
        scales: {
          y: { min: 60, max: 100, ticks: { callback: function(v) { return v + '%'; }, font: { family: 'Poppins', size: 11 }, color: '#74788D' }, grid: { color: '#EFF2F7' } },
          x: { ticks: { font: { family: 'Poppins', size: 11 }, color: '#74788D' }, grid: { display: false } }
        }
      }
    });
  }

  document.getElementById('ta-fonts').value = '<link rel="preconnect" href="https://fonts.googleapis.com">\n<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>\n<link href="https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600&family=Source+Code+Pro:wght@400;500&display=swap" rel="stylesheet">';

  document.getElementById('ta-css').value = '/* Taxaid Design System v3.7 — Ravi Bheesetty */\n\n:root {\n  --taxaid-primary:         #556EE6;\n  --taxaid-primary-hover:   #4458CC;\n  --taxaid-primary-50:      #EEF1FF;\n  --taxaid-primary-200:     #C4CDFA;\n  --taxaid-primary-600:     #556EE6;\n  --taxaid-primary-700:     #3A52C4;\n  --taxaid-success:         #34C38F;\n  --taxaid-success-subtle:  #E6F9F2;\n  --taxaid-success-text:    #0B7A56;\n  --taxaid-warning:         #F1B44C;\n  --taxaid-warning-subtle:  #FDF5E8;\n  --taxaid-warning-text:    #9D6A00;\n  --taxaid-danger:          #F46A6A;\n  --taxaid-danger-subtle:   #FEEDED;\n  --taxaid-danger-text:     #C23535;\n  --taxaid-info:            #50A5F1;\n  --taxaid-info-subtle:     #EBF5FE;\n  --taxaid-info-text:       #1470B8;\n  --taxaid-sidebar:         #2B3A67;\n  --taxaid-page-bg:         #F8F8FB;\n  --taxaid-surface:         #FFFFFF;\n  --taxaid-border:          #EFF2F7;\n  --taxaid-text-primary:    #495057;\n  --taxaid-text-secondary:  #74788D;\n  --taxaid-text-muted:      #ADB5BD;\n  --taxaid-font-sans:       \'Poppins\', sans-serif;\n  --taxaid-font-mono:       \'Source Code Pro\', monospace;\n  --taxaid-radius-sm:       4px;\n  --taxaid-radius-md:       6px;\n  --taxaid-radius-lg:       8px;\n  --taxaid-radius-xl:       12px;\n  --taxaid-radius-full:     50px;\n  --taxaid-shadow-sm:       0 2px 4px rgba(0,0,0,0.06);\n  --taxaid-shadow-md:       0 4px 12px rgba(0,0,0,0.10);\n  --taxaid-shadow-lg:       0 8px 24px rgba(0,0,0,0.14);\n}';

  document.getElementById('ta-tw').value = '// merge into tailwind.config.ts → theme.extend\nexport const taxaidExtend = {\n  fontFamily: {\n    sans: [\'Poppins\', \'-apple-system\', \'sans-serif\'],\n    mono: [\'Source Code Pro\', \'monospace\'],\n  },\n  colors: {\n    taxaid: {\n      primary:            \'#556EE6\',\n      \'primary-hover\':    \'#4458CC\',\n      \'primary-50\':       \'#EEF1FF\',\n      \'primary-700\':      \'#3A52C4\',\n      success:            \'#34C38F\',\n      \'success-subtle\':   \'#E6F9F2\',\n      \'success-text\':     \'#0B7A56\',\n      warning:            \'#F1B44C\',\n      \'warning-subtle\':   \'#FDF5E8\',\n      \'warning-text\':     \'#9D6A00\',\n      danger:             \'#F46A6A\',\n      \'danger-subtle\':    \'#FEEDED\',\n      \'danger-text\':      \'#C23535\',\n      info:               \'#50A5F1\',\n      \'info-subtle\':      \'#EBF5FE\',\n      \'info-text\':        \'#1470B8\',\n      sidebar:            \'#2B3A67\',\n      \'page-bg\':          \'#F8F8FB\',\n      surface:            \'#FFFFFF\',\n      border:             \'#EFF2F7\',\n    },\n  },\n  borderRadius: {\n    \'taxaid-sm\':   \'4px\',\n    \'taxaid-md\':   \'6px\',\n    \'taxaid-lg\':   \'8px\',\n    \'taxaid-xl\':   \'12px\',\n    \'taxaid-full\': \'50px\',\n  },\n  boxShadow: {\n    \'taxaid-sm\': \'0 2px 4px rgba(0,0,0,0.06)\',\n    \'taxaid-md\': \'0 4px 12px rgba(0,0,0,0.10)\',\n    \'taxaid-lg\': \'0 8px 24px rgba(0,0,0,0.14)\',\n  },\n};';

  document.getElementById('ta-prompt').value = 'Build a React + TypeScript + Tailwind CSS admin dashboard using the Taxaid Design System v3.7 by Ravi Bheesetty (Business Tax & Financial Compliance SaaS). Repo: github.com/ravilabs/taxaid-design-system\n\nBRAND\n  Primary:   #556EE6  (Indigo)   — buttons, active states, links\n  Sidebar:   #2B3A67  (Navy)\n  Page bg:   #F8F8FB\n  Cards:     #FFFFFF + shadow 0 2px 4px rgba(0,0,0,0.06)\n  Border:    #EFF2F7\n\nFONTS\n  UI text:   Poppins 400/500/600\n  Tax codes: Source Code Pro 400/500 — GSTINs, amounts, ARNs, filing IDs\n\nSEMANTIC COLORS\n  Success/Filed:      #34C38F  bg #E6F9F2  text #0B7A56\n  Warning/Pending:    #F1B44C  bg #FDF5E8  text #9D6A00\n  Danger/Overdue:     #F46A6A  bg #FEEDED  text #C23535\n  Info/Processing:    #50A5F1  bg #EBF5FE  text #1470B8\n\nCOMPONENTS (see /components in the repo)\n  KPI cards:        white bg, 3px left border (semantic color), 40x40 icon box radius 8px\n  Status badges:    pill radius 50px, 6px dot + label\n  Filing tags:      Source Code Pro, 4px radius — GSTR indigo, TDS amber, ITR green\n  Compliance Rings: SVG donut r=28 stroke-width=9, circumference=175.9\n                    dashoffset = 175.9 × (1 - compliance/100)\n  Table headers:    10px uppercase, letter-spacing .6px, color #74788D\n  Amounts/IDs:      always Source Code Pro, tabular-nums, ₹ prefix\n\nBORDER RADIUS: tags 4px | buttons/inputs 6px | cards 8px | modals 12px | pills 50px\nBASE FONT: 13px | line height 1.6 | heading weight 600';

});

function doCopy(id, btn) {
  var ta = document.getElementById(id);
  ta.select();
  ta.setSelectionRange(0, 99999);
  try {
    document.execCommand('copy');
    btn.textContent = 'Copied';
    btn.style.background = '#34C38F';
  } catch(e) {
    btn.textContent = 'Try again';
  }
  setTimeout(function() { btn.textContent = 'Copy'; btn.style.background = '#556EE6'; }, 2200);
}
</script>
</body>
</html>
