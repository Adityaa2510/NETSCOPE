# NetScope — Browser Security & API Analyzer

A Chrome DevTools extension that inspects **your own web application's** network
activity for common security misconfigurations — missing headers, weak cookie
flags, mixed content, permissive CORS, and more — directly inside a custom
DevTools panel.

> **Step 1 of the incremental build.** This delivers the extension foundation:
> the build pipeline, the Manifest V3 wiring, live network capture, and the
> app shell with navigation. Later steps flesh out each feature page
> (Network Explorer, Security Analyzer, API Inventory, etc.).

## How it captures traffic

NetScope uses **`chrome.devtools.network.onRequestFinished`** — the same
supported API that powers Chrome's own Network panel — to observe HAR
entries for the inspected tab. It does **not** use `webRequest`,
`chrome.debugger`, or any interception/decryption mechanism, and it cannot
see traffic outside the tab you have DevTools open on.

## Project structure

```
netscope/
  devtools.html          # DevTools bootstrap page (registers the panel)
  panel.html             # The actual NetScope dashboard (loaded into the panel)
  popup.html             # Toolbar popup (orientation only)
  public/
    manifest.json         # Manifest V3 config
    icons/                 # Extension icons (16/48/128)
  src/
    background/
      service-worker.ts   # Minimal MV3 service worker (install defaults)
    devtools/
      devtools.ts          # Registers the "NetScope" DevTools panel
      panel/
        panel.tsx           # React entry point for the panel
        App.tsx              # Router + starts live network capture
    popup/
      popup.tsx            # React entry + component for the toolbar popup
    components/
      layout/               # AppShell, Sidebar, TopBar
      ui/                    # StatCard, ComingSoon
    pages/                  # Dashboard, Network, Security, API Inventory,
                              # Domains, Cookies, Settings, About
    services/
      network-capture.ts   # Maps HAR entries -> NetworkRequest, exposes the listener
    store/
      network-store.ts     # Zustand store for captured requests + derived metrics
    types/
      network.ts             # NetworkRequest, DashboardMetrics, etc.
      security.ts             # SecurityFinding, SecurityScoreBreakdown (used later)
    utils/
      cn.ts, format.ts       # className helper, byte/duration/number formatting
```

## Requirements

- Node.js 20+
- Google Chrome 116+

## Install & build

```bash
npm install
npm run build
```

This produces a `dist/` folder — that's the actual unpacked extension.

## Load it into Chrome

1. Open `chrome://extensions`
2. Enable **Developer mode** (top right)
3. Click **Load unpacked**
4. Select the `netscope/dist` folder
5. Open any web page, then open DevTools (`F12` / `Cmd+Opt+I`)
6. Click the **NetScope** tab in the DevTools toolbar (you may need the `>>`
   overflow menu the first time)
7. Reload the page — requests will start appearing and the Dashboard's KPI
   tiles will populate live

## Development loop

```bash
npm run dev
```

This runs Vite in watch mode, rebuilding `dist/` on save. After the first
build, reload the extension from `chrome://extensions` (the refresh icon on
the NetScope card) and re-open/reload the inspected page to pick up changes.

## Scripts

| Command | Purpose |
|---|---|
| `npm run build` | Type-check and produce the production `dist/` bundle |
| `npm run dev` | Vite build in watch mode |
| `npm run lint` | ESLint |
| `npm run format` | Prettier write |
| `npm test` | Vitest (unit tests land alongside the Security Analyzer step) |

## Known limitations at this step

- Capture only runs while the NetScope DevTools panel's window is open, same
  as the native Network tab — this is inherent to `chrome.devtools.network`.
- The Security Score on the Dashboard is a hardcoded placeholder until the
  Security Analyzer engine is built.
- Network Explorer, Security, API Inventory, Domains, Cookies, and Settings
  pages are intentionally stubbed ("Coming Soon") — each becomes its own step.
