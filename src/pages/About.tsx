import { ShieldCheck, Info } from 'lucide-react';

export function About() {
  return (
    <div className="glass-card mx-auto max-w-xl p-6">
      <div className="mb-4 flex items-center gap-2">
        <ShieldCheck className="h-5 w-5 text-primary-500" />
        <h1 className="text-base font-semibold text-slate-100">About NetScope</h1>
      </div>
      <p className="mb-3 text-sm leading-relaxed text-slate-400">
        NetScope is a Chrome DevTools extension that helps developers and security engineers
        review their own web application&rsquo;s network activity for common security
        misconfigurations: missing headers, weak cookie flags, mixed content, permissive CORS,
        and more.
      </p>
      <p className="mb-3 text-sm leading-relaxed text-slate-400">
        It observes only the currently inspected browser tab, using the standard{' '}
        <code className="rounded bg-surface-700 px-1 py-0.5 font-mono text-xs">
          chrome.devtools.network
        </code>{' '}
        API — the same supported mechanism that powers Chrome&rsquo;s own Network panel. NetScope
        never intercepts traffic, decrypts TLS, or reads data outside the inspected tab.
      </p>
      <div className="mt-4 flex items-start gap-2 rounded-lg bg-surface-700/50 p-3 text-xs text-slate-500">
        <Info className="mt-0.5 h-3.5 w-3.5 shrink-0" />
        Version 0.1.0 — foundation build. Feature pages are added incrementally.
      </div>
    </div>
  );
}
