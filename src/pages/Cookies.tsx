import { Cookie } from 'lucide-react';
import { ComingSoon } from '@/components/ui/ComingSoon';

export function Cookies() {
  return (
    <ComingSoon
      icon={Cookie}
      title="Cookie Analyzer"
      description="Secure / HttpOnly / SameSite auditing with per-cookie risk levels arrives in the Cookie Analyzer step."
    />
  );
}
