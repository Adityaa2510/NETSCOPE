// Runs once per DevTools window (declared as manifest.json's
// "devtools_page"). Its only responsibility is registering our custom
// panel; all real logic lives in panel.tsx, which Chrome loads lazily
// the first time the user clicks the "NetScope" tab.
chrome.devtools.panels.create('NetScope', 'icons/icon48.png', 'panel.html', (panel) => {
  panel.onShown.addListener(() => {
    // Reserved for future use (e.g. resuming a paused capture when the
    // user switches back to this tab).
  });
});
