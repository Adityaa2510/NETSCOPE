import { ShieldCheck } from 'lucide-react';
import { ComingSoon } from '@/components/ui/ComingSoon';

export function Security() {
  return (
    <ComingSoon
      icon={ShieldCheck}
      title="Security Analyzer"
      description="Automatic HTTPS, header, cookie, CORS, and disclosure checks — plus the 0-100 security score — land in the Security Analyzer step."
    />
  );
}
