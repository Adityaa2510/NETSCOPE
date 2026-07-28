// MV3 module-type service worker. Deliberately minimal at this stage:
// all request capture happens in the DevTools panel context (see
// src/services/network-capture.ts), since that's the only context with
// access to chrome.devtools.network. This worker owns cross-tab concerns
// instead — install-time defaults today, and settings sync / scheduled
// export in later steps.
chrome.runtime.onInstalled.addListener((details) => {
  if (details.reason === 'install') {
    void chrome.storage.local.set({
      netscope_settings: {
        theme: 'dark',
        dataRetentionDays: 7,
        notificationsEnabled: true,
      },
    });
  }
});
