import { NavLink } from 'react-router-dom';
import {
  LayoutDashboard,
  Network,
  ShieldCheck,
  Blocks,
  Globe,
  Cookie,
  Settings,
  Info,
  type LucideIcon,
} from 'lucide-react';
import { cn } from '@/utils/cn';

interface NavItem {
  to: string;
  label: string;
  icon: LucideIcon;
  end?: boolean;
}

const NAV_ITEMS: NavItem[] = [
  { to: '/', label: 'Dashboard', icon: LayoutDashboard, end: true },
  { to: '/network', label: 'Network', icon: Network },
  { to: '/security', label: 'Security', icon: ShieldCheck },
  { to: '/api-inventory', label: 'API Inventory', icon: Blocks },
  { to: '/domains', label: 'Domains', icon: Globe },
  { to: '/cookies', label: 'Cookies', icon: Cookie },
  { to: '/settings', label: 'Settings', icon: Settings },
  { to: '/about', label: 'About', icon: Info },
];

export function Sidebar() {
  return (
    <nav className="flex h-full w-52 shrink-0 flex-col gap-1 border-r border-surface-border bg-surface-900/60 p-3">
      <div className="mb-4 flex items-center gap-2 px-2 pt-1">
        <ShieldCheck className="h-5 w-5 text-primary-500" />
        <span className="font-mono text-sm font-semibold tracking-wide text-slate-100">
          NetScope
        </span>
      </div>

      {NAV_ITEMS.map(({ to, label, icon: Icon, end }) => (
        <NavLink
          key={to}
          to={to}
          end={end}
          className={({ isActive }) =>
            cn(
              'flex items-center gap-2.5 rounded-lg px-3 py-2 text-sm font-medium transition-colors',
              isActive
                ? 'bg-primary-500/10 text-primary-400'
                : 'text-slate-400 hover:bg-surface-800 hover:text-slate-200',
            )
          }
        >
          <Icon className="h-4 w-4" strokeWidth={2} />
          {label}
        </NavLink>
      ))}
    </nav>
  );
}
