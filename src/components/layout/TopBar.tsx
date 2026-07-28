import { Trash2, Circle } from 'lucide-react';
import { useNetworkStore } from '@/store/network-store';

export function TopBar() {
  const isCapturing = useNetworkStore((s) => s.isCapturing);
  const clear = useNetworkStore((s) => s.clear);
  const requestCount = useNetworkStore((s) => s.requests.length);

  return (
    <header className="flex h-12 shrink-0 items-center justify-between border-b border-surface-border bg-surface-900/60 px-4">
      <div className="flex items-center gap-2 text-xs text-slate-400">
        <Circle
          className={
            isCapturing
              ? 'h-2 w-2 animate-pulse fill-success-500 text-success-500'
              : 'h-2 w-2 fill-slate-600 text-slate-600'
          }
        />
        {isCapturing ? 'Capturing this tab\u2019s network activity' : 'Capture paused'}
        <span className="text-slate-600">·</span>
        <span>{requestCount} requests logged</span>
      </div>

      <button
        onClick={clear}
        className="flex items-center gap-1.5 rounded-md px-2 py-1 text-xs font-medium text-slate-400 transition-colors hover:bg-surface-800 hover:text-danger-500"
      >
        <Trash2 className="h-3.5 w-3.5" />
        Clear log
      </button>
    </header>
  );
}
