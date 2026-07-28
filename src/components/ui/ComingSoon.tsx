import type { LucideIcon } from 'lucide-react';

interface ComingSoonProps {
  title: string;
  description: string;
  icon: LucideIcon;
}

export function ComingSoon({ title, description, icon: Icon }: ComingSoonProps) {
  return (
    <div className="glass-card flex h-full min-h-[320px] flex-col items-center justify-center gap-3 p-8 text-center">
      <div className="rounded-xl bg-primary-500/10 p-3">
        <Icon className="h-6 w-6 text-primary-400" />
      </div>
      <h2 className="text-base font-semibold text-slate-100">{title}</h2>
      <p className="max-w-sm text-sm text-slate-400">{description}</p>
    </div>
  );
}
