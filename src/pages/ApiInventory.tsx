import { Blocks } from 'lucide-react';
import { ComingSoon } from '@/components/ui/ComingSoon';

export function ApiInventory() {
  return (
    <ComingSoon
      icon={Blocks}
      title="API Inventory"
      description="Automatic discovery of REST, GraphQL, WebSocket, and SSE endpoints, grouped by domain, arrives in the API Inventory step."
    />
  );
}
