import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { ShieldCheck, MousePointerClick } from 'lucide-react';
import '@/index.css';

// The popup intentionally stays lightweight: chrome.devtools.* APIs only
// exist inside the DevTools window, not in the toolbar popup, so this
// surface can't show live request data. Its job is just orientation.
function PopupApp() {
  return (
    <div className="flex flex-col gap-3 bg-surface-950 p-4 text-slate-200">
      <div className="flex items-center gap-2">
        <ShieldCheck className="h-5 w-5 text-primary-500" />
        <span className="font-mono text-sm font-semibold">NetScope</span>
      </div>

      <p className="text-xs leading-relaxed text-slate-400">
        NetScope lives inside Chrome DevTools, not this popup.
      </p>

      <div className="glass-card flex items-start gap-2 p-3 text-xs text-slate-400">
        <MousePointerClick className="mt-0.5 h-3.5 w-3.5 shrink-0 text-primary-400" />
        <span>
          Open DevTools (<kbd className="rounded bg-surface-700 px-1">F12</kbd> or{' '}
          <kbd className="rounded bg-surface-700 px-1">⌘⌥I</kbd>) and select the{' '}
          <strong className="text-slate-200">NetScope</strong> tab to start analyzing this
          page&rsquo;s network activity.
        </span>
      </div>
    </div>
  );
}

const container = document.getElementById('root');
if (!container) {
  throw new Error('NetScope popup: #root element not found');
}

createRoot(container).render(
  <StrictMode>
    <PopupApp />
  </StrictMode>,
);
