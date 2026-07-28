import { Settings as SettingsIcon } from 'lucide-react';
import { ComingSoon } from '@/components/ui/ComingSoon';

export function Settings() {
  return (
    <ComingSoon
      icon={SettingsIcon}
      title="Settings"
      description="Theme, notifications, auto-export, data retention, and database reset controls arrive in the Settings step."
    />
  );
}
