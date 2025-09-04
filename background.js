const DISTRACTING_SITES = ['youtube.com', 'reddit.com', 'twitter.com', 'tiktok.com'];

chrome.runtime.onInstalled.addListener(() => {
  console.log('Focus Bubble activated 🔵');
});

chrome.tabs.onUpdated.addListener((tabId, changeInfo, tab) => {
  if (changeInfo.status === 'complete' && tab.url) {
    DISTRACTING_SITES.forEach((site) => {
      if (tab.url.includes(site)) {
        chrome.storage.sync.get(['focusMode'], (data) => {
          if (data.focusMode) {
            chrome.scripting.executeScript({
              target: { tabId: tabId },
              files: ['content.js']
            });
          }
        });
      }
    });
  }
});
