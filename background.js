// AutoReader Background Service Worker

// Handle extension installation
chrome.runtime.onInstalled.addListener(() => {
  console.log('AutoReader installed');
});

// Handle messages from content scripts and popup
chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  // You can add background processing here if needed
  return true;
});
