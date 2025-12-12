// Service worker for the Chrome extension
// Manages color storage and history

const STORAGE_KEY = 'colorHistory';
const MAX_COLORS = 10;
const PICKING_STATUS_KEY = 'isPickingActive';

// Initialize storage when extension is installed
chrome.runtime.onInstalled.addListener(() => {
  chrome.storage.local.get([STORAGE_KEY], (result) => {
    if (!result[STORAGE_KEY]) {
      chrome.storage.local.set({ [STORAGE_KEY]: [] });
    }
  });
  chrome.storage.local.set({ [PICKING_STATUS_KEY]: false });
});

// Listen for messages from content script and popup
chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  try {
    if (request.action === 'saveColor') {
      saveColor(request.color, sendResponse);
    } else if (request.action === 'getColors') {
      getColors(sendResponse);
    } else if (request.action === 'clearHistory') {
      clearHistory(sendResponse);
    } else if (request.action === 'deleteColor') {
      deleteColor(request.color, sendResponse);
    } else if (request.action === 'setPickingStatus') {
      setPickingStatus(request.isActive, sendResponse);
    } else if (request.action === 'getPickingStatus') {
      getPickingStatus(sendResponse);
    } else if (request.action === 'updateCurrentColor') {
      // Relay color update to popup
      chrome.runtime.sendMessage(request, () => {
        // Ignore errors if popup is closed
      });
      sendResponse({ success: true });
    }
  } catch (error) {
    console.error('Error handling message:', error);
    sendResponse({ success: false, error: error.message });
  }
  return true;
});

function saveColor(color, callback) {
  chrome.storage.local.get([STORAGE_KEY], (result) => {
    let colors = result[STORAGE_KEY] || [];

    // Remove if already exists
    colors = colors.filter(c => c.hex !== color);

    // Add to beginning
    colors.unshift({ hex: color, timestamp: new Date().toLocaleString() });

    // Keep only last 10
    if (colors.length > MAX_COLORS) {
      colors = colors.slice(0, MAX_COLORS);
    }

    chrome.storage.local.set({ [STORAGE_KEY]: colors }, () => {
      callback({ success: true, colors: colors });
    });
  });
}

function getColors(callback) {
  chrome.storage.local.get([STORAGE_KEY], (result) => {
    const colors = result[STORAGE_KEY] || [];
    callback({ colors: colors });
  });
}

function clearHistory(callback) {
  chrome.storage.local.set({ [STORAGE_KEY]: [] }, () => {
    callback({ success: true });
  });
}

function deleteColor(color, callback) {
  chrome.storage.local.get([STORAGE_KEY], (result) => {
    let colors = result[STORAGE_KEY] || [];
    colors = colors.filter(c => c.hex !== color);
    chrome.storage.local.set({ [STORAGE_KEY]: colors }, () => {
      callback({ success: true, colors: colors });
    });
  });
}

function setPickingStatus(isActive, callback) {
  chrome.storage.local.set({ [PICKING_STATUS_KEY]: isActive }, () => {
    callback({ success: true });
  });
}

function getPickingStatus(callback) {
  chrome.storage.local.get([PICKING_STATUS_KEY], (result) => {
    const isActive = result[PICKING_STATUS_KEY] || false;
    callback({ isActive: isActive });
  });
}
