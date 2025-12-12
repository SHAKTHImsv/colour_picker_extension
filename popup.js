// Popup script to handle UI interactions

let isPickingActive = false;

document.addEventListener('DOMContentLoaded', () => {
  const toggleBtn = document.getElementById('toggleBtn');
  const clearBtn = document.getElementById('clearBtn');
  const colorList = document.getElementById('colorList');
  const emptyState = document.getElementById('emptyState');

  // Load colors on popup open
  loadColors();

  // Check picking status
  chrome.runtime.sendMessage({ action: 'getPickingStatus' }, (response) => {
    if (response && response.isActive) {
      isPickingActive = true;
      updateToggleButton();
      document.getElementById('currentColorSection').style.display = 'block';
      startContinuousPicking();
    }
  });

  // Toggle button click - continuous picking
  toggleBtn.addEventListener('click', () => {
    isPickingActive = !isPickingActive;
    chrome.runtime.sendMessage({ action: 'setPickingStatus', isActive: isPickingActive }, () => {
      chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
        chrome.tabs.sendMessage(tabs[0].id, { action: 'startPicking', continuous: isPickingActive }, () => {
          // Keep popup open for continuous picking
        });
      });
    });
    updateToggleButton();
    document.getElementById('currentColorSection').style.display = isPickingActive ? 'block' : 'none';
  });

  // Clear history button
  clearBtn.addEventListener('click', () => {
    if (confirm('Are you sure you want to clear all saved colors?')) {
      chrome.runtime.sendMessage({ action: 'clearHistory' }, () => {
        loadColors();
      });
    }
  });

  // Listen for color updates from content script
  chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
    if (request.action === 'updateCurrentColor') {
      updateCurrentColorDisplay(request.color);
      loadColors();
    }
  });

  // Copy button click
  const copyBtn = document.getElementById('copyColorBtn');
  copyBtn.addEventListener('click', () => {
    const hexText = document.getElementById('currentColorHex').textContent;
    if (hexText && hexText !== '-') {
      navigator.clipboard.writeText(hexText).then(() => {
        showToast(`Copied: ${hexText}`);
      });
    }
  });
});

function startContinuousPicking() {
  chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
    chrome.tabs.sendMessage(tabs[0].id, { action: 'startPicking', continuous: true }, () => {
      // Picking started
    });
  });
}

function updateToggleButton() {
  const toggleBtn = document.getElementById('toggleBtn');
  const toggleText = document.getElementById('toggleText');
  
  if (isPickingActive) {
    toggleBtn.classList.add('active');
    toggleText.textContent = 'On';
  } else {
    toggleBtn.classList.remove('active');
    toggleText.textContent = 'Off';
  }
}

function updateCurrentColorDisplay(colorData) {
  const preview = document.getElementById('currentColorPreview');
  const hexText = document.getElementById('currentColorHex');
  const timeText = document.getElementById('currentColorTime');

  preview.style.backgroundColor = colorData.hex;
  hexText.textContent = colorData.hex;
  timeText.textContent = colorData.timestamp;
}

function loadColors() {
  chrome.runtime.sendMessage({ action: 'getColors' }, (response) => {
    const colorList = document.getElementById('colorList');
    const emptyState = document.getElementById('emptyState');

    colorList.innerHTML = '';

    if (response && response.colors && response.colors.length > 0) {
      emptyState.style.display = 'none';

      response.colors.forEach((item) => {
        const colorItem = createColorElement(item);
        colorList.appendChild(colorItem);
      });
    } else {
      emptyState.style.display = 'block';
    }
  });
}

function createColorElement(item) {
  const div = document.createElement('div');
  div.className = 'color-item';

  const color = item.hex;
  const timestamp = item.timestamp;

  div.innerHTML = `
    <div class="color-preview" style="background-color: ${color};" title="Click to copy"></div>
    <div class="color-info">
      <div class="color-hex" title="Click to copy">${color}</div>
      <div class="color-time">${timestamp}</div>
    </div>
    <div class="color-actions">
      <button class="action-btn copy-btn" title="Copy">📋</button>
      <button class="action-btn delete-btn" title="Delete">🗑️</button>
    </div>
  `;

  // Copy color to clipboard
  const copyBtn = div.querySelector('.copy-btn');
  const hexText = div.querySelector('.color-hex');
  const preview = div.querySelector('.color-preview');

  const copyHandler = () => {
    navigator.clipboard.writeText(color).then(() => {
      showToast(`Copied: ${color}`);
    });
  };

  copyBtn.addEventListener('click', copyHandler);
  hexText.addEventListener('click', copyHandler);
  preview.addEventListener('click', copyHandler);

  // Delete color
  const deleteBtn = div.querySelector('.delete-btn');
  deleteBtn.addEventListener('click', () => {
    chrome.runtime.sendMessage({ action: 'deleteColor', color: color }, () => {
      loadColors();
    });
  });

  return div;
}

function showToast(message) {
  const toast = document.createElement('div');
  toast.className = 'toast success';
  toast.textContent = message;
  document.body.appendChild(toast);

  setTimeout(() => {
    toast.remove();
  }, 2000);
}
