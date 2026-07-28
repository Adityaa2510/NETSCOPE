export type SecuritySeverity = 'critical' | 'high' | 'medium' | 'low' | 'info';

export type SecurityCategory =
  | 'transport'
  | 'headers'
  | 'cookies'
  | 'auth'
  | 'cors'
  | 'disclosure'
  | 'performance';

export interface SecurityFinding {
  id: string;
  requestId: string;
  category: SecurityCategory;
  severity: SecuritySeverity;
  title: string;
  description: string;
  recommendation: string;
}

export interface SecurityScoreBreakdown {
  overall: number; // 0-100
  critical: number;
  high: number;
  medium: number;
  low: number;
  computedAt: number;
}
