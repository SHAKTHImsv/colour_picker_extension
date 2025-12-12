// Content script that runs on every webpage
// Handles color picking on click

let isPickingColor = false;
let isContinuousPicking = false;
let originalCursor = 'auto';

// Listen for messages from popup
chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  if (request.action === 'startPicking') {
    isContinuousPicking = request.continuous || false;
    startColorPicker();
    sendResponse({ status: 'picking started' });
    return true;
  }
});

function startColorPicker() {
  if (isPickingColor && !isContinuousPicking) {
    stopColorPicker();
    return;
  }

  isPickingColor = true;
  originalCursor = document.body.style.cursor;
  document.body.style.cursor = 'crosshair';

  // Show instruction message
  const message = isContinuousPicking 
    ? 'Continuous picking enabled - Click elements to pick colors (Press ESC to stop)'
    : 'Click on any element to pick its color';
  showNotification(message);

  // Add click listener
  document.addEventListener('click', handleColorPick, true);

  // Add escape key to cancel
  document.addEventListener('keydown', handleEscapeKey, true);

  // Add mouse move for hover effect
  document.addEventListener('mouseover', handleMouseOver, true);
  document.addEventListener('mouseout', handleMouseOut, true);
}

function stopColorPicker() {
  isPickingColor = false;
  document.body.style.cursor = originalCursor;
  document.removeEventListener('click', handleColorPick, true);
  document.removeEventListener('keydown', handleEscapeKey, true);
  document.removeEventListener('mouseover', handleMouseOver, true);
  document.removeEventListener('mouseout', handleMouseOut, true);
  removeNotification();
  removeHighlight();
}

function handleColorPick(e) {
  e.preventDefault();
  e.stopPropagation();

  const element = e.target;
  const hexColor = getElementColor(element);

  if (hexColor && hexColor !== '#000000' && hexColor !== 'transparent') {
    // Show notification
    showNotification(`Color ${hexColor} picked!`, 'success');
    
    // Save color to storage
    chrome.runtime.sendMessage({
      action: 'saveColor',
      color: hexColor
    }, (response) => {
      if (response && response.success) {
        // Send update to popup
        chrome.runtime.sendMessage({
          action: 'updateCurrentColor',
          color: { hex: hexColor, timestamp: new Date().toLocaleString() }
        }, () => {
          // Ignore errors if popup is closed
        });
      }
    });
  } else {
    showNotification('Could not detect color. Try another element.');
  }
}

function getElementColor(element) {
  const styles = window.getComputedStyle(element);
  let color = styles.backgroundColor;
  
  // If background is transparent, check parent elements
  if (color === 'rgba(0, 0, 0, 0)' || color === 'transparent') {
    let parent = element.parentElement;
    while (parent && parent !== document.body) {
      const parentColor = window.getComputedStyle(parent).backgroundColor;
      if (parentColor !== 'rgba(0, 0, 0, 0)' && parentColor !== 'transparent') {
        return rgbToHex(parentColor);
      }
      parent = parent.parentElement;
    }
  }
  
  // If still transparent, check text color as fallback
  if (color === 'rgba(0, 0, 0, 0)' || color === 'transparent') {
    color = styles.color;
  }
  
  return rgbToHex(color);
}

function handleEscapeKey(e) {
  if (e.key === 'Escape') {
    stopColorPicker();
  }
}

function handleMouseOver(e) {
  if (!isPickingColor) return;

  const element = e.target;
  const hexColor = getElementColor(element);

  // Highlight element
  const originalBorder = element.style.border;
  element.style.border = '2px solid #FF0000';
  element.__originalBorder = originalBorder;

  // Show color tooltip
  showColorTooltip(e.clientX, e.clientY, hexColor);
}

function handleMouseOut(e) {
  if (!isPickingColor) return;

  const element = e.target;
  if (element.__originalBorder !== undefined) {
    element.style.border = element.__originalBorder;
  }
  removeColorTooltip();
}

function rgbToHex(rgb) {
  // Handle rgba format
  const rgbMatch = rgb.match(/^rgba?\((\d+),\s*(\d+),\s*(\d+)/);
  if (!rgbMatch) return null;

  const r = parseInt(rgbMatch[1]);
  const g = parseInt(rgbMatch[2]);
  const b = parseInt(rgbMatch[3]);

  return '#' + [r, g, b].map(x => {
    const hex = x.toString(16);
    return hex.length === 1 ? '0' + hex : hex;
  }).join('').toUpperCase();
}

function showNotification(message, type = 'info') {
  let notification = document.getElementById('color-picker-notification');

  if (!notification) {
    notification = document.createElement('div');
    notification.id = 'color-picker-notification';
    document.body.appendChild(notification);
  }

  notification.textContent = message;
  notification.className = `color-picker-notification ${type}`;
  notification.style.display = 'block';
}

function removeNotification() {
  const notification = document.getElementById('color-picker-notification');
  if (notification) {
    notification.style.display = 'none';
  }
}

function showColorTooltip(x, y, color) {
  let tooltip = document.getElementById('color-picker-tooltip');

  if (!tooltip) {
    tooltip = document.createElement('div');
    tooltip.id = 'color-picker-tooltip';
    document.body.appendChild(tooltip);
  }

  tooltip.textContent = color;
  tooltip.style.display = 'block';
  tooltip.style.left = (x + 10) + 'px';
  tooltip.style.top = (y + 10) + 'px';
}

function removeColorTooltip() {
  const tooltip = document.getElementById('color-picker-tooltip');
  if (tooltip) {
    tooltip.style.display = 'none';
  }
}

function removeHighlight() {
  document.querySelectorAll('[style*="border"]').forEach(el => {
    if (el.__originalBorder !== undefined) {
      el.style.border = el.__originalBorder;
    }
  });
}

// Inject styles
const style = document.createElement('style');
style.textContent = `
  #color-picker-notification {
    position: fixed;
    top: 20px;
    right: 20px;
    padding: 15px 20px;
    background: #333;
    color: white;
    border-radius: 8px;
    font-family: Arial, sans-serif;
    font-size: 14px;
    z-index: 999999;
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
    animation: slideIn 0.3s ease-out;
  }

  #color-picker-notification.success {
    background: #4CAF50;
  }

  #color-picker-tooltip {
    position: fixed;
    padding: 8px 12px;
    background: rgba(0, 0, 0, 0.8);
    color: white;
    border-radius: 4px;
    font-family: monospace;
    font-size: 12px;
    z-index: 999998;
    pointer-events: none;
    white-space: nowrap;
  }

  @keyframes slideIn {
    from {
      transform: translateX(400px);
      opacity: 0;
    }
    to {
      transform: translateX(0);
      opacity: 1;
    }
  }
`;
document.head.appendChild(style);
