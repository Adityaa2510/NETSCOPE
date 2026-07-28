import { Globe } from 'lucide-react';
import { ComingSoon } from '@/components/ui/ComingSoon';

export function Domains() {
  return (
    <ComingSoon
      icon={Globe}
      title="Domain Intelligence"
      description="Per-domain request volume, latency, data transfer, error rate, and TLS usage arrive in the Domain Intelligence step."
    />
  );
}
