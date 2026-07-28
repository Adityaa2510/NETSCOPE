import { useEffect } from 'react';
import { HashRouter, Routes, Route } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { AppShell } from '@/components/layout/AppShell';
import { Dashboard } from '@/pages/Dashboard';
import { NetworkExplorer } from '@/pages/NetworkExplorer';
import { Security } from '@/pages/Security';
import { ApiInventory } from '@/pages/ApiInventory';
import { Domains } from '@/pages/Domains';
import { Cookies } from '@/pages/Cookies';
import { Settings } from '@/pages/Settings';
import { About } from '@/pages/About';
import { startNetworkCapture } from '@/services/network-capture';
import { useNetworkStore } from '@/store/network-store';

const queryClient = new QueryClient();

// HashRouter, not BrowserRouter: the panel is loaded from a
// chrome-extension:// URL with no server to fall back to on a path
// change, so history-API routing would break on refresh.
export function App() {
  const addRequest = useNetworkStore((s) => s.addRequest);

  useEffect(() => {
    const stopCapture = startNetworkCapture(addRequest);
    return stopCapture;
  }, [addRequest]);

  return (
    <QueryClientProvider client={queryClient}>
      <HashRouter>
        <AppShell>
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/network" element={<NetworkExplorer />} />
            <Route path="/security" element={<Security />} />
            <Route path="/api-inventory" element={<ApiInventory />} />
            <Route path="/domains" element={<Domains />} />
            <Route path="/cookies" element={<Cookies />} />
            <Route path="/settings" element={<Settings />} />
            <Route path="/about" element={<About />} />
          </Routes>
        </AppShell>
      </HashRouter>
    </QueryClientProvider>
  );
}
