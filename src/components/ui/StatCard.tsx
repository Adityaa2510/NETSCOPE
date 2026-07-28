import type { LucideIcon } from 'lucide-react';
import { cn } from '@/utils/cn';

interface StatCardProps {
  label: string;
  value: string;
  icon: LucideIcon;
  tone?: 'primary' | 'success' | 'warning' | 'danger' | 'accent';
  hint?: string;
}

const toneStyles: Record<NonNullable<StatCardProps['tone']>, string> = {
  primary: 'text-primary-400 bg-primary-500/10',
  success: 'text-success-500 bg-success-500/10',
  warning: 'text-warning-500 bg-warning-500/10',
  danger: 'text-danger-500 bg-danger-500/10',
  accent: 'text-accent-400 bg-accent-500/10',
};

export function StatCard({ label, value, icon: Icon, tone = 'primary', hint }: StatCardProps) {
  return (
    <div className="glass-card glass-card-hover flex items-start justify-between gap-3 p-4">
      <div className="flex flex-col gap-1.5">
        <span className="kpi-label">{label}</span>
        <span className="kpi-value">{value}</span>
        {hint && <span className="text-xs text-slate-500">{hint}</span>}
      </div>
      <div className={cn('rounded-lg p-2', toneStyles[tone])}>
        <Icon className="h-4 w-4" strokeWidth={2} />
      </div>
    </div>
  );
}
