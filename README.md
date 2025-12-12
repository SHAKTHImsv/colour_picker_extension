# Auto-colour Picker - Chrome Extension

🎨 A lightweight Chrome extension to pick colors from any website and save your last 10 colors.

## Features

- **Click Anywhere to Pick Colors** - Simply click on any element to detect and save its color
- **Color Tooltip** - Hover to see hex codes of elements in real-time
- **Save Last 10 Colors** - Automatically stores your recently picked colors
- **One-Click Copy** - Copy hex color codes to clipboard instantly
- **Color History** - View all saved colors with timestamps
- **Easy Management** - Delete individual colors or clear entire history

## How to Use

### Installation
1. Open Chrome and go to `chrome://extensions/`
2. Enable "Developer mode" (top-right corner)
3. Click "Load unpacked"
4. Select the `chrome-extension` folder from this project
5. The extension is now installed!

### Picking Colors
1. Click the extension icon in your toolbar
2. Click "Pick Color" button
3. Click anywhere on the page to pick a color
4. The color is automatically saved to your history
5. Press `Esc` to cancel picking mode

### Saving & Managing Colors
- **Copy Color** - Click the color preview or hex code to copy to clipboard
- **View History** - All picked colors appear in the popup
- **Delete Color** - Click the 🗑️ button to remove a single color
- **Clear All** - Click the 🗑️ in the header to clear entire history

## File Structure

```
chrome-extension/
├── manifest.json      # Extension configuration
├── background.js      # Service worker (storage & messaging)
├── content.js         # Content script (page interaction)
├── popup.html         # Popup UI
├── popup.js           # Popup logic
├── popup.css          # Popup styles
└── images/            # Icon files
    ├── icon-16.png
    ├── icon-48.png
    └── icon-128.png
```

## Permissions Explained

- **storage** - Saves your color history locally
- **activeTab** - Allows the extension to work on the current tab
- **<all_urls>** - Enables color picking on any website

## Tips

- The extension stores colors locally on your device
- Colors are saved with timestamps
- The extension respects your privacy - no data is sent to any server
- Works on all websites including social media, design tools, and images

## Troubleshooting

**Colors not being picked?**
- Make sure the content script is enabled in `chrome://extensions/`
- Try refreshing the page or reloading the extension
- Some websites with strict CSP may limit functionality

**Can't see the popup?**
- Ensure the extension icon is visible in your toolbar
- Click on the extension icon again if it closed unexpectedly

## Version
1.0.0

## License
MIT
