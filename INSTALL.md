# Chrome Extension Installation Guide

## Quick Start

### Step 1: Generate Icons (Optional)
The extension needs small icon files. You have two options:

**Option A: Use the Icon Generator (Easiest)**
1. Open `icon-generator.html` in your browser
2. Click on each icon to download it
3. Save the PNG files in a new `images/` folder:
   - `icon-16.png`
   - `icon-48.png`
   - `icon-128.png`

**Option B: Create icons manually**
- Open `icon-generator.html` in a browser and right-click to save each icon
- Or create simple colored squares (16x16, 48x48, 128x128 pixels) in any image editor

### Step 2: Load into Chrome

1. **Open Chrome Extensions Page**
   - Type `chrome://extensions/` in your address bar
   - Or go to Menu → More tools → Extensions

2. **Enable Developer Mode**
   - Toggle the "Developer mode" switch in the top-right corner

3. **Load the Extension**
   - Click "Load unpacked"
   - Navigate to and select the `chrome-extension` folder
   - Click "Select Folder"

4. **Verify Installation**
   - You should see "Auto-colour Picker" in your extensions list
   - The extension icon appears in your Chrome toolbar

### Step 3: Start Using

1. Click the extension icon in your toolbar
2. Click "Pick Color" button
3. Click any element on a webpage to pick its color
4. The color is saved automatically!

## Troubleshooting

**"This extension is not listed on the Chrome Web Store" warning**
- This is normal for unpacked extensions. Just click "OK" to continue.

**Extension appears disabled or inactive**
- Go to `chrome://extensions/`, find the extension, and enable it
- Refresh the webpage where you want to use it

**"Cannot read properties of undefined" error**
- Make sure all JavaScript files are in the same folder
- Check that manifest.json has correct file paths

**Icons not showing**
- Create the `images/` folder if it doesn't exist
- Use the `icon-generator.html` tool to create icons
- Reload the extension after adding icons

**Pick Color button doesn't work**
- Refresh the webpage
- Check that you're clicking on the active tab
- Try on a different website

**Colors not saving**
- Check Chrome storage settings haven't been reset
- Make sure "storage" permission is granted
- Try `chrome://extensions/` and verify permissions

## File Checklist

Make sure your `chrome-extension` folder contains:
```
chrome-extension/
├── manifest.json           ✓ Extension configuration
├── background.js           ✓ Service worker
├── content.js              ✓ Content script
├── popup.html              ✓ Popup UI
├── popup.js                ✓ Popup logic
├── popup.css               ✓ Popup styling
├── images/                 ✓ Icon folder (create if missing)
│   ├── icon-16.png
│   ├── icon-48.png
│   └── icon-128.png
├── icon-generator.html     (Helper to create icons)
├── README.md               (Documentation)
└── INSTALL.md              (This file)
```

## Next Steps

- **Test on websites** - Try picking colors from Google, Pinterest, or any site
- **Export colors** - Copy hex codes to use in design tools
- **Clear history** - Use the 🗑️ button to manage saved colors

## Advanced Options

**Reload extension after changes:**
- Go to `chrome://extensions/`
- Find "Auto-colour Picker"
- Click the refresh icon

**View extension storage:**
- Open DevTools (F12)
- Go to Application → Storage → Local Storage
- Look for entries with `colorHistory` key

**Remove extension:**
- Go to `chrome://extensions/`
- Click the remove/trash icon on the extension

Enjoy picking colors! 🎨
