import { create } from 'zustand';
import type { DashboardMetrics, NetworkRequest } from '@/types/network';

interface NetworkStore {
  requests: NetworkRequest[];
  isCapturing: boolean;
  addRequest: (request: NetworkRequest) => void;
  toggleFavorite: (id: string) => void;
  clear: () => void;
  setCapturing: (value: boolean) => void;
  metrics: () => DashboardMetrics;
}

export const useNetworkStore = create<NetworkStore>((set, get) => ({
  requests: [],
  isCapturing: true,

  addRequest: (request) =>
    set((state) => ({ requests: [...state.requests, request] })),

  toggleFavorite: (id) =>
    set((state) => ({
      requests: state.requests.map((r) =>
        r.id === id ? { ...r, isFavorite: !r.isFavorite } : r,
      ),
    })),

  clear: () => set({ requests: [] }),

  setCapturing: (value) => set({ isCapturing: value }),

  // Derived read model for the Dashboard page. Kept as a plain function
  // (rather than pre-computed on every insert) since it's cheap relative
  // to a single request arriving and is only evaluated when a consumer
  // actually renders the dashboard.
  metrics: () => {
    const requests = get().requests;
    const total = requests.length;
    const successful = requests.filter((r) => r.status >= 200 && r.status < 400).length;
    const failed = requests.filter((r) => r.status >= 400 || r.status === 0).length;
    const apiRequests = requests.filter((r) =>
      ['xhr', 'fetch', 'graphql', 'websocket', 'sse'].includes(r.kind),
    ).length;
    const domains = new Set(requests.map((r) => r.domain));
    const avgResponseTimeMs =
      total === 0 ? 0 : requests.reduce((sum, r) => sum + r.durationMs, 0) / total;
    const totalBytesDown = requests.reduce((sum, r) => sum + r.responseBodySize, 0);
    const totalBytesUp = requests.reduce((sum, r) => sum + r.requestBodySize, 0);

    return {
      totalRequests: total,
      successfulRequests: successful,
      failedRequests: failed,
      apiRequests,
      activeDomains: domains.size,
      avgResponseTimeMs,
      totalBytesDown,
      totalBytesUp,
      // Wired up to the real security engine in the Security Analyzer step.
      securityScore: 100,
    };
  },
}));
