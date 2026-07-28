import { Network } from 'lucide-react';
import { ComingSoon } from '@/components/ui/ComingSoon';

export function NetworkExplorer() {
  return (
    <ComingSoon
      icon={Network}
      title="Network Request Explorer"
      description="A virtualized, sortable, filterable table of every captured request arrives in the Network Explorer step."
    />
  );
}
