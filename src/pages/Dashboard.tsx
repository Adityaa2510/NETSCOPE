import {
  Activity,
  CheckCircle2,
  XCircle,
  Blocks,
  Globe,
  Timer,
  ArrowDownToLine,
  ArrowUpFromLine,
  ShieldCheck,
} from 'lucide-react';
import { useNetworkStore } from '@/store/network-store';
import { StatCard } from '@/components/ui/StatCard';
import { formatBytes, formatDuration, formatNumber } from '@/utils/format';

export function Dashboard() {
  const metrics = useNetworkStore((s) => s.metrics());
  const hasRequests = metrics.totalRequests > 0;

  return (
    <div className="flex flex-col gap-5">
      <div>
        <h1 className="text-lg font-semibold text-slate-100">Dashboard</h1>
        <p className="text-sm text-slate-400">
          Live overview of this tab&rsquo;s network activity. Reload the page or interact with
          the app to populate metrics.
        </p>
      </div>

      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        <StatCard
          label="Total Requests"
          value={formatNumber(metrics.totalRequests)}
          icon={Activity}
          tone="primary"
        />
        <StatCard
          label="Successful"
          value={formatNumber(metrics.successfulRequests)}
          icon={CheckCircle2}
          tone="success"
        />
        <StatCard
          label="Failed"
          value={formatNumber(metrics.failedRequests)}
          icon={XCircle}
          tone="danger"
        />
        <StatCard
          label="API Requests"
          value={formatNumber(metrics.apiRequests)}
          icon={Blocks}
          tone="accent"
        />
        <StatCard
          label="Active Domains"
          value={formatNumber(metrics.activeDomains)}
          icon={Globe}
          tone="primary"
        />
        <StatCard
          label="Avg Response Time"
          value={formatDuration(metrics.avgResponseTimeMs)}
          icon={Timer}
          tone="warning"
        />
        <StatCard
          label="Data Downloaded"
          value={formatBytes(metrics.totalBytesDown)}
          icon={ArrowDownToLine}
          tone="accent"
        />
        <StatCard
          label="Data Uploaded"
          value={formatBytes(metrics.totalBytesUp)}
          icon={ArrowUpFromLine}
          tone="accent"
        />
      </div>

      <div className="glass-card flex items-center gap-3 p-4">
        <div className="rounded-lg bg-success-500/10 p-2">
          <ShieldCheck className="h-4 w-4 text-success-500" />
        </div>
        <div>
          <p className="text-sm font-medium text-slate-200">
            Security Score: {metrics.securityScore}/100
          </p>
          <p className="text-xs text-slate-500">
            Placeholder score — the full Security Analyzer engine arrives in a later step.
          </p>
        </div>
      </div>

      {!hasRequests && (
        <div className="glass-card p-6 text-center text-sm text-slate-500">
          No requests captured yet. Keep this DevTools panel open and reload the inspected page.
        </div>
      )}

      <div className="glass-card p-4 text-xs text-slate-500">
        Timeline, HTTP method, and status code charts will render here starting in the Dashboard
        &amp; Charts step.
      </div>
    </div>
  );
}
